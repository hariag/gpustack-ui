import { isPrincipalId, ORGANIZATIONS_PATH } from '../config';
import type { PreviewActor, PreviewData, PreviewScope } from '../config/types';
import {
  OrganizationRequestError,
  type OrganizationClient
} from './organization-client';

export function parsePreviewScope(pathname: string): PreviewScope {
  if (pathname === ORGANIZATIONS_PATH || pathname === `${ORGANIZATIONS_PATH}/`)
    return { kind: 'landing' };
  if (!pathname.startsWith(`${ORGANIZATIONS_PATH}/`))
    return { kind: 'invalid' };
  const tail = pathname.slice(ORGANIZATIONS_PATH.length + 1);
  if (tail === 'personal/overview') return { kind: 'personal' };
  const match = /^(\d+)\/(overview|members)$/.exec(tail);
  if (!match) return { kind: 'invalid' };
  const id = Number(match[1]);
  const panel = match[2];
  if (
    !isPrincipalId(id) ||
    String(id) !== match[1] ||
    (panel !== 'overview' && panel !== 'members')
  )
    return { kind: 'invalid' };
  return { kind: 'organization', id, panel };
}

export async function loadOrganizationPreview(
  client: OrganizationClient,
  actor: PreviewActor,
  scope: PreviewScope,
  page: number,
  query: string,
  signal: AbortSignal
): Promise<PreviewData> {
  if (!isPrincipalId(actor.id) || scope.kind === 'invalid')
    throw new OrganizationRequestError(404);
  const mine = await client.mine(signal);
  signal.throwIfAborted();
  // The server returns the authenticated USER principal as Personal. It also
  // lets us reject a response that crossed a login/session transition.
  const personal = mine.filter((item) => item.organization.is_personal);
  if (personal.length !== 1 || personal[0].organization.id !== actor.id) {
    throw new OrganizationRequestError(401);
  }
  const memberships = mine.filter((item) => !item.organization.is_personal);
  if (scope.kind === 'personal') return { mine: memberships };
  if (scope.kind === 'landing') {
    return {
      mine: memberships,
      ...(actor.isAdmin
        ? { page: await client.platformList(page, query, signal) }
        : {})
    };
  }
  const membership = memberships.find(
    (item) => item.organization.id === scope.id
  );
  if (!actor.isAdmin && !membership) throw new OrganizationRequestError(404);
  const organization = actor.isAdmin
    ? await client.platformOrganization(scope.id, signal)
    : membership?.organization;
  signal.throwIfAborted();
  const members =
    scope.panel === 'members'
      ? await client.members(scope.id, signal)
      : undefined;
  signal.throwIfAborted();
  return { mine: memberships, organization, role: membership?.role, members };
}
