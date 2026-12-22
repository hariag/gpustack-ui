import { createContext } from 'react';
import { readScopedApiKeyPage, workspaceChoices } from './contract';
import { qualifyWorkspace } from './qualification';

export type OwnerScope = Readonly<{ actorId: number; organizationId: number }>;
export const WorkspaceOwnerContext = createContext<OwnerScope | undefined>(
  undefined
);
export type OwnerActionKind = 'promote' | 'remove' | 'revoke';
export type OwnerActionResult = 'ok' | 'denied' | 'conflict' | 'failed';

async function hasFreshOwnerAuthority(
  fetcher: typeof fetch,
  scope: OwnerScope,
  signal: AbortSignal
) {
  const qualification = await qualifyWorkspace(fetcher, scope.actorId, signal);
  const current = workspaceChoices(
    qualification.payload,
    {
      id: scope.actorId,
      is_admin: false
    },
    '',
    ''
  ).find((item) => item.value === `org:${scope.organizationId}`);
  return current?.role === 'owner';
}

export async function executeOwnerAction(
  fetcher: typeof fetch,
  scope: OwnerScope,
  kind: OwnerActionKind,
  target: number,
  signal: AbortSignal
): Promise<OwnerActionResult> {
  const valid = (id: number) => Number.isSafeInteger(id) && id > 0;
  signal.throwIfAborted();
  if (
    !valid(scope.actorId) ||
    !valid(scope.organizationId) ||
    !valid(target) ||
    scope.organizationId === scope.actorId ||
    (kind !== 'revoke' && scope.actorId === target)
  )
    return 'denied';
  try {
    if (!(await hasFreshOwnerAuthority(fetcher, scope, signal)))
      return 'denied';
    if (kind !== 'revoke') {
      // Discard a changed roster row before offering a write. The server
      // rechecks authority; this read is not a DB transaction precondition.
      const roster = await fetcher(
        `/v2/organizations/${scope.organizationId}/members`,
        {
          signal,
          method: 'GET',
          credentials: 'same-origin',
          redirect: 'error',
          cache: 'no-store',
          headers: {
            Accept: 'application/json',
            'X-Organization-Id': String(scope.organizationId)
          }
        }
      );
      signal.throwIfAborted();
      if ([401, 403, 404].includes(roster.status)) return 'denied';
      if (!roster.ok) return 'failed';
      const rows = await roster.json();
      signal.throwIfAborted();
      if (!Array.isArray(rows)) return 'failed';
      const matches = rows.filter((row) => row?.principal_id === target);
      if (
        matches.length !== 1 ||
        matches[0]?.organization_id !== scope.organizationId ||
        matches[0]?.principal_kind !== 'user' ||
        matches[0]?.role !== 'member'
      )
        return 'denied';
    }

    const path =
      kind === 'revoke'
        ? `/v2/api-keys/${target}`
        : `/v2/organizations/${scope.organizationId}/members/${target}`;
    const method = kind === 'promote' ? 'PUT' : 'DELETE';
    signal.throwIfAborted();
    const result = await fetcher(path, {
      method,
      signal,
      credentials: 'same-origin',
      redirect: 'error',
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
        'X-Organization-Id': String(scope.organizationId),
        ...(method === 'PUT' ? { 'Content-Type': 'application/json' } : {})
      },
      ...(method === 'PUT' ? { body: JSON.stringify({ role: 'owner' }) } : {})
    });
    signal.throwIfAborted();
    if (result.status === 409) return 'conflict'; // no stable reason code in the current backend
    if ([401, 403, 404].includes(result.status)) return 'denied';
    if (!result.ok) return 'failed';
    if (kind === 'promote') {
      const body = await result.json();
      signal.throwIfAborted();
      if (
        body?.organization_id !== scope.organizationId ||
        body?.principal_id !== target ||
        body?.role !== 'owner'
      )
        return 'failed';
    }
    return 'ok';
  } catch {
    signal.throwIfAborted();
    return 'failed';
  }
}

// Metadata is the only mutable attribute here. The API's exclude_unset update
// is intentionally sent just description and cannot carry permissions fields.
export async function updateOwnerKeyDescription(
  fetcher: typeof fetch,
  scope: OwnerScope,
  target: number,
  page: number,
  expected: string | null,
  description: string,
  signal: AbortSignal
): Promise<OwnerActionResult> {
  signal.throwIfAborted();
  const valid = (id: number) => Number.isSafeInteger(id) && id > 0;
  if (
    !valid(scope.actorId) ||
    !valid(scope.organizationId) ||
    scope.actorId === scope.organizationId ||
    !valid(target) ||
    !valid(page)
  )
    return 'denied';
  if (typeof description !== 'string' || description.length > 512)
    return 'failed';
  const desired = description.trim() ? description : null;
  try {
    if (!(await hasFreshOwnerAuthority(fetcher, scope, signal)))
      return 'denied';
    // Scope the preflight to the current page. If the row moved or changed,
    // insist on refreshing. This is not an atomic server revision check.
    const result = await readScopedApiKeyPage(
      fetcher,
      scope.organizationId,
      signal,
      page
    );
    signal.throwIfAborted();
    const key = result.rows.find((row) => row.id === target);
    if (result.page !== page || !key || key.description !== expected)
      return 'conflict';
    if (desired === expected) return 'ok';
    const response = await fetcher(`/v2/api-keys/${target}`, {
      method: 'PUT',
      signal,
      credentials: 'same-origin',
      redirect: 'error',
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-Organization-Id': String(scope.organizationId)
      },
      body: JSON.stringify({ description: desired })
    });
    signal.throwIfAborted();
    if ([401, 403, 404].includes(response.status)) return 'denied';
    if (response.status === 409) return 'conflict';
    if (!response.ok) return 'failed';
    const written = await response.json();
    signal.throwIfAborted();
    return written?.id === target &&
      written?.owner_principal_id === scope.organizationId &&
      written?.description === desired
      ? 'ok'
      : 'failed';
  } catch {
    signal.throwIfAborted();
    return 'failed';
  }
}
