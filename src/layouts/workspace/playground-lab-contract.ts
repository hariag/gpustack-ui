/** Default-closed, same-origin transport for the workspace playground lab. */
import {
  workspacePlaygroundEndpoints,
  type PlaygroundEndpoint,
  type PlaygroundEntry
} from './playground-lab-entry';
import {
  forgetSubmission,
  isSubmissionReference,
  recentSubmission,
  recoveryStorage,
  rememberSubmission,
  type LabStorage
} from './playground-lab-recovery';
import { readWorkspaceStream } from './playground-lab-stream';

const MAX_REPLY_BYTES = 128 * 1024;
const MAX_CHAT_BYTES = 16 * 1024;
const MAX_PROMPT_CHARS = 4096;
const MAX_MODELS = 16;

export type LabTransport = (
  path: string,
  init: RequestInit
) => Promise<Response>;
type Lane = 'models' | 'chat' | 'status';
const REFERENCE = 'X-Workspace-Submission-Id';
export type LabSubmissionStatus =
  | 'execution_unconfirmed'
  | 'engine_confirmed'
  | 'missing';

export type LabAuthority = {
  kind: 'organization';
  organizationId: number;
  actorId: number;
  sessionEpoch: number;
};

type Active = Readonly<LabAuthority> & { lease: symbol };
type Operation = { scope: Active; controller: AbortController; lane: Lane };
export type LabResult<T> = { lease: symbol; value: T };

export type LabModel = { id: string; label: string };
export type LabCompletion = {
  modelId: string;
  text: string;
  inputTokens: number;
  outputTokens: number;
};

export class WorkspacePlaygroundLabError extends Error {
  constructor(
    reason: 'unavailable' | 'stale' | 'denied' | 'invalid' | 'storage'
  ) {
    super(reason);
    this.reason = reason;
  }

  readonly reason: 'unavailable' | 'stale' | 'denied' | 'invalid' | 'storage';
}

function problem(reason: WorkspacePlaygroundLabError['reason']): never {
  throw new WorkspacePlaygroundLabError(reason);
}

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return problem('invalid');
  }
  return value as Record<string, unknown>;
}

function id(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isSafeInteger(value) &&
    value > 0 &&
    value <= 2147483647
  );
}

function tokenCount(value: unknown): value is number {
  return id(value) && value <= 1000000;
}

function label(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    value.trim() === value &&
    value.length > 0 &&
    value.length <= 255 &&
    !/[\u0000-\u001f\u007f]/u.test(value)
  );
}

