const scopesEndpoint = '/v2/users/me/organizations';
const keysEndpoint = '/v2/api-keys';
export const SCOPED_API_KEYS_PAGE_SIZE = 50;

export type Actor = { id: number; is_admin: boolean };
export type Scope = {
  value: string;
  label: string;
  id?: number;
  role?: 'owner' | 'member';
};

export function workspaceChoices(
  payload: unknown,
  actor: Actor,
  personal: string,
  platform: string
): Scope[] {
  if (
    !Array.isArray(payload) ||
    !Number.isSafeInteger(actor.id) ||
    actor.id <= 0
  ) {
    throw new Error('invalid workspace catalog');
  }
  const choices: Scope[] = [];
  const ids = new Set<number>();
  let foundPersonal = false;
  for (const entry of payload) {
    const org = entry?.organization;
    if (
      !org ||
      !Number.isSafeInteger(org.id) ||
      org.id <= 0 ||
      ids.has(org.id) ||
      typeof org.is_personal !== 'boolean' ||
      !['owner', 'member'].includes(entry?.role)
    ) {
      throw new Error('invalid workspace entry');
    }
    ids.add(org.id);
    if (org.is_personal) {
      if (org.id !== actor.id) throw new Error('workspace identity mismatch');
      foundPersonal = true;
      continue;
    }
    if (org.id === actor.id) throw new Error('workspace identity mismatch');
    const rawName = org.display_name || org.name;
    if (typeof rawName !== 'string' || !rawName.trim())
      throw new Error('empty workspace label');
    choices.push({
      value: `org:${org.id}`,
      label: rawName,
      id: org.id,
      role: entry.role
    });
  }
  if (!foundPersonal) throw new Error('personal workspace absent');
  return [
    { value: 'personal', label: personal, id: actor.id },
    ...choices,
    ...(actor.is_admin === true ? [{ value: 'platform', label: platform }] : [])
  ];
}

export function readWorkspace(
  source: Pick<Storage, 'getItem'>,
  key: string
): string {
  try {
    return source.getItem(key) ?? 'personal';
  } catch {
    return 'personal';
  }
}

export class WorkspaceCatalogError extends Error {
  constructor(readonly status: number) {
    super('workspace catalog unavailable');
  }
}

export async function getCatalog(transport: typeof fetch, signal: AbortSignal) {
  const response = await transport(scopesEndpoint, {
    method: 'GET',
    signal,
    credentials: 'same-origin',
    redirect: 'error',
    cache: 'no-store',
    headers: { Accept: 'application/json' }
  });
  if (!response.ok) throw new WorkspaceCatalogError(response.status);
  return response.json();
}

export function scopedApiKeysRequest(
  transport: typeof fetch,
  id: number,
  signal: AbortSignal,
  page = 1
): Promise<Response> {
  if (!Number.isSafeInteger(id) || id <= 0)
    throw new Error('workspace scope required');
  if (!Number.isSafeInteger(page) || page < 1)
    throw new Error('invalid workspace keys page');
  signal.throwIfAborted();
  return transport(
    `${keysEndpoint}?page=${page}&perPage=${SCOPED_API_KEYS_PAGE_SIZE}`,
    {
      method: 'GET',
      signal,
      credentials: 'same-origin',
      redirect: 'error',
      cache: 'no-store',
      headers: { Accept: 'application/json', 'X-Organization-Id': String(id) }
    }
  );
}

export function readScopedApiKeyNames(data: unknown, id: number) {
  return readScopedApiKeyRows(data, id).map(({ id, name }) => ({ id, name }));
}

export function readScopedApiKeyRows(data: unknown, id: number) {
  const items = (data as { items?: unknown } | null)?.items;
  if (!Array.isArray(items) || items.length > SCOPED_API_KEYS_PAGE_SIZE)
    throw new Error('workspace keys malformed');
  const seen = new Set();
  return items.map((value) => {
    if (
      value?.owner_principal_id !== id ||
      !Number.isSafeInteger(value.id) ||
      value.id <= 0 ||
      typeof value.name !== 'string' ||
      seen.has(value.id)
    )
      throw new Error('workspace keys scope mismatch');
    seen.add(value.id);
    const timestamp = (input: unknown) =>
      typeof input === 'string' && Number.isFinite(Date.parse(input))
        ? input
        : undefined;
    return {
      id: Number(value.id),
      name: String(value.name),
      ...(typeof value.description === 'string' || value.description === null
        ? { description: value.description as string | null }
        : {}),
      creator:
        typeof value.user_name === 'string' ? value.user_name : undefined,
      createdAt: timestamp(value.created_at),
      expiresAt: value.expires_at === null ? null : timestamp(value.expires_at)
    };
  });
}

export async function readScopedApiKeyPage(
  transport: typeof fetch,
  id: number,
  signal: AbortSignal,
  page: number
) {
  async function request(current: number) {
    const response = await scopedApiKeysRequest(transport, id, signal, current);
    if (!response.ok) throw new Error('workspace keys unavailable');
    const payload = await response.json();
    signal.throwIfAborted();
    const info = payload?.pagination;
    if (
      info?.page !== current ||
      info.perPage !== SCOPED_API_KEYS_PAGE_SIZE ||
      !Number.isSafeInteger(info.total) ||
      info.total < 0
    ) {
      throw new Error('invalid workspace keys pagination');
    }
    return {
      page: current,
      total: Number(info.total),
      rows: readScopedApiKeyRows(payload, id)
    };
  }

  const result = await request(page);
  return page > 1 &&
    result.rows.length === 0 &&
    result.total <= (page - 1) * SCOPED_API_KEYS_PAGE_SIZE
    ? request(1)
    : result;
}
