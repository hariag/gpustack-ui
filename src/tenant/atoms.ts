import {
  queryMyOrganizations,
  type MyOrganization
} from '@/services/enterprise/apis';
import { atom } from 'jotai';
import {
  clearTenantScope as clearStoredScope,
  getCurrentTenantScope,
  readStoredTenantScope,
  reconcileTenantScope,
  setCurrentTenantScope,
  TENANT_CHANGE_EVENT,
  TENANT_SCOPE_STORAGE_KEY,
  type TenantScope
} from './scope-store';

export {
  getCurrentTenantScope,
  readStoredTenantScope,
  reconcileTenantScope,
  setCurrentTenantScope,
  TENANT_CHANGE_EVENT,
  TENANT_SCOPE_STORAGE_KEY,
  type TenantScope
};

let activeOrgs: MyOrganization[] = [];

export const tenantScopeAtom = atom<TenantScope>(getCurrentTenantScope());
export const myOrganizationsAtom = atom<MyOrganization[]>(activeOrgs);

export function getCachedMyOrganizations(): MyOrganization[] {
  return activeOrgs;
}

export function clearTenantScope(): void {
  activeOrgs = [];
  clearStoredScope();
}

export async function hydrateTenantContext(user?: {
  is_admin?: boolean;
}): Promise<{ scope: TenantScope; organizations: MyOrganization[] }> {
  let orgs: MyOrganization[] = [];
  try {
    const data = await queryMyOrganizations();
    if (Array.isArray(data)) {
      orgs = data;
    }
  } catch {
    orgs = [];
  }
  activeOrgs = orgs;
  const nextScope = reconcileTenantScope(user, orgs, readStoredTenantScope());
  setCurrentTenantScope(nextScope, { emit: false });
  return { scope: nextScope, organizations: orgs };
}
