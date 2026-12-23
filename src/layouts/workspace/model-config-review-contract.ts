import { modelNameReg } from '@/config';
import {
  readWorkspaceResourcePage,
  type WorkspaceResourceKind
} from './scoped-resource-contract';

export class ModelConfigReviewError extends Error {
  constructor(public readonly status: number) {
    super('Could not verify a scoped model configuration');
  }
}

export type ModelConfigInput = {
  name: string;
  description?: string;
  cluster_id: number;
  source: 'huggingface' | 'model_scope';
  huggingface_repo_id?: string;
  model_scope_model_id?: string;
  backend: 'vLLM' | 'SGLang';
  backend_version?: string;
};

const id = (value: unknown): value is number =>
  typeof value === 'number' && Number.isSafeInteger(value) && value > 0;

export const validModelConfigName = (value: unknown): value is string =>
  typeof value === 'string' &&
  value.length <= 63 &&
  new RegExp(modelNameReg.source).test(value);

const validRepository = (value: unknown): value is string =>
  typeof value === 'string' &&
  value.length <= 160 &&
  /^[a-zA-Z0-9][a-zA-Z0-9._-]*\/[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(value);

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value))
    throw new ModelConfigReviewError(502);
  return value as Record<string, unknown>;
}

type OwnedPage = Awaited<ReturnType<typeof readWorkspaceResourcePage>>;
export type ModelConfigBackend = {
  name: ModelConfigInput['backend'];
  versions: string[];
};

function supportedBackend(
  value: unknown
): value is ModelConfigInput['backend'] {
  return value === 'vLLM' || value === 'SGLang';
}

function safeVersion(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    /^[A-Za-z0-9][A-Za-z0-9_.+-]{0,119}$/.test(value)
  );
}

export function projectModelConfigBackends(
  payload: unknown
): ModelConfigBackend[] {
  const data = record(payload);
  if (!Array.isArray(data.items)) throw new ModelConfigReviewError(502);
  const choices = new Map<ModelConfigInput['backend'], string[]>();
  for (const item of data.items) {
    const row = record(item);
    if (
      !supportedBackend(row.backend_name) ||
      row.enabled !== true ||
      row.is_built_in !== true
    )
      continue;
    if (choices.has(row.backend_name) || !Array.isArray(row.versions))
      throw new ModelConfigReviewError(502);
    const versions = row.versions.flatMap((value: unknown) => {
      const version = record(value);
      return version.is_deprecated === true || !safeVersion(version.version)
        ? []
        : [version.version];
    });
    choices.set(row.backend_name, [...new Set(versions)]);
  }
  return [...choices].map(([name, versions]) => ({ name, versions }));
}

