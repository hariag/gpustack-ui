import { queryMyOrganizations } from '@/services/enterprise/apis';
import { updateMemberships } from '@/tenant/atoms';
import {
  readStoredTenantScope,
  sameTenantIdentity,
  scopeAfterMembershipUpdate,
  TENANT_SCOPE_STORAGE_KEY,
  type TenantScope
} from '@/tenant/scope-store';
import { nsKey } from '@tokenflash/core-ui/utils';
import { useCallback, useEffect, useRef, useState } from 'react';

// A page must never keep one principal's controls while sending the next
// principal's scope. The console caches routes and streams, so invalidate
// the entire page for an identity change, just like an explicit switch.
export function useMembershipSync(
  scope: TenantScope,
  userId: number | undefined,
  isAdmin: boolean,
  enabled: boolean
) {
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const active = useRef(0);
  const pending = useRef(false);
  const leaving = useRef(false);
  const reload = useCallback(() => {
    if (leaving.current) return;
    leaving.current = true;
    active.current++;
    window.location.reload();
  }, []);

  const refresh = useCallback(
    async (manual = false) => {
      if (!enabled || !userId || leaving.current || pending.current) return;
      const run = ++active.current;
      pending.current = true;
      if (manual) setLoading(true);
      try {
        const orgs = await queryMyOrganizations();
        if (active.current !== run) return;
        if (
          !Array.isArray(orgs) ||
          !orgs.some((o) => o.organization.is_personal)
        ) {
          // A partial response cannot be used to infer a revocation.
          if (manual) setFailed(true);
          return;
        }
        const stored = readStoredTenantScope();
        if (stored && !sameTenantIdentity(scope, stored)) return reload();
        const next = scopeAfterMembershipUpdate(scope, orgs, isAdmin);
        setFailed(false);
        updateMemberships(orgs, next);
        if (!sameTenantIdentity(scope, next)) reload();
      } catch {
        if (manual && active.current === run) setFailed(true);
      } finally {
        if (active.current === run) {
          pending.current = false;
          setLoading(false);
        }
      }
    },
    [enabled, isAdmin, reload, scope, userId]
  );

  useEffect(() => {
    if (!userId) return;
    const receive = (e: StorageEvent) => {
      if (e.key === null) return reload();
      if (e.key === 'userInfo' || e.key === nsKey('userInfo')) {
        try {
          const user = JSON.parse(e.newValue || 'null');
          if (user?.id !== userId || !!user?.is_admin !== isAdmin) reload();
        } catch {
          reload();
        }
      } else if (
        enabled &&
        e.key === TENANT_SCOPE_STORAGE_KEY &&
        !sameTenantIdentity(scope, readStoredTenantScope())
      )
        reload();
    };
    const recheck = () => {
      if (!document.hidden) void refresh();
    };
    window.addEventListener('storage', receive);
    window.addEventListener('focus', recheck);
    document.addEventListener('visibilitychange', recheck);
    const timer =
      enabled && scope.kind === 'organization'
        ? window.setInterval(recheck, 30000)
        : undefined;
    return () => {
      active.current++;
      pending.current = false;
      window.removeEventListener('storage', receive);
      window.removeEventListener('focus', recheck);
      document.removeEventListener('visibilitychange', recheck);
      window.clearInterval(timer);
    };
  }, [enabled, isAdmin, refresh, reload, scope, userId]);
  return { loading, failed, refresh };
}
