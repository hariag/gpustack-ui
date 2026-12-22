import type { Scope } from './contract';

export type WorkspaceUsageMode = 'mine' | 'organization';
export const USAGE_PAGE_SIZE = 20;

export function canReadOrganizationUsage(
  scope: Scope | undefined,
  platformAdmin: boolean
) {
  return (
    !!scope?.id &&
    scope.value === `org:${scope.id}` &&
    (scope.role === 'owner' || (scope.role === 'member' && platformAdmin))
  );
}

const unsigned = (value: unknown): value is number =>
  typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;

export async function readWorkspaceUsagePage(
  transport: typeof fetch,
  mode: WorkspaceUsageMode,
  scope: number,
  dates: { start_date: string; end_date: string },
  page: number,
  signal: AbortSignal
) {
  signal.throwIfAborted();
  if (!unsigned(scope) || scope < 1 || !unsigned(page) || page < 1)
    throw new Error('Workspace usage requires a selected scope and page');
  const params = new URLSearchParams({
    page: String(page),
    perPage: String(USAGE_PAGE_SIZE),
    start_date: dates.start_date,
    end_date: dates.end_date,
    ...(mode === 'organization' ? { scope: 'all' } : {})
  });
  const endpoint = mode === 'organization' ? 'details' : 'requests';
  const response = await transport(`/v2/usage/${endpoint}?${params}`, {
    method: 'GET',
    credentials: 'same-origin',
    redirect: 'error',
    cache: 'no-store',
    headers: { Accept: 'application/json', 'X-Organization-Id': String(scope) },
    signal
  });
  signal.throwIfAborted();
  if (!response.ok) throw new Error('Workspace usage request failed');
  const data = await response.json();
  signal.throwIfAborted();
  const info = data?.pagination,
    summary = data?.summary;
  if (
    info?.page !== page ||
    info?.perPage !== USAGE_PAGE_SIZE ||
    !unsigned(info?.total) ||
    summary?.requests !== info.total ||
    !unsigned(summary?.total_tokens) ||
    !unsigned(summary?.image_count) ||
    !Array.isArray(data?.items) ||
    data.items.length > USAGE_PAGE_SIZE
  )
    throw new Error('Workspace usage response could not be verified');
  const ids = new Set<number>();
  const rows = data.items.map((row: any, index: number) => {
    if (mode === 'organization') {
      if (
        row?.organization?.id !== scope ||
        !unsigned(row.id) ||
        row.id < 1 ||
        ids.has(row.id)
      )
        throw new Error('Workspace usage scope mismatch');
      ids.add(row.id);
    } else if (
      !row ||
      [
        'organization',
        'user',
        'provider_name',
        'provider_type',
        'cluster_name',
        'route'
      ].some((k) => k in row)
    )
      throw new Error('Personal usage must not contain administrative fields');
    const model = mode === 'organization' ? row.model_name : row.model;
    if (
      typeof model !== 'string' ||
      typeof row.time !== 'string' ||
      !Number.isFinite(Date.parse(row.time)) ||
      !unsigned(row.status_code) ||
      row.status_code > 599 ||
      !unsigned(row.total_tokens) ||
      !unsigned(row.image_count)
    )
      throw new Error('Workspace usage row could not be verified');
    return {
      id: mode === 'organization' ? String(row.id) : `${row.time}:${index}`,
      model,
      time: row.time as string,
      code: row.status_code as number,
      tokens: row.total_tokens as number,
      images: row.image_count as number
    };
  });
  return {
    rows,
    total: Number(info.total),
    page,
    requests: Number(summary.requests),
    tokens: Number(summary.total_tokens),
    images: Number(summary.image_count)
  };
}
