export const VISIBLE_CLUSTERS_PATH = '/resources/clusters/list';
const LIMIT = 50;

export async function readVisibleClusters(
  transport: typeof fetch,
  scope: number,
  signal: AbortSignal
) {
  if (!Number.isSafeInteger(scope) || scope <= 0)
    throw new Error('workspace scope required');
  signal.throwIfAborted();
  const response = await transport(`/v2/clusters?page=1&perPage=${LIMIT}`, {
    method: 'GET',
    headers: { Accept: 'application/json', 'X-Organization-Id': String(scope) },
    credentials: 'same-origin',
    redirect: 'error',
    cache: 'no-store',
    signal
  });
  if (!response.ok) throw new Error('workspace clusters unavailable');
  const payload = await response.json();
  signal.throwIfAborted();
  return projectVisibleClusters(payload, scope);
}

export function projectVisibleClusters(payload: unknown, scope: number) {
  const rows = (payload as { items?: unknown } | null)?.items;
  if (!Array.isArray(rows) || rows.length > LIMIT)
    throw new Error('invalid cluster response');
  const ids = new Set<number>();
  return rows.map((row) => {
    if (
      !Number.isSafeInteger(row?.id) ||
      row.id <= 0 ||
      typeof row.name !== 'string' ||
      !row.name.trim() ||
      ids.has(row.id)
    )
      throw new Error('invalid workspace cluster');
    ids.add(row.id);
    // Pinned ClusterPublic exposes owner_principal_id. An absent/invalid
    // field proves visibility only; never recover an owner via another API.
    const owner = row.owner_principal_id;
    const relation =
      !Number.isSafeInteger(owner) || owner <= 0
        ? 'clusterVisibleOnly'
        : owner === scope
          ? 'clusterOwned'
          : 'clusterShared';
    return { id: Number(row.id), name: String(row.name), relation };
  });
}
