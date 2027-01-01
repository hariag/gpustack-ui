import type {
  AccessAuditFilters,
  AccessAuditItem,
  AccessAuditPage,
  AuditCategory,
  AuditResult
} from '@/services/enterprise/apis';
import dayjs, { type Dayjs } from 'dayjs';

export const DEFAULT_PAGE_SIZE = 10;
export const outcomes = ['total', 'success', 'denied', 'error'] as const;
export const categories = ['all', 'login', 'permission', 'access'] as const;

export type ResultKey = AuditResult | 'total';
export type CategoryKey = AuditCategory | 'all';

export interface Search {
  page: number;
  perPage: number;
  category: CategoryKey;
  result: ResultKey;
  keyword: string;
  range: [Dayjs, Dayjs] | null;
  snapshot?: number;
}

export function initialQuery(perPage: number, today = dayjs()): Search {
  return {
    page: 1,
    perPage,
    category: 'all',
    result: 'total',
    keyword: '',
    range: [today.subtract(6, 'day'), today]
  };
}

export function filtersFor(q: Search): AccessAuditFilters {
  return {
    ...(q.range && {
      start: q.range[0].startOf('day').toISOString(),
      end: q.range[1].add(1, 'day').startOf('day').toISOString()
    }),
    ...(q.category !== 'all' && { category: q.category }),
    ...(q.result !== 'total' && { result: q.result }),
    ...(q.keyword.trim() && { keyword: q.keyword.trim() }),
    ...(q.snapshot != null && { snapshot: q.snapshot })
  };
}

export function isAligned(page: AccessAuditPage, q: Search) {
  const { summary: s, pagination: p } = page;
  return (
    s.total === s.success + s.denied + s.error &&
    s[q.result] === p.total &&
    p.page === q.page &&
    p.perPage === q.perPage &&
    page.items.length ===
      Math.min(p.perPage, Math.max(0, p.total - (p.page - 1) * p.perPage)) &&
    page.items.every(
      (row) =>
        row.id <= page.snapshot &&
        categories.some((key) => key === row.category) &&
        (q.category === 'all' || row.category === q.category) &&
        (q.result === 'total' || row.result === q.result)
    )
  );
}

const targets: Record<string, string> = {
  user: 'user',
  users: 'user',
  profile: 'profile',
  activation: 'activation',
  user_membership: 'userMembership',
  membership: 'membership',
  group: 'group',
  groups: 'group',
  group_member: 'groupMember',
  organization: 'organization',
  organizations: 'organization',
  api_key: 'apiKey',
  'api-keys': 'apiKey',
  ip_rule: 'ipRule',
  ip_access_rule: 'ipRule',
  'ip-access-rules': 'ipRule',
  priority: 'priority',
  authentication: 'authentication',
  cluster_access: 'clusterAccess',
  user_directory: 'userDirectory',
  org_directory: 'orgDirectory',
  audit: 'audit',
  billing: 'billing',
  cloud_credentials: 'cloud',
  quotas: 'quotas',
  rate_limits: 'limits',
  ip_access_rules: 'ipRule'
};

export type Translate = (
  key: string,
  values?: Record<string, string | number>
) => string;

export function describe(row: AccessAuditItem, t: Translate) {
  const path = row.request_path;
  if (row.category === 'login') {
    if (path.includes('logout')) return t('logout');
    const provider = path.match(/^\/auth\/(ldap|saml|cas|oidc)\//)?.[1];
    return provider
      ? t('sso', { provider: provider.toUpperCase() })
      : t('signIn');
  }
  if (row.action === 'ip.denied') return t('ipDenied');
  if (path.endsWith('/update-password')) return t('changePassword');
  if (path.endsWith('/rotate')) return t('rotate');
  if (
    path.endsWith('/activation') &&
    typeof row.after_redacted?.is_active === 'boolean'
  ) {
    return t(row.after_redacted.is_active ? 'enable' : 'disable');
  }
  if (path.endsWith('/export')) return t('exportAudit');
  if (path.endsWith('/verify')) return t('verify');
  if (path.endsWith('/test')) return t('checkPolicy');
  const type =
    path.includes('/members') && !path.includes('/memberships')
      ? path.startsWith('/v2/groups/')
        ? 'groupMember'
        : 'membership'
      : targets[row.resource_type || ''] || targets[row.action.split('.')[0]];
  if (!type) return t('request');
  if (
    row.http_method === 'POST' &&
    (type === 'membership' || type === 'groupMember')
  )
    return t('addMember', { target: t(type) });
  if (row.http_method === 'PUT' && type === 'membership')
    return t('changeRole');
  if (type === 'clusterAccess' && row.http_method !== 'GET')
    return t(row.http_method === 'DELETE' ? 'revokeCluster' : 'grantCluster');
  const verb =
    row.http_method === 'DELETE'
      ? 'remove'
      : row.http_method === 'POST'
        ? 'create'
        : row.http_method === 'GET'
          ? 'read'
          : 'update';
  return t(verb, { target: t(type) });
}

export function actorName(row: AccessAuditItem, t: Translate) {
  return (
    row.actor_name || (row.actor_id != null ? `#${row.actor_id}` : t('unknown'))
  );
}

export function unverified(row: AccessAuditItem) {
  return (
    row.category === 'login' &&
    row.result !== 'success' &&
    !!row.actor_name &&
    row.actor_id == null
  );
}

export function targetName(row: AccessAuditItem, t: Translate) {
  if (row.resource_name) return row.resource_name;
  if (row.category === 'login') return actorName(row, t);
  if (row.resource_id) return '#' + row.resource_id;
  return row.request_path;
}

export function describeChanges(
  v: Record<string, unknown> | null | undefined,
  t: Translate
) {
  if (!v) return [];
  const result: string[] = [];
  if (v.role === 'owner' || v.role === 'member') result.push(t(v.role));
  if (typeof v.is_admin === 'boolean')
    result.push(t(v.is_admin ? 'admin' : 'regular'));
  if (typeof v.is_active === 'boolean')
    result.push(t(v.is_active ? 'enabled' : 'disabled'));
  if (Array.isArray(v.member_ids)) {
    const ids = v.member_ids.filter(Number.isSafeInteger).map((id) => '#' + id);
    if (ids.length) result.push(ids.join(', '));
    if (typeof v.member_count === 'number' && v.member_count > ids.length)
      result.push(t('memberCount', { count: v.member_count }));
  }
  return result;
}
