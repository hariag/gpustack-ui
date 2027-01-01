export type TenantScope =
  | { kind: 'platform_all' }
  | {
      kind: 'organization';
      id: number;
      name: string;
      displayName?: string;
      role: 'owner' | 'member';
    }
  | {
      kind: 'personal';
      id: number;
      name: string;
    };

export interface TenantOrgEntry {
  organization: {
    id: number;
    name: string;
    display_name?: string;
    is_personal?: boolean;
  };
  role: 'owner' | 'member';
}

export const TENANT_SCOPE_STORAGE_KEY = 'tokenflash:tenant_scope';
export const TENANT_CHANGE_EVENT = 'tokenflash:tenant-change';

export function readStoredTenantScope(): TenantScope | null {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(TENANT_SCOPE_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw);
    if (parsed?.kind === 'platform_all') {
      return { kind: 'platform_all' };
    }
    if (
      parsed?.kind === 'organization' &&
      typeof parsed.id === 'number' &&
      (parsed.role === 'owner' || parsed.role === 'member')
    ) {
      return parsed as TenantScope;
    }
    if (parsed?.kind === 'personal' && typeof parsed.id === 'number') {
      return parsed as TenantScope;
    }
  } catch {
    // Ignore malformed localStorage value.
  }
  return null;
}

let activeScope: TenantScope = readStoredTenantScope() || {
  kind: 'platform_all'
};

export function getCurrentTenantScope(): TenantScope {
  if (typeof window !== 'undefined') {
    const stored = readStoredTenantScope();
    if (stored) {
      activeScope = stored;
    }
  }
  return activeScope;
}

/** A display-name change can be applied in place. Identity or role changes
 * must invalidate every previously mounted route, draft and subscription. */
export function sameTenantIdentity(
  a: TenantScope,
  b: TenantScope | null
): boolean {
  if (!b || a.kind !== b.kind) return false;
  if (a.kind === 'platform_all' || b.kind === 'platform_all') return true;
  return (
    a.id === b.id &&
    (a.kind !== 'organization' ||
      (b.kind === 'organization' && a.role === b.role))
  );
}

export function scopeAfterMembershipUpdate(
  current: TenantScope,
  organizations: TenantOrgEntry[],
  admin: boolean
): TenantScope {
  // Losing a membership must not silently select an unrelated organization.
  if (
    current.kind === 'organization' &&
    !organizations.some(
      (entry) =>
        !entry.organization.is_personal && entry.organization.id === current.id
    )
  ) {
    const personal = organizations.find(
      (entry) => entry.organization.is_personal
    );
    if (personal)
      return {
        kind: 'personal',
        id: personal.organization.id,
        name: personal.organization.display_name || personal.organization.name
      };
  }
  return reconcileTenantScope({ is_admin: admin }, organizations, current);
}

export function setCurrentTenantScope(
  scope: TenantScope,
  options?: { emit?: boolean }
): void {
  activeScope = scope;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        TENANT_SCOPE_STORAGE_KEY,
        JSON.stringify(scope)
      );
    } catch {
      // Ignore quota errors.
    }
    if (options?.emit !== false) {
      window.dispatchEvent(
        new CustomEvent(TENANT_CHANGE_EVENT, { detail: scope })
      );
    }
  }
}

export function clearTenantScope(): void {
  activeScope = { kind: 'platform_all' };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(TENANT_SCOPE_STORAGE_KEY);
    } catch {
      // Ignore.
    }
  }
}

export function reconcileTenantScope(
  user: { is_admin?: boolean } | undefined,
  orgs: TenantOrgEntry[],
  stored: TenantScope | null
): TenantScope {
  const isAdmin = !!user?.is_admin;
  if (stored?.kind === 'platform_all' && isAdmin) {
    return { kind: 'platform_all' };
  }
  if (stored?.kind === 'organization') {
    const match = orgs.find(
      (entry) =>
        !entry.organization.is_personal && entry.organization.id === stored.id
    );
    if (match) {
      return {
        kind: 'organization',
        id: match.organization.id,
        name: match.organization.name,
        displayName: match.organization.display_name,
        role: match.role
      };
    }
  }
  if (stored?.kind === 'personal') {
    const match = orgs.find(
      (entry) =>
        entry.organization.is_personal && entry.organization.id === stored.id
    );
    if (match) {
      return {
        kind: 'personal',
        id: match.organization.id,
        name: match.organization.display_name || match.organization.name
      };
    }
  }
  if (isAdmin) {
    return { kind: 'platform_all' };
  }
  const firstOrg = orgs.find((entry) => !entry.organization.is_personal);
  if (firstOrg) {
    return {
      kind: 'organization',
      id: firstOrg.organization.id,
      name: firstOrg.organization.name,
      displayName: firstOrg.organization.display_name,
      role: firstOrg.role
    };
  }
  const personal = orgs.find((entry) => entry.organization.is_personal);
  if (personal) {
    return {
      kind: 'personal',
      id: personal.organization.id,
      name: personal.organization.display_name || personal.organization.name
    };
  }
  return { kind: 'platform_all' };
}
