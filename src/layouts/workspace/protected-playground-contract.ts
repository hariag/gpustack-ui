import type { Scope } from './contract';
import { resolvePlaygroundLabAuthority } from './playground-lab-access';

const prefix = '/internal/workspace-protected/v1';
const marker = 'native-review-2';
const markerHeader = 'X-GPUStack-Workspace-Contract';
const actorHeader = 'X-GPUStack-Workspace-Actor';
export const PROTECTED_CPU_MAX_TOKENS = 64;
export const PROTECTED_PROMPT_MAX = 4096;

export type ProtectedAuthority = {
  actorId: number;
  organizationId: number;
  sessionEpoch: number;
};

export class ProtectedPlaygroundError extends Error {
  constructor(public readonly status: number) {
    super('Protected CPU review request was not confirmed');
  }
}

export function resolveProtectedAuthority(
  enabled: boolean,
  scope: Scope | undefined,
  actorId: number,
  epoch: number,
  origin: { protocol: string; hostname: string } | undefined
): ProtectedAuthority | undefined {
  if (
    origin?.protocol !== 'https:' &&
    !(
      origin?.protocol === 'http:' &&
      ['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname)
    )
  )
    return undefined;
  return resolvePlaygroundLabAuthority(enabled, scope, actorId, epoch);
}

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value))
    throw new ProtectedPlaygroundError(502);
  return value as Record<string, unknown>;
}

export function createProtectedClient(
  transport: typeof fetch,
  authority: ProtectedAuthority
) {
  const { actorId, organizationId } = authority;
  const id = (n: number) => Number.isInteger(n) && n > 0 && n <= 2147483647;
  if (!id(actorId) || !id(organizationId) || actorId === organizationId)
    throw new ProtectedPlaygroundError(403);

  async function request(
    path: 'models' | 'chat/completions' | 'identity',
    signal: AbortSignal,
    body?: object
  ): Promise<unknown> {
    signal.throwIfAborted();
    const protectedPath = path !== 'identity';
    const response = await transport(
      protectedPath ? `${prefix}/${path}` : '/v2/users/me',
      {
        method: body ? 'POST' : 'GET',
        credentials: 'same-origin',
        redirect: 'error',
        cache: 'no-store',
        signal,
        headers: {
          Accept: 'application/json',
          ...(protectedPath
            ? {
                [markerHeader]: marker,
                [actorHeader]: String(actorId),
                'X-Organization-Id': String(organizationId)
              }
            : {}),
          ...(body ? { 'Content-Type': 'application/json' } : {})
        },
        ...(body ? { body: JSON.stringify(body) } : {})
      }
    );
    signal.throwIfAborted();
    if (!response.ok) throw new ProtectedPlaygroundError(response.status);
    if (
      protectedPath &&
      (response.headers.get(markerHeader) !== marker ||
        !response.headers
          .get('cache-control')
          ?.toLowerCase()
          .split(/\s*,\s*/)
          .includes('no-store'))
    )
      throw new ProtectedPlaygroundError(502);
    if (
      response.headers
        .get('content-type')
        ?.split(';', 1)[0]
        .trim()
        .toLowerCase() !== 'application/json'
    )
      throw new ProtectedPlaygroundError(502);
    let payload: unknown;
    try {
      payload = await response.json();
    } catch {
      throw new ProtectedPlaygroundError(502);
    }
    signal.throwIfAborted();
    return payload;
  }

  async function checkIdentity(signal: AbortSignal) {
    if (record(await request('identity', signal)).id !== actorId)
      throw new ProtectedPlaygroundError(403);
  }

  async function list(signal: AbortSignal) {
    await checkIdentity(signal);
    const payload = record(await request('models', signal));
    if (
      payload.object !== 'list' ||
      !Array.isArray(payload.data) ||
      payload.data.length > 1
    )
      throw new ProtectedPlaygroundError(502);
    if (payload.data.length === 0) return undefined;
    const target = record(payload.data[0]);
    if (
      target.object !== 'model' ||
      typeof target.id !== 'string' ||
      !/^[A-Za-z0-9][A-Za-z0-9._/-]{0,255}$/.test(target.id)
    )
      throw new ProtectedPlaygroundError(502);
    return target.id;
  }

  async function send(model: string, prompt: string, signal: AbortSignal) {
    if (!prompt.trim() || prompt.length > PROTECTED_PROMPT_MAX)
      throw new ProtectedPlaygroundError(400);
    // After a fresh catalog read, a missing or changed target never triggers
    // inference. The server independently compares JWT actor and scope and
    // rechecks the canonical enrollment immediately before real dispatch.
    if ((await list(signal)) !== model) throw new ProtectedPlaygroundError(404);
    const payload = record(
      await request('chat/completions', signal, {
        model,
        messages: [{ role: 'user', content: prompt }],
        max_tokens: PROTECTED_CPU_MAX_TOKENS,
        stream: false
      })
    );
    if (
      typeof payload.id !== 'string' ||
      !payload.id ||
      !Array.isArray(payload.choices) ||
      payload.choices.length !== 1
    )
      throw new ProtectedPlaygroundError(502);
    const message = record(record(payload.choices[0]).message);
    if (
      message.role !== 'assistant' ||
      typeof message.content !== 'string' ||
      message.content.length > 65536
    )
      throw new ProtectedPlaygroundError(502);
    await checkIdentity(signal);
    return message.content;
  }
  return { list, send };
}
