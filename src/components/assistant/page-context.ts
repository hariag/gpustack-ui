// Scope page resources and selected log excerpts to the current user, organization
// and route. Keep imports lightweight because resource pages use these hooks.

import { currentOrganizationIdAtom } from '@/atoms/user';
import {
  readStoredTenantScope,
  TENANT_CHANGE_EVENT,
  TENANT_SCOPE_STORAGE_KEY
} from '@/tenant/scope-store';
import { useLocation, useModel } from '@umijs/max';
import { atom, useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useId, useSyncExternalStore } from 'react';
import type { ChatContext } from './api';

function subscribeScope(changed: () => void) {
  const handle = (event: StorageEvent) => {
    if (event.key === null || event.key === TENANT_SCOPE_STORAGE_KEY) changed();
  };
  window.addEventListener(TENANT_CHANGE_EVENT, changed);
  window.addEventListener('storage', handle);
  return () => {
    window.removeEventListener(TENANT_CHANGE_EVENT, changed);
    window.removeEventListener('storage', handle);
  };
}

function tenantSnapshot() {
  const current = readStoredTenantScope();
  if (!current) return '';
  return JSON.stringify([
    current.kind === 'platform_all' ? null : current.id,
    current.kind === 'organization' ? current.role : current.kind
  ]);
}

export function useAssistantScope() {
  const { initialState } = useModel('@@initialState') || {};
  const userId = initialState?.currentUser?.id;
  const orgId = useAtomValue(currentOrganizationIdAtom);
  const tenant = useSyncExternalStore(subscribeScope, tenantSnapshot, () => '');
  if (userId == null) return;
  if (!tenant) return JSON.stringify([userId, orgId]);
  const [id, role] = JSON.parse(tenant);
  return JSON.stringify([
    userId,
    id,
    initialState?.currentUser?.is_admin ? 'admin' : role
  ]);
}

export type PageContext = ChatContext & {
  captured_at?: string;
  restart?: string;
};
type ResourceContext = Omit<PageContext, 'path' | 'title' | 'deployment_id'>;

type PublishedContext = {
  route: string;
  context: ResourceContext;
};
type AttachedExcerpt = PublishedContext & { owner: string };

const pageContextsAtom = atom<Record<string, PublishedContext>>({});
const excerptAtom = atom<AttachedExcerpt | undefined>(undefined);

function useContextRoute() {
  const location = useLocation();
  const scope = useAssistantScope();
  return JSON.stringify([
    scope,
    location.pathname,
    location.search,
    location.key
  ]);
}

export function usePublishAssistantContext(context?: ResourceContext) {
  const id = useId();
  const route = useContextRoute();
  const publish = useSetAtom(pageContextsAtom);
  const serialized = context && JSON.stringify(context);
  useEffect(() => {
    if (!serialized) return;
    publish((previous) => ({
      ...previous,
      [id]: { route, context: JSON.parse(serialized) }
    }));
    return () => publish(({ [id]: _removed, ...remaining }) => remaining);
  }, [id, route, serialized, publish]);
}

export function useAttachAssistantExcerpt(context?: ResourceContext) {
  const owner = useId();
  const route = useContextRoute();
  const attach = useSetAtom(excerptAtom);
  const serialized = context && JSON.stringify(context);

  useEffect(() => {
    if (!serialized) return;
    return () =>
      attach((current) => (current?.owner === owner ? undefined : current));
  }, [attach, owner, route, serialized]);

  return (excerpt: string) => {
    if (!context) return;
    attach({
      owner,
      route,
      context: {
        ...context,
        ...(excerpt && { excerpt, captured_at: new Date().toISOString() })
      }
    });
  };
}

export function useAssistantPageContext() {
  const { pathname } = useLocation();
  const route = useContextRoute();
  const contexts = useAtomValue(pageContextsAtom);
  const excerpt = useAtomValue(excerptAtom);
  const clearExcerpt = useSetAtom(excerptAtom);
  const active = Object.values(contexts).filter((item) => item.route === route);
  const resource =
    excerpt?.route === route
      ? excerpt.context
      : (
          active.findLast((item) => item.context.tab === 'logs') ??
          active.find((item) => item.context.resource === 'instance') ??
          active.at(-1)
        )?.context;
  return {
    openRequest: excerpt?.route === route ? excerpt : undefined,
    context: {
      path: pathname.slice(0, 256),
      title: document.title.slice(0, 160),
      ...resource
    },
    clearExcerpt: () =>
      clearExcerpt((current) => (current === excerpt ? undefined : current))
  };
}
