import type { Scope } from './contract';
import type { LabAuthority } from './playground-lab-contract';

export const WORKSPACE_PLAYGROUND_LAB_PATH = '/playground/chat';

function validId(value: number | undefined): value is number {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value > 0 &&
    value <= 2147483647
  );
}

export function resolvePlaygroundLabAuthority(
  enabled: boolean,
  scope: Scope | undefined,
  actorId: number,
  sessionEpoch: number
): LabAuthority | undefined {
  const organizationId = scope?.id;
  if (
    enabled !== true ||
    !validId(actorId) ||
    !validId(organizationId) ||
    organizationId === actorId ||
    scope?.value !== `org:${organizationId}` ||
    (scope.role !== 'owner' && scope.role !== 'member') ||
    !Number.isSafeInteger(sessionEpoch) ||
    sessionEpoch < 0
  ) {
    return undefined;
  }
  return { kind: 'organization', organizationId, actorId, sessionEpoch };
}
