import type { AccessPredicates } from '@/access.extensions';
import { getCurrentTenantScope, type TenantScope } from './scope-store';

export const computeTenantAccess = <T extends AccessPredicates>(
  base: T,
  scope: TenantScope = getCurrentTenantScope()
): T => {
  const isPlatformAdmin = base.canSeeAdmin;
  const isOrgOwner = scope.kind === 'organization' && scope.role === 'owner';
  const canSeeOrgAdmin = isPlatformAdmin || isOrgOwner;
  const canManageCurrentOrg =
    scope.kind === 'organization' && (isPlatformAdmin || isOrgOwner);

  return {
    ...base,
    canSeeAdmin: isPlatformAdmin,
    canSeeOrgAdmin,
    canManageCurrentOrg
  };
};
