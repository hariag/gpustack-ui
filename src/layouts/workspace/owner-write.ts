import { createContext } from 'react';
import { workspaceChoices } from './contract';
import { qualifyWorkspace } from './qualification';

export type OwnerScope = Readonly<{ actorId: number; organizationId: number }>;
export const WorkspaceOwnerContext = createContext<OwnerScope | undefined>(
  undefined
);
export type OwnerActionKind = 'promote' | 'remove' | 'revoke';
export type OwnerActionResult = 'ok' | 'denied' | 'conflict' | 'failed';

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
    const qualification = await qualifyWorkspace(
      fetcher,
      scope.actorId,
      signal
    );
    const current = workspaceChoices(
      qualification.payload,
      {
        id: scope.actorId,
        is_admin: false
      },
      '',
      ''
    ).find((item) => item.value === `org:${scope.organizationId}`);
    if (current?.role !== 'owner') return 'denied';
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
