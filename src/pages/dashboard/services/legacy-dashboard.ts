import { request } from '@umijs/max';
import dayjs from 'dayjs';
import type {
  DashboardBucket,
  DashboardFilters,
  DashboardMetrics,
  DashboardOverview,
  DashboardProps,
  DashboardRank,
  DashboardRoute
} from '../config/types';

interface Usage {
  date: string;
  model_id?: number | null;
  provider_id?: number | null;
  model_name?: string;
  user_id?: number | null;
  user_name?: string;
  prompt_token_count: number;
  completion_token_count: number;
  request_count: number;
  prompt_cached_token_count?: number;
}

const counts = (): DashboardMetrics => ({
  input_tokens: 0,
  output_tokens: 0,
  input_cached_tokens: 0,
  total_tokens: 0,
  api_requests: 0,
  active_users: 0
});
const modelKey = (row: {
  model_id?: number | null;
  provider_id?: number | null;
  model_name?: string;
}) =>
  row.model_id != null
    ? 'model:' + row.model_id
    : 'provider:' + row.provider_id + ':' + row.model_name;

function add(total: DashboardMetrics, row: Usage) {
  total.input_tokens += row.prompt_token_count;
  total.output_tokens += row.completion_token_count;
  total.total_tokens += row.prompt_token_count + row.completion_token_count;
  total.api_requests += row.request_count;
  total.input_cached_tokens += row.prompt_cached_token_count ?? 0;
}

export function adaptDashboard(
  summary: DashboardProps,
  filters: DashboardFilters,
  clusters: DashboardOverview['clusters'],
  usage?: Usage[],
  now = dayjs()
): DashboardOverview {
  const period = filters.period === '30d' ? '30d' : '7d';
  const days = period === '30d' ? 30 : 7;
  const first = now.startOf('day').subtract(days - 1, 'day');
  const dateKey = 'YYYY-MM-DD';
  const dates = new Map<string, DashboardBucket>();
  for (let i = 0; i < days; i++) {
    const day = first.add(i, 'day');
    dates.set(day.format(dateKey), {
      ...counts(),
      start: day.toISOString(),
      end: i === days - 1 ? now.toISOString() : day.add(1, 'day').toISOString()
    });
  }
  // Raw legacy usage has no reliable cluster attribution. Only use it for
  // the unfiltered view. For a selected cluster use its scoped daily history.
  const history = summary.model_usage;
  const daily = (
    key:
      | 'api_request_history'
      | 'completion_token_history'
      | 'prompt_token_history'
  ) =>
    new Map<string, number>(
      (history?.[key] ?? []).map((point) => [
        dayjs.unix(point.timestamp).format(dateKey),
        point.value
      ])
    );
  const prompt = daily('prompt_token_history'),
    completion = daily('completion_token_history'),
    requests = daily('api_request_history');
  const rows: Usage[] =
    filters.cluster_id == null && Array.isArray(usage)
      ? usage
      : Array.from(prompt, ([date, input]) => ({
          date,
          prompt_token_count: input,
          completion_token_count: completion.get(date)!,
          request_count: requests.get(date)!
        }));
  const details = rows === usage;
  const current = counts();
  const routes = new Map<string, DashboardRoute>();
  const trends = new Map<string, Map<string, DashboardMetrics>>();
  const users = new Map<number, DashboardRank>();
  const dailyUsers = new Map<string, Set<number>>();
  const knownUsers = new Map(
    (history?.top_users ?? []).map((user) => [user.user_id, user.username])
  );
  const active = summary.active_models ?? [];
  const names = new Map(active.map((m) => [m.id, m.name]));
  let hasCache = details,
    hasUsers = details,
    hasUsage = false;
  for (const row of rows) {
    const bucket = dates.get(row.date);
    if (
      !bucket ||
      ![
        row.prompt_token_count,
        row.completion_token_count,
        row.request_count
      ].every(Number.isFinite)
    )
      continue;
    hasUsage = true;
    add(current, row);
    add(bucket, row);
    if (!details) continue;
    if (!Number.isFinite(row.prompt_cached_token_count)) hasCache = false;
    const key = modelKey(row);
    const route = routes.get(key) ?? {
      ...counts(),
      key,
      name: row.model_name || names.get(row.model_id) || key,
      deleted: false
    };
    add(route, row);
    routes.set(key, route);
    const trend = trends.get(key) ?? new Map<string, DashboardMetrics>();
    const point = trend.get(row.date) ?? counts();
    add(point, row);
    trend.set(row.date, point);
    trends.set(key, trend);
    if (row.user_id == null) {
      hasUsers = false;
      continue;
    }
    const user = users.get(row.user_id) ?? {
      ...counts(),
      id: row.user_id,
      name: row.user_name || knownUsers.get(row.user_id) || '#' + row.user_id
    };
    add(user, row);
    users.set(row.user_id, user);
    const ids = dailyUsers.get(row.date) ?? new Set<number>();
    ids.add(row.user_id);
    dailyUsers.set(row.date, ids);
    bucket.active_users = ids.size;
  }
  current.active_users = users.size;
  const top = <T extends DashboardMetrics>(
    items: Map<string | number, T>,
    metric: 'total_tokens' | 'api_requests'
  ) =>
    Array.from(items.values())
      .sort((a, b) => b[metric] - a[metric])
      .slice(0, 10);
  const c = summary.resource_counts;
  const group = (total?: number | null) => ({
    total: total ?? Number.NaN,
    states: {},
    unhealthy_items: [],
    unhealthy: Number.NaN
  });
  const unknown = () =>
    Object.fromEntries(
      Object.keys(counts()).map((k) => [k, Number.NaN])
    ) as unknown as DashboardMetrics;
  return {
    legacy: {
      details,
      hasCache: hasUsage && hasCache,
      hasUsers: hasUsage && hasUsers,
      hasUsage,
      load: summary.system_load?.current
    },
    period,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    start: first.toISOString(),
    end: now.toISOString(),
    generated_at: now.toISOString(),
    previous_start: '',
    previous_end: '',
    previous: unknown(),
    lifetime: unknown(),
    current,
    today: dates.get(now.format(dateKey))!,
    buckets: Array.from(dates.values()),
    clusters,
    unassigned_cluster_requests: 0,
    active_models: active.map((model) => ({
      ...model,
      period_token_count:
        details && hasUsage
          ? (routes.get(
              modelKey({
                model_id: model.id,
                provider_id: model.provider_id,
                model_name: model.name
              })
            )?.total_tokens ?? 0)
          : null
    })),
    resources: c
      ? {
          countsOnly: true,
          clusters: group(
            c.cluster_count ?? (filters.cluster_id != null ? 1 : undefined)
          ),
          workers: group(c.worker_count),
          gpus: group(c.gpu_count),
          deployments: group(c.model_count),
          replicas: group(c.model_instance_count),
          gpu_utilization: summary.system_load?.current?.gpu,
          vram_utilization: summary.system_load?.current?.vram
        }
      : undefined,
    routes_by_tokens: top(routes, 'total_tokens'),
    routes_by_requests: top(routes, 'api_requests'),
    route_count: routes.size,
    route_trends: Array.from(trends, ([key, points]) => ({
      key,
      total_tokens: Array.from(
        dates.keys(),
        (date) => points.get(date)?.total_tokens ?? 0
      ),
      api_requests: Array.from(
        dates.keys(),
        (date) => points.get(date)?.api_requests ?? 0
      )
    })),
    users_by_tokens: top(users, 'total_tokens'),
    users_by_requests: top(users, 'api_requests')
  };
}

