import { isPrincipalId, ORGANIZATION_HEADER } from '../config';

export type TokenQuotaScope = {
  actorId: number;
  organizationId: number;
  view: 'scoped' | 'platform';
};
export type TokenQuota = {
  id: number;
  day: string;
  revision: number;
  cap: number | null;
  settled: number | null;
  open: number | null;
  remaining: number | null;
};

export const validQuotaInteger = (value: unknown): value is number =>
  typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;

export function parseQuotaInput(value: string): number | undefined {
  if (!/^(?:0|[1-9][0-9]{0,15})$/.test(value)) return undefined;
  const number = Number(value);
  return validQuotaInteger(number) ? number : undefined;
}

export class QuotaError extends Error {
  constructor(public readonly status: number) {
    super('Organization token limit is unavailable');
  }
}

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value))
    throw new QuotaError(502);
  return value as Record<string, unknown>;
}

function utcDay(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return false;
  const parsed = new Date(value + 'T00:00:00Z');
  return (
    Number.isFinite(parsed.valueOf()) &&
    parsed.toISOString().slice(0, 10) === value
  );
}

export function parseTokenQuota(value: unknown, org: number): TokenQuota {
  const row = record(value);
  const {
    organization_id,
    utc_date,
    revision,
    daily_limit,
    settled_tokens,
    open_hold_tokens,
    remaining_for_admission
  } = row;
  if (
    !isPrincipalId(org) ||
    organization_id !== org ||
    !utcDay(utc_date) ||
    !validQuotaInteger(revision)
  )
    throw new QuotaError(502);
  if (
    daily_limit === null &&
    revision === 0 &&
    settled_tokens === null &&
    open_hold_tokens === null &&
    remaining_for_admission === null
  )
    return {
      id: org,
      day: utc_date,
      revision,
      cap: null,
      settled: null,
      open: null,
      remaining: null
    };
  if (
    !validQuotaInteger(daily_limit) ||
    revision === 0 ||
    !validQuotaInteger(settled_tokens) ||
    !validQuotaInteger(open_hold_tokens) ||
    !validQuotaInteger(remaining_for_admission) ||
    remaining_for_admission > daily_limit
  )
    throw new QuotaError(502);
  return {
    id: org,
    day: utc_date,
    revision,
    cap: daily_limit,
    settled: settled_tokens,
    open: open_hold_tokens,
    remaining: remaining_for_admission
  };
}

export function createTokenQuotaClient(
  transport: typeof fetch,
  scope: TokenQuotaScope
) {
  if (
    !isPrincipalId(scope.actorId) ||
    !isPrincipalId(scope.organizationId) ||
    !['platform', 'scoped'].includes(scope.view)
  )
    throw new QuotaError(403);
  const endpoint = '/v2/organization-token-quotas/' + scope.organizationId;
  const request = async (
    path: string,
    signal: AbortSignal,
    write?: { expected_revision: number; daily_limit: number }
  ) => {
    signal.throwIfAborted();
    const headers: Record<string, string> = { Accept: 'application/json' };
    if (path === endpoint && scope.view === 'scoped')
      headers[ORGANIZATION_HEADER] = String(scope.organizationId);
    if (write) headers['Content-Type'] = 'application/json';
    const response = await transport(path, {
      method: write ? 'PUT' : 'GET',
      credentials: 'same-origin',
      redirect: 'error',
      cache: 'no-store',
      headers,
      signal,
      ...(write ? { body: JSON.stringify(write) } : {})
    });
    signal.throwIfAborted();
    if (!response.ok) throw new QuotaError(response.status);
    if (response.status !== 200) throw new QuotaError(502);
    const value = await response.json();
    signal.throwIfAborted();
    return value;
  };
  const actor = async (signal: AbortSignal) => {
    const user = record(await request('/v2/users/me', signal));
    if (user.id !== scope.actorId || typeof user.is_admin !== 'boolean')
      throw new QuotaError(403);
    return user.is_admin;
  };
  return {
    async read(signal: AbortSignal) {
      const isAdmin = await actor(signal);
      if (scope.view === 'platform' && !isAdmin) throw new QuotaError(403);
      const quota = parseTokenQuota(
        await request(endpoint, signal),
        scope.organizationId
      );
      return { quota, isAdmin };
    },
    async write(revision: number, cap: number, signal: AbortSignal) {
      if (
        !validQuotaInteger(revision) ||
        revision >= Number.MAX_SAFE_INTEGER ||
        !validQuotaInteger(cap)
      )
        throw new QuotaError(422);
      if (!(await actor(signal))) throw new QuotaError(403);
      const value = parseTokenQuota(
        await request(endpoint, signal, {
          expected_revision: revision,
          daily_limit: cap
        }),
        scope.organizationId
      );
      if (value.revision !== revision + 1 || value.cap !== cap)
        throw new QuotaError(502);
      return value;
    }
  };
}
