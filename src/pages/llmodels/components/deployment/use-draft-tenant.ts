import {
  getCurrentTenantScope,
  readStoredTenantScope,
  TENANT_CHANGE_EVENT,
  TENANT_SCOPE_STORAGE_KEY,
  type TenantScope
} from '@/tenant/scope-store';
import { useCallback, useEffect, useMemo, useState } from 'react';

function identity(scope: TenantScope) {
  if (scope.kind === 'platform_all') return scope.kind;
  if (scope.kind === 'personal') return 'personal/' + scope.id;
  return 'organization/' + scope.id + '/' + scope.role;
}

// Same source as getTenantRequestHeaders. A failed check permanently invalidates
// this opening, even if another tab switches the organization back afterwards.
export function captureDraftTenant() {
  const scope = getCurrentTenantScope();
  const initial = identity(scope);
  const persisted = readStoredTenantScope() !== null;
  let expired = false;
  const valid = (change?: StorageEvent) => {
    if (expired) return false;
    if (change) {
      try {
        const next = JSON.parse(change.newValue || 'null');
        expired = !next || identity(next) !== initial;
      } catch {
        expired = true;
      }
    }
    if (persisted && !readStoredTenantScope()) expired = true;
    if (identity(getCurrentTenantScope()) !== initial) expired = true;
    return !expired;
  };
  return {
    orgId: scope.kind === 'platform_all' ? null : scope.id,
    name: scope.kind === 'platform_all' ? undefined : scope.name,
    valid
  };
}

export function useDraftTenant(open = true) {
  const draft = useMemo(() => (open ? captureDraftTenant() : null), [open]);
  const [invalid, setInvalid] =
    useState<ReturnType<typeof captureDraftTenant>>();
  const current = useCallback(() => {
    if (!draft) return false;
    if (draft.valid()) return true;
    setInvalid(draft);
    return false;
  }, [draft]);

  useEffect(() => {
    if (!draft || typeof window === 'undefined') return;
    const storage = (event: StorageEvent) => {
      if (event.key !== null && event.key !== TENANT_SCOPE_STORAGE_KEY) return;
      if (!draft.valid(event)) setInvalid(draft);
    };
    // Also catch a switch between the initial render and listener registration.
    current();
    window.addEventListener('storage', storage);
    window.addEventListener(TENANT_CHANGE_EVENT, current);
    return () => {
      window.removeEventListener('storage', storage);
      window.removeEventListener(TENANT_CHANGE_EVENT, current);
    };
  }, [current, draft]);

  return {
    current,
    stale: !!draft && draft === invalid,
    orgId: draft?.orgId ?? null,
    name: draft?.name
  };
}