export function createModelConfigReviewClient(
  transport: typeof fetch,
  authority: { actorId: number; organizationId: number }
) {
  const { actorId, organizationId } = authority;
  if (!id(actorId) || !id(organizationId))
    throw new ModelConfigReviewError(403);
  const checked: typeof fetch = async (path, init) => {
    init?.signal?.throwIfAborted();
    const response = await transport(path, init);
    init?.signal?.throwIfAborted();
    if (!response.ok) throw new ModelConfigReviewError(response.status);
    return response;
  };
  async function identityGET(path: string, signal: AbortSignal) {
    const response = await checked(path, {
      method: 'GET',
      credentials: 'same-origin',
      redirect: 'error',
      cache: 'no-store',
      headers: { Accept: 'application/json' },
      signal
    });
    const value: unknown = await response.json();
    signal.throwIfAborted();
    return value;
  }
  async function requireCurrentAuthority(signal: AbortSignal) {
    const current = record(await identityGET('/v2/users/me', signal));
    if (
      current.id !== actorId ||
      current.is_active !== true ||
      typeof current.is_admin !== 'boolean'
    )
      throw new ModelConfigReviewError(403);
    const memberships = await identityGET('/v2/users/me/organizations', signal);
    if (!Array.isArray(memberships)) throw new ModelConfigReviewError(502);
    const matches = memberships.filter(
      (entry: unknown) =>
        record(record(entry).organization).id === organizationId
    );
    if (matches.length !== 1) throw new ModelConfigReviewError(403);
    const { organization, role } = record(matches[0]);
    const scope = record(organization);
    if (
      scope.is_personal !== false ||
      scope.is_platform !== false ||
      !(role === 'owner' || (role === 'member' && current.is_admin))
    )
      throw new ModelConfigReviewError(403);
  }
  const page = (
    kind: WorkspaceResourceKind,
    number: number,
    signal: AbortSignal
  ) => readWorkspaceResourcePage(checked, kind, organizationId, number, signal);
  async function scopedBackends(
    cluster: number,
    selectedPage: number,
    signal: AbortSignal
  ) {
    if (!id(cluster) || !id(selectedPage))
      throw new ModelConfigReviewError(422);
    const eligible = await page('manageableClusters', selectedPage, signal);
    if (!eligible.rows.some((entry) => entry.id === cluster))
      throw new ModelConfigReviewError(409);
    const response = await checked(
      `/v2/inference-backends/list?cluster_id=${cluster}`,
      {
        method: 'GET',
        credentials: 'same-origin',
        redirect: 'error',
        cache: 'no-store',
        headers: {
          Accept: 'application/json',
          'X-Organization-Id': String(organizationId)
        },
        signal
      }
    );
    const value = projectModelConfigBackends(await response.json());
    signal.throwIfAborted();
    return value;
  }
  return {
    backends: scopedBackends,
    async prepare(signal: AbortSignal): Promise<OwnedPage> {
      await requireCurrentAuthority(signal);
      await page('deployments', 1, signal);
      return page('manageableClusters', 1, signal);
    },
    async clusters(number: number, signal: AbortSignal) {
      return page('manageableClusters', number, signal);
    },
    async save(
      fields: ModelConfigInput,
      selectedPage: number,
      signal: AbortSignal
    ) {
      const source = fields.source;
      const repo =
        source === 'huggingface'
          ? fields.huggingface_repo_id
          : fields.model_scope_model_id;
      if (
        !validModelConfigName(fields.name) ||
        !id(fields.cluster_id) ||
        !id(selectedPage) ||
        !['huggingface', 'model_scope'].includes(source) ||
        !supportedBackend(fields.backend) ||
        (fields.backend_version !== undefined &&
          !safeVersion(fields.backend_version)) ||
        !validRepository(repo) ||
        (fields.description !== undefined &&
          (typeof fields.description !== 'string' ||
            fields.description.length > 1000))
      )
        throw new ModelConfigReviewError(422);
      await requireCurrentAuthority(signal);
      const choices = await scopedBackends(
        fields.cluster_id,
        selectedPage,
        signal
      );
      const backend = choices.find((entry) => entry.name === fields.backend);
      if (
        !backend ||
        (fields.backend_version &&
          !backend.versions.includes(fields.backend_version))
      )
        throw new ModelConfigReviewError(409);
      const response = await checked('/v2/models', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'X-Organization-Id': String(organizationId)
        },
        credentials: 'same-origin',
        redirect: 'error',
        cache: 'no-store',
        signal,
        body: JSON.stringify({
          name: fields.name,
          cluster_id: fields.cluster_id,
          ...(fields.description ? { description: fields.description } : {}),
          source,
          ...(source === 'huggingface'
            ? { huggingface_repo_id: repo }
            : { model_scope_model_id: repo }),
          backend: fields.backend,
          ...(fields.backend_version
            ? { backend_version: fields.backend_version }
            : {}),
          replicas: 0,
          categories: ['llm'],
          enable_model_route: false
        })
      });
      if (![200, 201].includes(response.status))
        throw new ModelConfigReviewError(502);
      const saved = record(await response.json());
      signal.throwIfAborted();
      if (
        !id(saved.id) ||
        saved.name !== fields.name ||
        saved.owner_principal_id !== organizationId ||
        saved.cluster_id !== fields.cluster_id ||
        saved.backend !== fields.backend ||
        saved.source !== source ||
        (source === 'huggingface'
          ? saved.huggingface_repo_id
          : saved.model_scope_model_id) !== repo ||
        (fields.backend_version &&
          saved.backend_version !== fields.backend_version) ||
        saved.replicas !== 0 ||
        saved.ready_replicas !== 0
      )
        throw new ModelConfigReviewError(502);
      return { id: saved.id, name: fields.name };
    }
  };
}
