export const MY_MODELS_PATH = '/models/user-models';
const MODEL_LIMIT = 50;

export async function readWorkspaceModels(
  transport: typeof fetch,
  principalId: number,
  signal: AbortSignal
) {
  if (!Number.isSafeInteger(principalId) || principalId <= 0)
    throw new Error('workspace scope required');
  // A throw here also prevents a superseded mount from dispatching at all.
  signal.throwIfAborted();
  const response = await transport(
    `/v2/my-models?page=1&perPage=${MODEL_LIMIT}`,
    {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'X-Organization-Id': String(principalId)
      },
      credentials: 'same-origin',
      redirect: 'error',
      cache: 'no-store',
      signal
    }
  );
  if (!response.ok) throw new Error('workspace models unavailable');
  const payload = await response.json();
  signal.throwIfAborted();
  return projectWorkspaceModels(payload);
}

export function projectWorkspaceModels(payload: unknown) {
  const rows = (payload as { items?: unknown } | null)?.items;
  if (!Array.isArray(rows) || rows.length > MODEL_LIMIT)
    throw new Error('invalid workspace model response');
  const ids = new Set<number>();
  return rows.map((row) => {
    if (
      !Number.isSafeInteger(row?.id) ||
      row.id <= 0 ||
      typeof row.name !== 'string' ||
      !row.name.trim() ||
      ids.has(row.id)
    )
      throw new Error('invalid workspace model');
    ids.add(row.id);
    // The pinned backend has already filtered grants. A visible row may be
    // owned by another tenant or published to everyone. Only render identity
    // and name; never retain providers, owner IDs, settings or credentials.
    return { id: Number(row.id), name: String(row.name) };
  });
}
