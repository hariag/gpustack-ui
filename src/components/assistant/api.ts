// Define Assistant payloads and decode HTTP and SSE responses.
// Apply events to conversation state in useConversation.

import { TOKENFLASH_API_BASE_URL } from '@/config/settings';
import { createBenchmark, type BenchmarkCreate } from '@/pages/benchmark/apis';
import type {
  PDCommitContext,
  PlacementPreview
} from '@/pages/llmodels/config/types';
import { readStreamData } from '@/utils/fetch-chunk-data';
import { request } from '@umijs/max';
import { isAxiosError } from 'axios';
import { workspaceHeaders, type WorkspaceTurn } from './workspace';

type DeploymentModel = {
  source: 'deployment';
  model_id: number;
  model: string;
};
type ProviderModel = { source: 'provider'; provider_id: number; model: string };

export type AssistantModel = DeploymentModel | ProviderModel;

export type AssistantModels = {
  deployments: DeploymentModel[];
  compact_ids?: number[];
  providers: { id: number; name: string; models: string[] }[];
};

export function pickDefaultAssistantModel({
  deployments,
  providers
}: AssistantModels): AssistantModel | undefined {
  if (deployments[0]) return deployments[0];
  const provider = providers.find(({ models }) => models.length > 0);
  if (provider)
    return {
      source: 'provider',
      provider_id: provider.id,
      model: provider.models[0]
    };
  return undefined;
}

export const assistantModelKey = (selection: AssistantModel) =>
  selection.source === 'deployment'
    ? JSON.stringify([selection.source, selection.model_id, selection.model])
    : JSON.stringify([
        selection.source,
        selection.provider_id,
        selection.model
      ]);

export function isAssistantModelAvailable(
  selection: AssistantModel,
  models: AssistantModels
): boolean {
  if (selection.source === 'deployment') {
    return models.deployments.some(
      ({ model_id, model }) =>
        model_id === selection.model_id && model === selection.model
    );
  }
  return models.providers.some(
    ({ id, models }) =>
      id === selection.provider_id && models.includes(selection.model)
  );
}

export type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
  images?: string[];
  evidence?: LogEvidence;
  receipt?: OperationReceipt;
};

export type OperationReceipt = {
  configuration_fingerprint?: string;
  restarting_since?: string | null;
  model_id: number;
  operation: string;
  state: string;
};

export type LogEvidence = {
  instance_id: number;
  excerpt: string;
  captured_at: string;
  container?: string;
  restart?: string;
};

export type ChatContext = {
  path: string;
  title?: string;
  model_id?: number;
  resource?: 'model' | 'instance' | 'worker' | 'benchmark' | 'playground';
  resource_id?: number;
  name?: string;
  tab?: string;
  selected?: string;
  excerpt?: string;
  deployment_id?: number;
};

export type AssistantMention = {
  kind: 'deployment' | 'worker' | 'catalog';
  id: number;
  name: string;
};

type MentionIdentity = Pick<AssistantMention, 'id' | 'name'>;

export type AssistantMentions = {
  deployments: (MentionIdentity & {
    state?: string | null;
    ready_replicas?: number | null;
    replicas?: number | null;
  })[];
  workers: (MentionIdentity & {
    state?: string | null;
    cluster_id?: number | null;
    gpu_summary?: string | null;
  })[];
  catalog: (MentionIdentity & {
    size?: number | null;
    size_unit?: string | null;
    categories: string[];
    capabilities: string[];
    fits_cluster?: boolean | null;
  })[];
};

export const DEFAULT_CONTEXT_MESSAGES = 10;
export const MAX_CONTEXT_MESSAGES = 100;
export const DEFAULT_TOOL_ROUNDS = 30;
export const MAX_TOOL_ROUNDS = 50;
export type ToolRounds = number;

export const isToolRounds = (value: unknown): value is ToolRounds =>
  typeof value === 'number' &&
  Number.isSafeInteger(value) &&
  value >= 1 &&
  value <= MAX_TOOL_ROUNDS;
export const MAX_IMAGE_URL_LENGTH = 2_800_000;
export const MAX_IMAGES = 4;
export const MAX_MESSAGE_LENGTH = 12_000;

// The card reads these summary fields and submits the full ModelCreate payload.
type ModelCreate = {
  name: string;
  cluster_id?: number | null;
  backend?: string | null;
  backend_version?: string | null;
  backend_parameters?: string[] | null;
  replicas?: number;
  huggingface_repo_id?: string | null;
  model_scope_model_id?: string | null;
  ollama_library_model_name?: string | null;
  local_path?: string | null;
  [key: string]: unknown;
};

export type DeployAction = {
  placement_preview?: PlacementPreview | null;
  type: 'deploy_model';
  title: string;
  description: string;
  payload: ModelCreate;
  evaluation_error?: string | null;
  usage_checks?: string[];
};