async function boundedJson(
  response: Response,
  current: () => void,
  limit = MAX_REPLY_BYTES
) {
  const mime = response.headers.get('content-type');
  const length = response.headers.get('content-length');
  const media = mime?.split(';', 1)[0].trim().toLowerCase();
  if (
    media !== 'application/json' ||
    (length !== null &&
      (!/^[0-9]+$/u.test(length) || Number(length) > limit)) ||
    !response.body
  ) {
    void response.body?.cancel().catch(() => {});
    return problem('invalid');
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let total = 0;
  let text = '';
  let done = false;
  try {
    while (!done) {
      current();
      const result = await reader.read();
      current();
      done = result.done;
      if (!result.done) {
        total += result.value.byteLength;
        if (total > limit) return problem('invalid');
        text += decoder.decode(result.value, { stream: true });
      }
    }
    return JSON.parse(text + decoder.decode()) as unknown;
  } catch (error) {
    if (error instanceof WorkspacePlaygroundLabError) throw error;
    return problem('invalid');
  } finally {
    if (!done) void reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

export function createWorkspacePlaygroundLab({
  entry,
  transport,
  storage = recoveryStorage
}: {
  entry?: PlaygroundEntry;
  transport?: LabTransport;
  storage?: LabStorage;
} = {}) {
  const endpoints = workspacePlaygroundEndpoints(entry);
  const recovery = endpoints && 'prepare' in endpoints ? endpoints : undefined;
  let active: Active | undefined;
  let modelIds: Set<string> | undefined;
  const pending = new Map<Lane, Operation>();

  function cancel(lane: Lane) {
    const operation = pending.get(lane);
    pending.delete(lane);
    operation?.controller.abort();
  }

  function enter(authority: LabAuthority | null) {
    const next =
      endpoints !== undefined &&
      typeof transport === 'function' &&
      authority?.kind === 'organization' &&
      id(authority.organizationId) &&
      id(authority.actorId) &&
      authority.organizationId !== authority.actorId &&
      Number.isSafeInteger(authority.sessionEpoch) &&
      authority.sessionEpoch >= 0
        ? authority
        : undefined;
    if (
      next &&
      active?.organizationId === next.organizationId &&
      active.actorId === next.actorId &&
      active.sessionEpoch === next.sessionEpoch
    ) {
      return;
    }

    // Invalidate before aborting; a transport may still finish or ignore abort.
    active = next
      ? { ...next, lease: Symbol('workspace-playground-lease') }
      : undefined;
    modelIds = undefined;
    cancel('models');
    cancel('chat');
    cancel('status');
  }

  function scope() {
    return active ?? problem('unavailable');
  }

  // Check again at render time; even a resolved promise can predate a scope change.
  function isCurrent(result: { lease: symbol }) {
    return active !== undefined && active.lease === result.lease;
  }

  async function request<T>(
    lane: Lane,
    path: PlaygroundEndpoint,
    parse: (payload: unknown, organizationId: number) => T,
    body?: string,
    read?: (
      response: Response,
      current: () => void,
      scope: Active
    ) => Promise<T>,
    submission?: { model: string } | { ref: string }
  ): Promise<LabResult<T>> {
    const qualified = scope();
    const send = transport ?? problem('unavailable');
    cancel(lane);
    const operation: Operation = {
      scope: qualified,
      lane,
      controller: new AbortController()
    };
    pending.set(lane, operation);

    function stillCurrent() {
      return (
        active === operation.scope && pending.get(operation.lane) === operation
      );
    }

    function current() {
      if (!stillCurrent()) return problem('stale');
    }

    async function responseFrom(
      target: PlaygroundEndpoint,
      json: string | undefined,
      accept: string,
      ref?: string
    ) {
      current();
      const response = await send(target, {
        method: json === undefined ? 'GET' : 'POST',
        credentials: 'same-origin',
        mode: 'same-origin',
        cache: 'no-store',
        redirect: 'error',
        headers: {
          Accept: accept,
          'X-Organization-Id': String(qualified.organizationId),
          ...(json === undefined ? {} : { 'Content-Type': 'application/json' }),
          ...(ref ? { [REFERENCE]: ref } : {})
        },
        body: json,
        signal: operation.controller.signal
      });
      if (!stillCurrent()) {
        void response.body?.cancel().catch(() => {});
        return problem('stale');
      }
      if (response.status === 401 || response.status === 403) {
        void response.body?.cancel().catch(() => {});
        if (recovery) {
          try {
            forgetSubmission(storage, qualified);
          } catch {
            // Permission is denied independently of local browser storage.
          }
        }
        enter(null);
        return problem('denied');
      }
      if (lane === 'status' && ref && response.status === 404) {
        // The server intentionally makes absence, expiry and revoked model
        // access indistinguishable. Never keep offering that reference.
        try {
          if (recentSubmission(storage, qualified) === ref) {
            forgetSubmission(storage, qualified);
          }
        } catch {
          // A blocked store does not make the status available.
        }
      }
      if (response.status !== 200 || response.redirected) {
        void response.body?.cancel().catch(() => {});
        return problem('unavailable');
      }
      return response;
    }

    try {
      let ref = submission && 'ref' in submission ? submission.ref : undefined;
      if (submission && 'model' in submission && recovery) {
        try {
          // A blocked store should not spend a submission allocation.
          recentSubmission(storage, qualified);
        } catch {
          return problem('storage');
        }
        const prepared = await responseFrom(
          recovery.prepare,
          JSON.stringify({ model: submission.model }),
          'application/json'
        );
        const response = record(await boundedJson(prepared, current, 128));
        current();
        if (
          Object.keys(response).length !== 1 ||
          !isSubmissionReference(response.ref)
        ) {
          return problem('invalid');
        }
        ref = response.ref;
        try {
          if (!rememberSubmission(storage, qualified, ref))
            return problem('storage');
        } catch {
          return problem('storage');
        }
      }
      const response = await responseFrom(
        path,
        body,
        read ? 'application/x-ndjson' : 'application/json',
        ref
      );
      let value: T;
      if (read) {
        value = await read(response, current, qualified);
      } else {
        const payload = await boundedJson(
          response,
          current,
          lane === 'status' ? 128 : MAX_REPLY_BYTES
        );
        // The await may cross an invalidation before a parse mutates modelIds.
        current();
        value = parse(payload, qualified.organizationId);
      }
      current();
      return { lease: qualified.lease, value };
    } catch (error) {
      if (error instanceof WorkspacePlaygroundLabError) throw error;
      current();
      return problem('unavailable');
    } finally {
      if (pending.get(lane) === operation) pending.delete(lane);
    }
  }

  async function models(): Promise<LabResult<LabModel[]>> {
    scope();
    modelIds = undefined;
    cancel('chat');
    const routes = endpoints ?? problem('unavailable');
    return request('models', routes.models, (payload, organizationId) => {
      const data = record(payload);
      if (
        data.organization_id !== organizationId ||
        !Array.isArray(data.items) ||
        data.items.length > MAX_MODELS
      ) {
        return problem('invalid');
      }
      const items = data.items.map((value) => {
        const model = record(value);
        if (!label(model.id) || !label(model.label)) return problem('invalid');
        return { id: model.id, label: model.label };
      });
      const ids = new Set(items.map((item) => item.id));
      if (ids.size !== items.length) return problem('invalid');
      modelIds = ids;
      return items;
    });
  }

  async function chat(
    modelId: string,
    prompt: string,
    onDelta?: (delta: LabResult<string>) => void
  ): Promise<LabResult<LabCompletion>> {
    scope();
    if (
      !modelIds?.has(modelId) ||
      typeof prompt !== 'string' ||
      prompt.length > MAX_PROMPT_CHARS ||
      !prompt.trim()
    ) {
      return problem('invalid');
    }
    const body = JSON.stringify({ model: modelId, prompt });
    if (new TextEncoder().encode(body).byteLength > MAX_CHAT_BYTES) {
      return problem('invalid');
    }
    const routes = endpoints ?? problem('unavailable');
    if (recovery) cancel('status');
    return request(
      'chat',
      routes.chat,
      (payload, organizationId) => {
        const data = record(payload);
        const usage = record(data.usage);
        if (
          data.organization_id !== organizationId ||
          data.model_id !== modelId ||
          typeof data.text !== 'string' ||
          !data.text.trim() ||
          !tokenCount(usage.input_tokens) ||
          !tokenCount(usage.output_tokens)
        ) {
          return problem('invalid');
        }
        return {
          modelId,
          text: data.text,
          inputTokens: usage.input_tokens,
          outputTokens: usage.output_tokens
        };
      },
      body,
      routes.stream
        ? async (response, current, qualified) => {
            const completion = await readWorkspaceStream(
              response,
              { organizationId: qualified.organizationId, modelId },
              current,
              (text) => onDelta?.({ lease: qualified.lease, value: text })
            );
            return { modelId, ...completion };
          }
        : undefined,
      recovery ? { model: modelId } : undefined
    );
  }

  async function status(): Promise<LabResult<LabSubmissionStatus>> {
    const qualified = scope();
    if (!recovery || pending.has('chat')) return problem('unavailable');
    let ref: string | undefined;
    try {
      ref = recentSubmission(storage, qualified);
    } catch {
      return problem('storage');
    }
    if (!ref) return { lease: qualified.lease, value: 'missing' };
    return request(
      'status',
      recovery.status,
      (payload) => {
        const data = record(payload);
        if (
          Object.keys(data).length !== 1 ||
          (data.status !== 'execution_unconfirmed' &&
            data.status !== 'engine_confirmed')
        ) {
          return problem('invalid');
        }
        return data.status;
      },
      undefined,
      undefined,
      { ref }
    );
  }

  return { enter, isCurrent, models, chat, status };
}
