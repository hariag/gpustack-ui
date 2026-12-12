import type { Scope } from './contract';

export const WORKSPACE_DEPLOYMENTS_PATH = '/models/deployments';
const DEPLOYMENT_LIMIT = 50;
const ENDPOINT = `/v2/models/workspace-summary?page=1&perPage=${DEPLOYMENT_LIMIT}`;
const BACKENDS = [
  'vLLM',
  'VoxBox',
  'MindIE',
  'SGLang',
  'Dynamo',
  'Custom'
] as const;
type Backend = (typeof BACKENDS)[number];
const fields = new Set([
  'id',
  'name',
  'owner_principal_id',
  'backend',
  'desired_replicas',
  'ready_replicas'
]);

type SummaryAccess = { organizationId: number };

export function resolveDeploymentSummaryAccess(
  scope: Scope | undefined,
  freshAdmin: boolean
): SummaryAccess | undefined {
  if (!scope || !validId(scope.id) || scope.value !== `org:${scope.id}`)
    return undefined;
  if (scope.role === 'owner' || (freshAdmin && scope.role === 'member'))
    return { organizationId: scope.id };
  return undefined;
}

function validId(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0;
}
function validCount(value: unknown): value is number | null {
  return (
    value === null ||
    (typeof value === 'number' && Number.isSafeInteger(value) && value >= 0)
  );
}

export function projectDeploymentSummary(
  payload: unknown,
  organizationId: number
) {
  const rows = (payload as { items?: unknown } | null)?.items;
  if (!Array.isArray(rows) || rows.length > DEPLOYMENT_LIMIT)
    throw new Error('invalid deployment summary');
  const ids = new Set<number>();
  return rows.map((entry: unknown) => {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry))
      throw new Error('invalid deployment row');
    const row = entry as Record<string, unknown>;
    if (
      Object.keys(row).length !== fields.size ||
      Object.keys(row).some((key) => !fields.has(key)) ||
      !validId(row.id) ||
      ids.has(row.id) ||
      row.owner_principal_id !== organizationId ||
      typeof row.name !== 'string' ||
      !row.name.trim() ||
      (row.backend !== null && !BACKENDS.includes(row.backend as Backend)) ||
      !validCount(row.desired_replicas) ||
      !validCount(row.ready_replicas)
    )
      throw new Error('deployment summary scope or shape mismatch');
    ids.add(row.id);
    return {
      id: row.id,
      name: row.name,
      backend: row.backend as Backend | null,
      desired: row.desired_replicas,
      ready: row.ready_replicas
    };
  });
}

export async function readDeploymentSummary(
  transport: typeof fetch,
  access: SummaryAccess,
  signal: AbortSignal
) {
  const { organizationId } = access;
  if (!validId(organizationId)) throw new Error('organization scope required');
  signal.throwIfAborted();
  const response = await transport(ENDPOINT, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'X-Organization-Id': String(organizationId)
    },
    credentials: 'same-origin',
    redirect: 'error',
    cache: 'no-store',
    signal
  });
  if (!response.ok) throw new Error('deployment summary unavailable');
  const payload = await response.json();
  signal.throwIfAborted();
  return projectDeploymentSummary(payload, organizationId);
}