export type ModelAction = {
  placement_preview?: PlacementPreview | null;
  type:
    | 'update_model'
    | 'scale_model'
    | 'restart_model'
    | 'delete_model'
    | 'rollback_model';
  model_id: number;
  model_name: string;
  before: Record<string, unknown>;
  after: Record<string, unknown>;
  revision?: number | null;
  current_revision?: number | null;
  rollback_context?: PDCommitContext | null;
  plan_changed?: boolean;
  env_changes?: { role?: string | null; keys: string[] }[] | null;
  changed_fields: string[];
  usage_checks?: string[];
  patch?: Record<string, unknown> | null;
  expected_updated_at?: string | null;
  configuration_fingerprint?: string | null;
  execution_changed?: boolean | null;
  can_restart?: boolean;
  resume_replicas?: number | null;
  parameter_changes?:
    | {
        role?: string | null;
        flag: string;
        before: string[];
        after: string[];
      }[]
    | null;
};

export type BenchmarkAction = {
  type: 'create_benchmark';
  title: string;
  description: string;
  model_id: number;
  model_name: string;
  payload: BenchmarkCreate;
};

export type AssistantAction = DeployAction | ModelAction | BenchmarkAction;

export type AssistantMode = 'auto' | 'deploy' | 'optimize' | 'troubleshoot';

export type AssistantChoiceOption = {
  label: string;
  description?: string | null;
  prompt: string;
};

export type AssistantChoice = {
  title: string;
  options: AssistantChoiceOption[];
};

export type AssistantQuestionOption = {
  label: string;
  description?: string | null;
  recommended?: boolean;
};

export type AssistantQuestion = {
  id: string;
  question: string;
  options: AssistantQuestionOption[];
  multi_select?: boolean;
  allow_other?: boolean;
};

export type InspectionKind =
  | 'access'
  | 'available_models'
  | 'usage'
  | 'media'
  | 'billing'
  | 'team_usage'
  | 'clusters'
  | 'deployments'
  | 'routes'
  | 'files'
  | 'cache'
  | 'benchmarks'
  | 'health'
  | 'overview'
  | 'alerts'
  | 'gpu'
  | 'instances'
  | 'network'
  | 'storage'
  | 'cpu';

export type Inspection = {
  kind: InspectionKind;
  checked_at: string;
  destinations: (
    | 'workers'
    | 'gpus'
    | 'deployments'
    | 'cpus'
    | 'storage'
    | 'networks'
    | 'clusters'
    | 'routes'
    | 'files'
    | 'cache'
    | 'benchmarks'
    | 'usage'
    | 'billing'
  )[];
};

export type AssistantReply = {
  message: string;
  inspection?: Inspection;
  actions: AssistantAction[];
  notice?:
    | 'tool_budget'
    | 'truncated'
    | 'protocol_error'
    | 'upstream_error'
    | null;
  sources: { name: string; summary: string }[];
  choices?: AssistantChoice[];
  questions?: AssistantQuestion[];
};

export type AssistantToolScope = {
  instance_id?: number;
  model_id?: number;
  log_round?: 'current' | 'previous';
};

export type AssistantToolSummary = AssistantToolScope & {
  kind:
    | 'resources'
    | 'catalog'
    | 'specs'
    | 'placement'
    | 'deployments'
    | 'instance'
    | 'model'
    | 'logs'
    | 'metrics'
    | 'docs';
  instances?: number;
  restarts?: number;
  affected?: number;
  worker_id?: number;
  window?: string;
  kept_lines?: number;
  previous_lines?: number;
  previous_error?: string;
  previous_truncated?: boolean;
  entries?: string[];
  reasons?: string[];
  total?: number;
  page?: number;
  shown?: number;
  clusters?: number;
  workers?: number;
  gpus?: number;
  truncated?: boolean;
  vram_gib?: number;
  needs_choice?: boolean;
};

export type AssistantToolResult = {
  name: string;
  call_id?: string;
  ok: boolean;
  error?: string;
  retryable?: boolean;
  error_kind?: 'timeout' | 'forbidden' | 'unavailable';
  warning?: boolean;
  summary?: AssistantToolSummary;
};

export type AssistantStreamEvent =
  | { type: 'thinking'; data: string }
  | { type: 'text' | 'text_commit'; data: string }
  | {
      type: 'tool';
      data:
        | string
        | {
            name: string;
            call_id: string;
            retry_of?: string;
            scope?: AssistantToolScope;
          };
    }
  | { type: 'tool_result'; data: AssistantToolResult };

export const getAssistantModels = (signal: AbortSignal, scope?: string) =>
  request<AssistantModels>('/assistant/models', {
    headers: workspaceHeaders(scope),
    signal,
    skipErrorHandler: true
  });

export const getAssistantMentions = (
  q: string,
  signal: AbortSignal,
  scope?: string
) =>
  request<AssistantMentions>('/assistant/mentions', {
    headers: workspaceHeaders(scope),
    params: { q },
    signal,
    skipErrorHandler: true
  });

export const testAssistantModel = (
  selection: AssistantModel,
  signal: AbortSignal,
  scope: string
) =>
  request<void>('/assistant/test', {
    headers: workspaceHeaders(scope),
    method: 'POST',
    signal,
    data: selection,
    skipErrorHandler: true
  });

export const isNetworkFailure = (error: unknown) =>
  error instanceof TypeError &&
  /failed to fetch|networkerror|load failed|network error/i.test(error.message);

