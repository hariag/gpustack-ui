import type { Scope } from './contract';

export type WorkspaceResourceKind =
  | 'clusters'
  | 'manageableClusters'
  | 'callableModels'
  | 'deployments';

export type WorkspaceResourcePage = {
  rows: WorkspaceResourceRow[];
  total: number;
  page: number;
};

type WorkspaceResourceRow = {
  id: number;
  name: string;
  relation: 'owned' | 'visible' | 'accessOnly' | 'managementScope' | 'callable';
  workers?: number;
  gpus?: number;
  state?: string;
};

export const RESOURCE_PAGE_SIZE = 20;
const positive = (value: unknown): value is number =>
  typeof value === 'number' && Number.isSafeInteger(value) && value > 0;
const natural = (value: unknown): value is number =>
  typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;

// The actual management filter is mine=true at the server. Only offer the
// filter in a qualified organization, never in an unqualified/Personal view.
export function canListManagedWorkspaceClusters(
  scope: Scope,
  platformAdmin: boolean
) {
  return (
    positive(scope.id) &&
    scope.value === `org:${scope.id}` &&
    (scope.role === 'owner' || (scope.role === 'member' && platformAdmin))
  );
}

export async function readWorkspaceResourcePage(
  transport: typeof fetch,
  kind: WorkspaceResourceKind,
  organizationId: number,
  page: number,
  signal: AbortSignal
): Promise<WorkspaceResourcePage> {
  signal.throwIfAborted();
  if (!positive(organizationId) || !positive(page))
    throw new Error('A qualified workspace and page are required');
  const cluster = kind === 'clusters' || kind === 'manageableClusters';
  const endpoint = cluster
    ? 'clusters'
    : kind === 'deployments'
      ? 'models'
      : 'my-models';
  const params = new URLSearchParams({
    page: String(page),
    perPage: String(RESOURCE_PAGE_SIZE),
    ...(kind === 'manageableClusters' ? { mine: 'true' } : {})
  });
  const response = await transport(`/v2/${endpoint}?${params}`, {
    method: 'GET',
    credentials: 'same-origin',
    redirect: 'error',
    cache: 'no-store',
    headers: {
      Accept: 'application/json',
      'X-Organization-Id': String(organizationId)
    },
    signal
  });
  signal.throwIfAborted();
  if (!response.ok) throw new Error('Scoped resource list could not be read');
  const data = await response.json();
  signal.throwIfAborted();
  const info = data?.pagination;
  if (
    info?.page !== page ||
    info?.perPage !== RESOURCE_PAGE_SIZE ||
    !natural(info?.total) ||
    !Array.isArray(data?.items) ||
    data.items.length > RESOURCE_PAGE_SIZE
  )
    throw new Error('Scoped pagination could not be verified');
  const ids = new Set<number>();
  const rows = data.items.map((row: any) => {
    if (
      !positive(row?.id) ||
      typeof row.name !== 'string' ||
      !row.name.trim() ||
      ids.has(row.id)
    )
      throw new Error('Resource identity could not be verified');
    ids.add(row.id);
    if (
      (kind === 'manageableClusters' || kind === 'deployments') &&
      row.owner_principal_id !== organizationId
    )
      throw new Error('Owned resource response is out of scope');
    const relation =
      kind === 'callableModels'
        ? 'callable'
        : kind === 'manageableClusters'
          ? 'managementScope'
          : row.owner_principal_id === organizationId
            ? 'owned'
            : positive(row.owner_principal_id)
              ? 'accessOnly'
              : 'visible';
    return {
      id: Number(row.id),
      name: String(row.name),
      relation,
      ...(cluster && natural(row.workers) ? { workers: row.workers } : {}),
      ...(cluster && natural(row.gpus) ? { gpus: row.gpus } : {}),
      ...(kind === 'deployments' &&
      ['pending', 'partial', 'running', 'error'].includes(row.state)
        ? { state: row.state as string }
        : {})
    };
  });
  return { rows, total: Number(info.total), page };
}
