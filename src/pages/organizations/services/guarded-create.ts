import { isPrincipalId } from '../config';
import { OrganizationRequestError } from './organization-client';

const ROOT = '/v2/organizations';
const PAGE_SIZE = 20;
const slugPattern = /^[a-z](?:[a-z0-9-]*[a-z0-9])?$/;
const reserved = new Set(['personal', 'global', 'system', 'system-toolkit']);

export type CreateValues = {
  name: string;
  display_name?: string;
  description?: string;
};
export type OwnerCandidate = {
  id: number;
  username: string;
  full_name: string | null;
};
export type OwnerPage = {
  candidates: OwnerCandidate[];
  page: number;
  total: number;
};

export function validOrganizationName(value: unknown): boolean {
  return (
    typeof value === 'string' &&
    value.length <= 63 &&
    slugPattern.test(value) &&
    !reserved.has(value) &&
    !/^user-\d+$/.test(value)
  );
}

export function validOrganizationDisplayName(value: unknown): boolean {
  return (
    value === undefined ||
    (typeof value === 'string' &&
      value.length <= 120 &&
      !reserved.has(value.trim().toLowerCase()))
  );
}

async function json(
  transport: typeof fetch,
  path: string,
  signal: AbortSignal,
  body?: string
) {
  signal.throwIfAborted();
  const response = await transport(path, {
    method: body === undefined ? 'GET' : 'POST',
    credentials: 'same-origin',
    redirect: 'error',
    cache: 'no-store',
    signal,
    headers: {
      Accept: 'application/json',
      ...(body === undefined ? {} : { 'Content-Type': 'application/json' })
    },
    ...(body === undefined ? {} : { body })
  });
  signal.throwIfAborted();
  if (!response.ok) throw new OrganizationRequestError(response.status);
  const parsed: unknown = await response.json().catch(() => {
    throw new OrganizationRequestError(502);
  });
  signal.throwIfAborted();
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed))
    throw new OrganizationRequestError(502);
  return parsed as Record<string, unknown>;
}

export function createGuardedOrganizationClient(
  transport: typeof fetch,
  actorId: number
) {
  // A page is eligible only if this drawer's guarded endpoint returned it;
  // changing search/page/cancel invalidates the previous page immediately.
  let latest: OwnerPage | undefined;
  let generation = 0;
  const invalidate = () => {
    generation++;
    latest = undefined;
  };
  return {
    invalidate,
    async directory(
      page: number,
      query: string,
      signal: AbortSignal
    ): Promise<OwnerPage> {
      invalidate();
      const released = generation;
      if (!isPrincipalId(actorId) || !isPrincipalId(page) || query.length > 150)
        throw new OrganizationRequestError(400);
      const params = new URLSearchParams({
        page: String(page),
        perPage: String(PAGE_SIZE)
      });
      if (query.trim()) params.set('search', query.trim());
      const result = await json(
        transport,
        `${ROOT}/initial-owner-directory?${params}`,
        signal
      );
      if (released !== generation)
        throw new DOMException('Stale directory', 'AbortError');
      const pagination = result.pagination as
        | { page?: unknown; perPage?: unknown; total?: unknown }
        | undefined;
      if (
        pagination?.page !== page ||
        pagination.perPage !== PAGE_SIZE ||
        typeof pagination.total !== 'number' ||
        !Number.isSafeInteger(pagination.total) ||
        pagination.total < 0 ||
        !Array.isArray(result.items) ||
        result.items.length > PAGE_SIZE ||
        result.items.length > pagination.total
      )
        throw new OrganizationRequestError(502);
      const seen = new Set<number>();
      const candidates = result.items.map((row): OwnerCandidate => {
        if (
          !row ||
          !isPrincipalId(row.id) ||
          seen.has(row.id) ||
          typeof row.username !== 'string' ||
          !row.username.trim() ||
          (row.full_name !== null && typeof row.full_name !== 'string')
        )
          throw new OrganizationRequestError(502);
        seen.add(row.id);
        return { id: row.id, username: row.username, full_name: row.full_name };
      });
      latest = { page, total: pagination.total, candidates };
      return latest;
    },
    async create(
      values: CreateValues,
      owner: number,
      signal: AbortSignal
    ): Promise<number> {
      if (
        !isPrincipalId(owner) ||
        !latest?.candidates.some(({ id }) => id === owner) ||
        !validOrganizationName(values.name) ||
        !validOrganizationDisplayName(values.display_name) ||
        (values.description !== undefined &&
          (typeof values.description !== 'string' ||
            values.description.length > 500))
      )
        throw new OrganizationRequestError(400);
      const token = generation;
      const profile = await json(transport, '/v2/users/me', signal);
      if (
        profile.id !== actorId ||
        profile.is_admin !== true ||
        profile.require_password_change === true
      )
        throw new OrganizationRequestError(403);
      if (token !== generation)
        throw new DOMException('Stale Owner selection', 'AbortError');
      const result = await json(
        transport,
        ROOT,
        signal,
        JSON.stringify({
          name: values.name,
          display_name: values.display_name?.trim() || null,
          description: values.description?.trim() || null,
          initial_owner_user_id: owner
        })
      );
      if (token !== generation)
        throw new DOMException('Stale create result', 'AbortError');
      if (
        !isPrincipalId(result.id) ||
        result.name !== values.name ||
        result.is_personal !== false ||
        result.is_platform !== false
      )
        throw new OrganizationRequestError(502);
      return result.id;
    }
  };
}