export function initialUsagePeriod(
  rows: Usage[] | undefined,
  now = dayjs()
): '7d' | '30d' {
  const today = now.format('YYYY-MM-DD');
  const week = now.subtract(6, 'day').format('YYYY-MM-DD');
  const month = now.subtract(29, 'day').format('YYYY-MM-DD');
  let earlier = false;
  if (!Array.isArray(rows)) return '7d';
  for (const row of rows) {
    if (
      row.date > today ||
      row.date < month ||
      !(
        row.prompt_token_count > 0 ||
        row.completion_token_count > 0 ||
        row.request_count > 0
      )
    )
      continue;
    if (row.date >= week) return '7d';
    earlier = true;
  }
  return earlier ? '30d' : '7d';
}

export async function queryLegacyDashboard(
  filters: DashboardFilters,
  signal: AbortSignal,
  firstVisit = false
) {
  const now = dayjs();
  const discoverPeriod =
    firstVisit && filters.period === '7d' && filters.cluster_id == null;
  const get = <T>(url: string, params: object) =>
    request<T>(url, { method: 'GET', params, signal, skipErrorHandler: true });
  const [summary, clusters, usage] = await Promise.all([
    get<DashboardProps>('/dashboard', { cluster_id: filters.cluster_id }),
    get<{ items: DashboardOverview['clusters'] }>('/clusters', {
      page: -1
    }).catch(() => undefined),
    filters.cluster_id == null
      ? get<{ items: Usage[] }>('/dashboard/usage', {
          start_date: now
            .subtract(
              discoverPeriod || filters.period === '30d' ? 29 : 6,
              'day'
            )
            .format('YYYY-MM-DD'),
          end_date: now.format('YYYY-MM-DD')
        }).catch(() => undefined)
      : undefined
  ]);
  if (
    !summary?.resource_counts &&
    !summary?.model_usage &&
    !Array.isArray(summary?.active_models)
  )
    throw new Error('Invalid dashboard response');
  // The legacy endpoint only has day buckets. On entry, use its latest
  // nonempty week if possible, otherwise show the month containing usage.
  // Keep every explicit range selection, even when the result is empty.
  const window = discoverPeriod
    ? initialUsagePeriod(usage?.items, now)
    : filters.period;
  return adaptDashboard(
    summary,
    { ...filters, period: window },
    (clusters?.items ?? []).map(({ id, name }) => ({ id, name })),
    usage?.items,
    now
  );
}