export const sendAssistantChat = async (
  messages: ChatMessage[],
  context: ChatContext,
  selection: AssistantModel | undefined,
  rounds: ToolRounds,
  contextMessages: number,
  signal: AbortSignal,
  onEvent: (event: AssistantStreamEvent) => void,
  mode: AssistantMode = 'auto',
  locale?: string,
  mentions?: AssistantMention[],
  conversationId?: string,
  restrictTools = false,
  inspection?: InspectionKind,
  workspace?: WorkspaceTurn
): Promise<AssistantReply> => {
  const check = !!(inspection && workspace && !restrictTools);
  const personal = workspace?.temporary
    ? { temporary: true }
    : workspace?.revision &&
        !restrictTools &&
        (check || selection?.source === 'deployment')
      ? { memory_revision: workspace.revision }
      : {};
  const send = () =>
    fetch(
      `/${TOKENFLASH_API_BASE_URL}/assistant/${check ? 'inspect' : 'chat/stream'}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: check ? 'application/json' : 'text/event-stream',
          ...workspaceHeaders(workspace?.scope)
        },
        signal,
        body: JSON.stringify(
          check
            ? { kind: inspection, locale, ...personal }
            : {
                workspace_scope: workspace?.scope,
                ...personal,
                conversation_id: workspace?.temporary
                  ? undefined
                  : conversationId,
                ...(!restrictTools && inspection && { inspection }),
                ...(restrictTools && { restrict_tools: true }),
                messages,
                context:
                  workspace?.temporary ||
                  workspace?.canInspect === false ||
                  restrictTools
                    ? undefined
                    : context,
                max_tool_rounds: rounds,
                context_messages: contextMessages,
                selection,
                mode,
                locale,
                ...(mentions?.length && {
                  mentions: mentions.map(({ kind, id, name }) => ({
                    kind,
                    id,
                    name: Array.from(name).slice(0, 160).join('')
                  }))
                })
              }
        )
      }
    );
  // Retry only explicit read-only checks if the connection ended before
  // headers arrived. Never replay model turns, HTTP errors or open streams.
  const response = await send().catch((error) => {
    if (
      inspection &&
      !restrictTools &&
      !signal.aborted &&
      isNetworkFailure(error)
    )
      return send();
    throw error;
  });
  if (!response.ok || !response.body) {
    const data = await response.json().catch(() => undefined);
    if (workspace && (response.status === 401 || response.status === 409))
      throw new WorkspaceChangedError();
    throw new Error(requestErrorMessage(data) || `HTTP ${response.status}`);
  }
  if (check) {
    const result: AssistantReply = await response.json();
    if (
      !result?.inspection ||
      result.inspection.kind !== inspection ||
      !result.message
    )
      throw new Error();
    // Read-only checks never create confirmation cards, questions or instructions.
    return {
      inspection: result.inspection,
      actions: [],
      message: result.message,
      sources: result.sources || []
    };
  }
  const reader = response.body.getReader();
  let reply: AssistantReply | undefined;
  try {
    await readStreamData(
      reader,
      new TextDecoder(),
      (event) => {
        if (reply || signal.aborted || !event || typeof event !== 'object')
          return;
        const { type, data, error } = event;
        if (type === 'error' || Object.hasOwn(event, 'error')) {
          const message =
            type === 'error' ? data : (error?.message ?? error?.data ?? error);
          throw new Error(typeof message === 'string' ? message : '');
        }
        const objectData =
          data && typeof data === 'object' && !Array.isArray(data);
        if (type === 'done' && objectData) {
          reply = data;
          void reader.cancel().catch(() => {});
        } else if (
          ((type === 'thinking' || type === 'text' || type === 'text_commit') &&
            typeof data === 'string') ||
          (type === 'tool' &&
            (typeof data === 'string' ||
              (objectData &&
                typeof data.name === 'string' &&
                typeof data.call_id === 'string'))) ||
          (type === 'tool_result' &&
            objectData &&
            typeof data.name === 'string' &&
            typeof data.ok === 'boolean')
        ) {
          onEvent(event);
        }
      },
      0,
      signal
    );
    if (!reply) throw new Error();
    return reply;
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
};

export class WorkspaceChangedError extends Error {}
export const assistantWriteOptions = (scope?: string) => ({
  skipErrorHandler: true,
  headers: { 'X-TokenFlash-Source': 'assistant', ...workspaceHeaders(scope) }
});

export const createAssistantBenchmark = (
  payload: BenchmarkAction['payload'],
  scope?: string
) => createBenchmark({ data: payload }, assistantWriteOptions(scope));

type RequestErrorData = {
  message?: string;
  detail?: string | { msg: string }[];
};

function requestErrorMessage(data?: RequestErrorData) {
  const detail =
    typeof data?.detail === 'string' ? data.detail : data?.detail?.[0]?.msg;
  return detail || data?.message;
}

export const getRequestError = (error: unknown, fallback: string) => {
  if (!isAxiosError<RequestErrorData>(error)) {
    return error instanceof Error && error.message ? error.message : fallback;
  }
  return requestErrorMessage(error.response?.data) || fallback;
};
