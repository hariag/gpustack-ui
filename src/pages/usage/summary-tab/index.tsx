/**
 * Summary Tab — cross-resource overview, organized by domain.
 *
 * Token, media, and time-based resources carry different units, so the page
 * renders symmetric full-width domain sections instead of a flat KPI stack.
 * Each section is identical in shape: a headline stat line, then a breakdown
 * donut (left) and a daily trend (right).
 *
 *   ● Tokens   headline · Input/Output donut · Tokens-over-time
 *   ● Media    headline · Model-Category donut · Media-requests-over-time (stacked)
 *   ● Compute  headline · instance-type donut · Usage-over-time
 *   ● Storage  headline · storage-type donut · GB-Days-over-time
 *
 * Data sources (all share date + scope):
 *   - /usage/summary                 → token totals (Input/Output) + compute type donut
 *   - /usage/breakdown (tokens)      → Tokens trend (daily)
 *   - /usage/breakdown (media)       → Media headline, category donut & stacked trend
 *   - /usage/resource/breakdown      → Compute trend + active instances
 *   - /usage/storage/breakdown       → Storage trend, volumes, type donut
 *
 * Shows quantity metrics only (no cost). Donuts use each domain's natural unit
 * (tokens / requests / Usage hours / GB-Days); a true cross-resource split
 * needs a common unit. Compute uses Usage rather than GPU-Hours because the
 * latter is 0 on every CPU-only shape, which dropped those slices out of the
 * ring entirely.
 */
import { CHART_SERIES_COLORS } from '@/config/chart-colors';
import { useCoolAccents } from '@/hooks/use-cool-colors';
import useUserSettings from '@/hooks/use-user-settings';
import BarChart, { type BarSeriesItem } from '@/pages/_components/bar-chart';
import PieChart from '@/pages/_components/pie-chart';
import { getTokenFlashPlugin } from '@/plugins';
import { formatLargeNumber } from '@/utils';
import { CardWrapper } from '@tokenflash/core-ui';
import { useAccess, useIntl, useModel } from '@umijs/max';
import { Col, Row } from 'antd';
import dayjs from 'dayjs';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import ResourceFilterBar from '../components/resource-filter-bar';
import UsageHint from '../components/usage-hint';
import { FilterOptionType } from '../config/types';
import useResourceMeta, { SelectOption } from '../hooks/use-resource-meta';
import useQueryUsageMetaData from '../services/use-query-meta-data';
import { formatUsageNumber } from '../utils/format-usage-number';
import {
  API_REQUESTS_METRIC,
  formatAudioSeconds,
  getMediaOperationLabel,
  getMediaOperationsFromMeta,
  hasMediaSupport,
  MEDIA_OPERATION_COLORS,
  orderMediaOperationKeys,
  UNKNOWN_MEDIA_OP_KEY
} from '../utils/media-usage';
import {
  bucketKey,
  generateBucketRange,
  Granularity
} from '../utils/time-buckets';
import useQueryResourceBreakdown from './services/use-query-resource-breakdown';
import useQueryStorageBreakdown from './services/use-query-storage-breakdown';
import useQueryTimeSeriesData from './services/use-query-timeseries-data';
import useQueryUsageSummary from './services/use-query-usage-summary';
import css from './summary.module.less';

type Scope = 'self' | 'all';

type QueryParams = {
  start: string;
  end: string;
  selectedUsers: number[];
  // Platform-wide "All" view only (enterprise-gated); empty otherwise.
  selectedOrganizations: number[];
  selectedUserGroups: number[];
};

// Round to at most 2 decimals everywhere (avoid 1.60999999… in the donut center).
const round2 = (n?: number) => Math.round((Number(n) || 0) * 100) / 100;
const trendLabel = (gran: Granularity) => (v: any) =>
  gran === 'hour'
    ? dayjs(v).format('MM-DD HH:00')
    : gran === 'month'
      ? dayjs(v).format('YYYY-MM')
      : dayjs(v).format('MM-DD');

// Collapse {date,value} rows onto a contiguous bucketed x-axis.
const buildTrend = (
  rows: { date?: string; value: number }[],
  gran: Granularity,
  start: string,
  end: string
): { xAxis: string[]; data: number[] } => {
  const map = new Map<string, number>();
  rows.forEach((r) => {
    if (!r.date) return;
    const k = bucketKey(r.date, gran);
    map.set(k, (map.get(k) ?? 0) + r.value);
  });
  // The x-axis is strictly the selected [start, end] range. We deliberately do
  // NOT union in the data's own bucket keys: on a date-range change the new
  // start/end render a frame before the in-flight request resolves, so `map`
  // still holds the previous range's dates — merging them would briefly show a
  // union of both ranges (a gap + doubled axis). Dropping out-of-range points is
  // safe for the `day` granularity used here, since generateBucketRange already
  // emits every in-range day; revisit this if week/month granularity is added
  // (their bucket keys can fall outside the stepped range).
  const xAxis = generateBucketRange(start, end, gran);
  return { xAxis, data: xAxis.map((k) => map.get(k) ?? 0) };
};

// A secondary "label · value" fragment for the headline line.
const Stat: React.FC<{ value: React.ReactNode; label: string }> = ({
  value,
  label
}) => (
  <span className={css.stat}>
    <span>{label}</span>
    <span className={css.value}>{value}</span>
  </span>
);

const DomainSection: React.FC<{
  pieLoading?: boolean;
  barLoading?: boolean;
  title: string;
  accent: string;
  headline: React.ReactNode;
  donutData: { name: string; value: number }[];
  donutColors?: string[];
  donutTotalLabel: string;
  // Unit for the donut centre, when the section's quantity has one. Matches the
  // headline stat beside it — Compute prints "5.83 h" there, so a bare 5.83 in
  // the donut reads as a different figure.
  donutTotalUnit?: string;
  trendTitle: string;
  trendXAxis: string[];
  trendData?: number[];
  trendSeries?: BarSeriesItem[];
  trendColor: string;
  trendGran: Granularity;
  total?: number;
  pieReady: boolean;
  barReady: boolean;
}> = ({
  pieLoading,
  barLoading,
  title,
  accent,
  headline,
  donutData,
  donutColors,
  donutTotalLabel,
  donutTotalUnit,
  trendTitle,
  trendXAxis,
  trendData = [],
  trendSeries,
  trendColor,
  trendGran,
  total,
  pieReady,
  barReady
}) => {
  const donutTotal = round2(donutData.reduce((s, d) => s + (d.value || 0), 0));

  const seriesData = useMemo(() => {
    const raw = trendSeries ?? [
      { name: trendTitle, data: trendData, color: trendColor }
    ];
    return raw.filter((s) => s.data.some((v) => Boolean(v)));
  }, [trendSeries, trendTitle, trendData, trendColor]);

  const showPie = pieLoading || donutData.some((item) => item.value > 0);
  const showTrend = barLoading || seriesData.length > 0;
  const noPlots =
    !pieReady || !barReady || total == null
      ? 'unavailable'
      : total > 0
        ? 'noPlots'
        : 'empty';

  return (
    <CardWrapper
      style={{
        paddingBlock: 18,
        paddingInline: 24,
        borderRadius: 'var(--border-radius-container)',
        background: 'var(--ant-color-bg-container)',
        boxShadow: 'var(--ais-shadow)'
      }}
    >
      <div className={css.header}>
        <span className={css.title}>
          <span
            aria-hidden="true"
            className={css.line}
            style={{ background: accent }}
          />
          {title}
        </span>
        <span className={css.stats}>{headline}</span>
      </div>
      {!showPie && !showTrend ? (
        <UsageHint state={noPlots} resource={title} />
      ) : (
        <div className={css.content}>
          <div className={css.pie}>
            {showPie ? (
              <PieChart
                loading={pieLoading}
                data={donutData}
                colors={donutColors}
                height={190}
                total={donutTotal}
                totalLabel={donutTotalLabel}
                totalUnit={donutTotalUnit}
              />
            ) : (
              <UsageHint
                state={pieReady ? 'noBreakdown' : 'unavailable'}
                height={146}
              />
            )}
          </div>
          <div className={css.trend}>
            {showTrend ? (
              <BarChart
                loading={barLoading}
                seriesData={seriesData}
                xAxisData={trendXAxis}
                height={190}
                grid={{ bottom: 0 }}
                title={trendTitle}
                labelFormatter={trendLabel(trendGran)}
                tooltipValueFormatter={(v) =>
                  formatLargeNumber(round2(Number(v))) as string
                }
              />
            ) : (
              <UsageHint
                state={barReady ? 'noTrend' : 'unavailable'}
                height={146}
              />
            )}
          </div>
        </div>
      )}
    </CardWrapper>
  );
};

type UsageMetaData = ReturnType<typeof useQueryUsageMetaData>['detailData'];

const SummaryTab: React.FC<{ usageMeta?: UsageMetaData }> = ({
  usageMeta: sharedUsageMeta
}) => {
  const access = useAccess();
  const intl = useIntl();
  const fmt = (n?: number, unit = '') =>
    formatUsageNumber(n, intl.locale, unit);
  const { initialState } = useModel('@@initialState');
  const currentUserId = initialState?.currentUser?.id;
  const t = (id: string) => intl.formatMessage({ id });
  // One vivid primary per summary card (Tokens / Compute / Storage).
  const coolColors = useCoolAccents()(3);
  const { isDarkTheme } = useUserSettings();
  const mediaPalette = isDarkTheme
    ? MEDIA_OPERATION_COLORS.dark
    : MEDIA_OPERATION_COLORS.light;
  const fallbackMediaColors = isDarkTheme
    ? CHART_SERIES_COLORS.dark
    : CHART_SERIES_COLORS.light;

  // No All/My dropdown (matches the Tokens tab): managers see the org-wide
  // view and narrow it with the user filter, others only their own rows.
  const canManageUsers = !!access.canSeeOrgAdmin;
  const scope: Scope = canManageUsers ? 'all' : 'self';
  // Summary trends are fixed to a daily granularity (no granularity control).
  const granularity: Granularity = 'day';

  // Date range + user filter live together: every fetch keys off all three, so
  // a single object keeps them in sync and trims the dependency arrays.
  const [queryParams, setQueryParams] = useState<QueryParams>({
    start: dayjs().subtract(29, 'day').format('YYYY-MM-DD'),
    end: dayjs().format('YYYY-MM-DD'),
    selectedUsers: [],
    selectedOrganizations: [],
    selectedUserGroups: []
  });
  const {
    start,
    end,
    selectedUsers,
    selectedOrganizations,
    selectedUserGroups
  } = queryParams;
  const resourceMeta = useResourceMeta(scope);
  const { creators: resourceUsers } = resourceMeta;
  const { detailData: localTokenMeta, fetchData: fetchTokenMeta } =
    useQueryUsageMetaData();
  const tokenMeta = sharedUsageMeta ?? localTokenMeta;
  const showMedia = useMemo(() => hasMediaSupport(tokenMeta), [tokenMeta]);
  const mediaOperations = useMemo(
    () => getMediaOperationsFromMeta(tokenMeta.operations),
    [tokenMeta.operations]
  );
  const supportsOperationGroupBy = useMemo(
    () =>
      !tokenMeta?.group_bys?.length ||
      tokenMeta.group_bys.some((item) => item.key === 'operation'),
    [tokenMeta?.group_bys]
  );

  // Plugins can combine the available domains for their filter options.
  const pluginFilterOptions =
    getTokenFlashPlugin()?.usage?.summaryFilterOptions?.({
      resourceMeta,
      tokenMeta
    });
  const organizations =
    pluginFilterOptions?.organizations ?? resourceMeta.organizations;
  const userGroups =
    pluginFilterOptions?.user_groups ?? resourceMeta.user_groups;

  // The user filter unions two sources: resource creators (GPU / storage
  // usage) and the token-usage users (/usage/meta) — a user may appear in only
  // one. Deduped by user id. The token meta also carries the per-user identity
  // the token-series endpoint filters on (see ``tokenUserById``).
  const userOptions = useMemo<SelectOption[]>(() => {
    const map = new Map<number, SelectOption>();
    resourceUsers.forEach((u) =>
      map.set(u.value, {
        value: u.value,
        label: u.label,
        deleted: u.deleted,
        isCurrent: u.isCurrent
      })
    );
    (tokenMeta?.users || []).forEach((u) => {
      const id = u.identity.current?.user_id;
      if (id == null) return;
      const existing = map.get(id);
      if (existing) {
        // A user in both sources is deleted if either marks it so, so the
        // dropdown still shows the DeletedTag.
        if (u.deleted) existing.deleted = true;
        return;
      }
      map.set(id, {
        value: id,
        label: u.label,
        deleted: u.deleted,
        isCurrent: currentUserId != null && id === currentUserId
      });
    });
    // Signed-in user first (tagged "[Current Account]", matches the Tokens
    // tab), deleted entries last, everything else keeps its order — regardless
    // of which source it came from.
    const rank = (o: SelectOption) => (o.isCurrent ? 0 : o.deleted ? 2 : 1);
    return Array.from(map.values()).sort((a, b) => rank(a) - rank(b));
  }, [resourceUsers, tokenMeta, currentUserId]);

  // user id → the identity object the token series filters by. Built from the
  // token meta so the trend's ``users`` filter carries the real identity.
  const tokenUserById = useMemo(() => {
    const map = new Map<number, FilterOptionType>();
    (tokenMeta?.users || []).forEach((u) => {
      const id = u.identity.current?.user_id;
      if (id != null) map.set(id, { identity: u.identity });
    });
    return map;
  }, [tokenMeta]);

  const {
    detailData: summary,
    loading: summaryLoading,
    fetchData: fetchSummary
  } = useQueryUsageSummary();
  const {
    detailData: tokenSeriesData,
    loading: tokenSeriesLoading,
    fetchData: fetchTokenSeries
  } = useQueryTimeSeriesData();
  const {
    detailData: mediaSeriesData,
    loading: mediaSeriesLoading,
    fetchData: fetchMediaSeries
  } = useQueryTimeSeriesData({ key: 'mediaTimeSeries' });
  const {
    detailData: computeByDate,
    loading: computeLoading,
    fetchData: fetchComputeBreakdown
  } = useQueryResourceBreakdown();
  const {
    detailData: storageByDate,
    loading: storageByDateLoading,
    fetchData: fetchStorageByDate
  } = useQueryStorageBreakdown({ key: 'storageByDate' });
  const {
    detailData: storageByType,
    loading: storageByTypeLoading,
    fetchData: fetchStorageByType
  } = useQueryStorageBreakdown({ key: 'storageByType' });

  const buildSharedTokenFilters = useCallback(
    (params: QueryParams) => {
      const tokenUserFilter: { users?: FilterOptionType[] } = params
        .selectedUsers.length
        ? {
            users: params.selectedUsers.map(
              (id) =>
                tokenUserById.get(id) ??
                ({
                  identity: { current: { user_id: id } }
                } as unknown as FilterOptionType)
            )
          }
        : {};
      return {
        ...tokenUserFilter,
        ...getTokenFlashPlugin()?.usage?.summaryTokenFilters?.({
          selectedOrganizations: params.selectedOrganizations,
          selectedUserGroups: params.selectedUserGroups
        })
      };
    },
    [tokenUserById]
  );

  const fetchMediaSeriesFor = useCallback(
    (params: QueryParams) =>
      fetchMediaSeries({
        start_date: params.start,
        end_date: params.end,
        scope,
        metric: API_REQUESTS_METRIC,
        group_by: supportsOperationGroupBy ? ['date', 'operation'] : ['date'],
        granularity,
        page: -1,
        filters: {
          ...buildSharedTokenFilters(params),
          operations: mediaOperations
        }
      }),
    [
      buildSharedTokenFilters,
      fetchMediaSeries,
      mediaOperations,
      scope,
      supportsOperationGroupBy
    ]
  );

  // Both token totals and the trend must use the same domain exclusion.
  const fetchTokenDomainFor = useCallback(
    (params: QueryParams) =>
      Promise.all([
        fetchSummary({
          start_date: params.start,
          end_date: params.end,
          scope,
          creator_ids: params.selectedUsers.length
            ? params.selectedUsers
            : undefined,
          organization_ids: params.selectedOrganizations.length
            ? params.selectedOrganizations
            : undefined,
          user_group_ids: params.selectedUserGroups.length
            ? params.selectedUserGroups
            : undefined,
          exclude_operations: mediaOperations
        }),
        fetchTokenSeries({
          start_date: params.start,
          end_date: params.end,
          scope,
          metric: 'total_tokens',
          group_by: ['date'],
          granularity,
          page: -1,
          filters: {
            ...buildSharedTokenFilters(params),
            exclude_operations: mediaOperations
          }
        })
      ]),
    [
      buildSharedTokenFilters,
      fetchSummary,
      fetchTokenSeries,
      mediaOperations,
      scope
    ]
  );

  const fetchAll = async (params?: Partial<QueryParams>) => {
    const currentParams = {
      ...queryParams,
      ...params
    };

    const commonParams = {
      start_date: currentParams.start,
      end_date: currentParams.end,
      scope
    };
    const paginationParams = {
      ...commonParams,
      page: 1,
      perPage: 100
    };

    if (params) {
      setQueryParams(currentParams);
    }

    // "filter by user" (+ enterprise org / user-group) — restricts every
    // resource fetch to these creator / org / group ids.
    const creatorFilter =
      currentParams.selectedUsers.length ||
      currentParams.selectedOrganizations.length ||
      currentParams.selectedUserGroups.length
        ? {
            ...(currentParams.selectedUsers.length
              ? { creator_ids: currentParams.selectedUsers }
              : {}),
            ...(currentParams.selectedOrganizations.length
              ? { organization_ids: currentParams.selectedOrganizations }
              : {}),
            ...(currentParams.selectedUserGroups.length
              ? { user_group_ids: currentParams.selectedUserGroups }
              : {})
          }
        : undefined;

    const requests: Promise<unknown>[] = [
      fetchTokenDomainFor(currentParams),

      fetchStorageByType({
        ...paginationParams,
        group_by: ['type'],
        filters: creatorFilter
      }),

      fetchComputeBreakdown({
        ...paginationParams,
        page: -1,
        group_by: ['date'],
        granularity,
        filters: creatorFilter
      }),

      fetchStorageByDate({
        ...paginationParams,
        page: -1,
        group_by: ['date'],
        granularity,
        filters: creatorFilter
      })
    ];

    if (showMedia) {
      requests.push(fetchMediaSeriesFor(currentParams));
    }

    await Promise.all(requests);
  };

  // --- derived: donuts ---
  const tokenDonut = useMemo(
    () => [
      { name: t('usage.metric.input'), value: summary?.input_tokens ?? 0 },
      { name: t('usage.metric.output'), value: summary?.output_tokens ?? 0 }
    ],
    [summary]
  );
  const computeDonut = useMemo(
    () =>
      (summary?.distribution ?? []).map((d) => ({
        name: d.label,
        value: d.value
      })),
    [summary]
  );
  const storageDonut = useMemo(
    () =>
      (storageByType?.items ?? [])
        .filter((i) => (i.storage_gb_days || 0) > 0)
        .map((i) => ({
          name: i.gpu_type || t('usage.common.unknown'),
          value: i.storage_gb_days
        })),
    [storageByType]
  );

  const getMediaColorForOp = useCallback(
    (op: string, extraIndex: number): string => {
      if (op in mediaPalette) {
        return mediaPalette[op as keyof typeof mediaPalette];
      }
      return fallbackMediaColors[extraIndex % fallbackMediaColors.length];
    },
    [fallbackMediaColors, mediaPalette]
  );

  const { mediaDonut, mediaDonutColors } = useMemo(() => {
    const items = mediaSeriesData?.items ?? [];
    const byOp = new Map<string, number>();
    let hasNamedOp = false;
    items.forEach((item) => {
      const op = item.operation?.value;
      if (op) hasNamedOp = true;
      const key = op || UNKNOWN_MEDIA_OP_KEY;
      byOp.set(key, (byOp.get(key) ?? 0) + Number(item.api_requests ?? 0));
    });

    if (!hasNamedOp) {
      const total = Number(mediaSeriesData?.summary?.api_requests ?? 0);
      return {
        mediaDonut:
          total > 0 ? [{ name: t('usage.tabs.media'), value: total }] : [],
        mediaDonutColors: [mediaPalette.image_generation]
      };
    }

    const orderedOps = orderMediaOperationKeys(byOp.keys());

    const slices: { name: string; value: number }[] = [];
    const colors: string[] = [];
    let extraColorIdx = 0;
    orderedOps.forEach((op) => {
      const value = byOp.get(op) ?? 0;
      if (value > 0) {
        const isKnown = op in mediaPalette;
        slices.push({
          name:
            op === UNKNOWN_MEDIA_OP_KEY
              ? t('usage.common.unknown')
              : getMediaOperationLabel(op),
          value
        });
        colors.push(getMediaColorForOp(op, isKnown ? 0 : extraColorIdx++));
      }
    });
    return { mediaDonut: slices, mediaDonutColors: colors };
  }, [mediaSeriesData, mediaPalette, getMediaColorForOp, intl]);

  // --- derived: trends ---
  const tokenTrend = useMemo(
    () =>
      buildTrend(
        (tokenSeriesData?.items || []).map((it: any) => ({
          date: it?.date?.value,
          value: Number(it?.total_tokens ?? 0)
        })),
        granularity,
        start,
        end
      ),
    [tokenSeriesData, granularity, start, end]
  );

  const { mediaTrendXAxis, mediaTrendSeries } = useMemo(() => {
    const xAxis = generateBucketRange(start, end, granularity);
    const items = mediaSeriesData?.items ?? [];
    const byOpDate = new Map<string, Map<string, number>>();
    let hasOpDimension = false;

    items.forEach((it) => {
      const date = it?.date?.value;
      if (!date) return;
      const bucket = bucketKey(date, granularity);
      const val = Number(it?.api_requests ?? 0);
      const op = it?.operation?.value;
      if (op) {
        hasOpDimension = true;
      }
      const key = op || UNKNOWN_MEDIA_OP_KEY;
      if (!byOpDate.has(key)) {
        byOpDate.set(key, new Map());
      }
      const dateMap = byOpDate.get(key)!;
      dateMap.set(bucket, (dateMap.get(bucket) ?? 0) + val);
    });

    if (!hasOpDimension) {
      const fallback = buildTrend(
        items.map((it) => ({
          date: it?.date?.value,
          value: Number(it?.api_requests ?? 0)
        })),
        granularity,
        start,
        end
      );
      return {
        mediaTrendXAxis: fallback.xAxis,
        mediaTrendSeries: [
          {
            name: t('usage.summary.mediaRequestsOverTime'),
            data: fallback.data,
            color: mediaPalette.image_generation
          }
        ] as BarSeriesItem[]
      };
    }

    const orderedOps = orderMediaOperationKeys(byOpDate.keys());

    const series: BarSeriesItem[] = [];
    let extraColorIdx = 0;
    orderedOps.forEach((op) => {
      const dateMap = byOpDate.get(op);
      if (!dateMap) return;
      const data = xAxis.map((k) => dateMap.get(k) ?? 0);
      if (data.some((v) => v > 0)) {
        const isKnown = op in mediaPalette;
        series.push({
          name:
            op === UNKNOWN_MEDIA_OP_KEY
              ? t('usage.common.unknown')
              : getMediaOperationLabel(op),
          data,
          color: getMediaColorForOp(op, isKnown ? 0 : extraColorIdx++),
          stack: 'total'
        });
      }
    });

    return { mediaTrendXAxis: xAxis, mediaTrendSeries: series };
  }, [
    mediaSeriesData,
    granularity,
    start,
    end,
    mediaPalette,
    getMediaColorForOp,
    intl
  ]);

  const computeTrend = useMemo(
    () =>
      buildTrend(
        (computeByDate?.items ?? []).map((it) => ({
          date: it.date,
          // Usage, not gpu_hours: the latter is 0 on every CPU-only row, so a
          // fleet of CPU instances drew a flat zero line.
          value: Number(it.unit_hours ?? 0)
        })),
        granularity,
        start,
        end
      ),
    [computeByDate, granularity, start, end]
  );

  const storageTrend = useMemo(
    () =>
      buildTrend(
        (storageByDate?.items ?? []).map((it) => ({
          date: it.date,
          value: Number(it.storage_gb_days ?? 0)
        })),
        granularity,
        start,
        end
      ),
    [storageByDate, granularity, start, end]
  );

  const mediaSum = mediaSeriesData?.summary;
  const computeSum = computeByDate?.summary;
  const storageSum = storageByDate?.summary;

  const handleDateRangeChange = (dates: [dayjs.Dayjs, dayjs.Dayjs]) => {
    fetchAll({
      start: dates[0].format('YYYY-MM-DD'),
      end: dates[1].format('YYYY-MM-DD')
    });
  };

  const handleUserFilterChange = (users: number[]) => {
    fetchAll({ selectedUsers: users });
  };

  const handleOrganizationsChange = (ids: number[]) => {
    fetchAll({ selectedOrganizations: ids });
  };

  const handleUserGroupsChange = (ids: number[]) => {
    fetchAll({ selectedUserGroups: ids });
  };

  const onRefresh = () => {
    fetchAll();
  };

  const mediaOperationKey = JSON.stringify(
    [...new Set(mediaOperations)].sort()
  );
  const prevMediaMetaRef = useRef({
    showMedia,
    mediaOperationKey,
    supportsOperationGroupBy
  });

  useEffect(() => {
    if (!sharedUsageMeta) {
      fetchTokenMeta();
    }
    fetchAll();
  }, []);

  useEffect(() => {
    const previous = prevMediaMetaRef.current;
    const operationsChanged = previous.mediaOperationKey !== mediaOperationKey;
    const groupByChanged =
      previous.supportsOperationGroupBy !== supportsOperationGroupBy;
    prevMediaMetaRef.current = {
      showMedia,
      mediaOperationKey,
      supportsOperationGroupBy
    };

    // Metadata can arrive after the mount request. Refresh only the affected
    // token/media domains, using the current filters, not the mount snapshot.
    if (operationsChanged) {
      fetchTokenDomainFor(queryParams);
    }
    if (
      showMedia &&
      (!previous.showMedia || operationsChanged || groupByChanged)
    ) {
      fetchMediaSeriesFor(queryParams);
    }
  }, [
    mediaOperationKey,
    showMedia,
    supportsOperationGroupBy,
    queryParams,
    fetchTokenDomainFor,
    fetchMediaSeriesFor
  ]);

  return (
    <div>
      <ResourceFilterBar
        value={[dayjs(start), dayjs(end)]}
        onChange={handleDateRangeChange}
        canManageUsers={canManageUsers}
        userOptions={userOptions}
        selectedUsers={selectedUsers}
        onUsersChange={handleUserFilterChange}
        organizationOptions={organizations}
        userGroupOptions={userGroups}
        selectedOrganizations={selectedOrganizations}
        selectedUserGroups={selectedUserGroups}
        onOrganizationsChange={handleOrganizationsChange}
        onUserGroupsChange={handleUserGroupsChange}
        onRefresh={onRefresh}
      />
      <div style={{ height: 16 }} />

      <Row gutter={[0, 16]}>
        <Col span={24}>
          <DomainSection
            title={t('usage.tabs.tokens')}
            total={summary?.total_tokens}
            pieReady={
              summary?.input_tokens != null && summary?.output_tokens != null
            }
            barReady={Array.isArray(tokenSeriesData?.items)}
            accent={coolColors[0]}
            donutData={tokenDonut}
            donutTotalLabel={t('usage.metric.tokens')}
            trendTitle={t('usage.summary.tokensOverTime')}
            trendXAxis={tokenTrend.xAxis}
            trendData={tokenTrend.data}
            pieLoading={summaryLoading}
            barLoading={tokenSeriesLoading}
            trendColor={coolColors[0]}
            trendGran={granularity}
            headline={
              <>
                <Stat
                  value={fmt(summary?.total_tokens)}
                  label={t('usage.summary.total')}
                />
                <Stat
                  value={fmt(summary?.input_tokens)}
                  label={t('usage.metric.input')}
                />
                <Stat
                  value={fmt(summary?.output_tokens)}
                  label={t('usage.metric.output')}
                />
                <Stat
                  value={fmt(summary?.token_active_users)}
                  label={t('usage.metric.activeUsers')}
                />
              </>
            }
          />
        </Col>

        {showMedia && (
          <Col span={24}>
            <DomainSection
              title={t('usage.tabs.media')}
              accent={mediaPalette.image_generation}
              total={mediaSum?.api_requests}
              pieReady={Array.isArray(mediaSeriesData?.items)}
              barReady={Array.isArray(mediaSeriesData?.items)}
              donutData={mediaDonut}
              donutColors={mediaDonutColors}
              donutTotalLabel={t('usage.summary.requests')}
              trendTitle={t('usage.summary.mediaRequestsOverTime')}
              trendXAxis={mediaTrendXAxis}
              trendSeries={mediaTrendSeries}
              pieLoading={mediaSeriesLoading}
              barLoading={mediaSeriesLoading}
              trendColor={mediaPalette.image_generation}
              trendGran={granularity}
              headline={
                <>
                  <Stat
                    value={fmt(mediaSum?.api_requests)}
                    label={t('usage.summary.requests')}
                  />
                  <Stat
                    value={fmt(mediaSum?.image_count)}
                    label={t('usage.summary.images')}
                  />
                  <Stat
                    value={fmt(mediaSum?.video_count)}
                    label={t('usage.summary.videos')}
                  />
                  <Stat
                    value={fmt(mediaSum?.audio_characters)}
                    label={t('usage.summary.ttsChars')}
                  />
                  <Stat
                    value={formatAudioSeconds(mediaSum?.audio_seconds)}
                    label={t('usage.summary.stt')}
                  />
                </>
              }
            />
          </Col>
        )}

        <Col span={24}>
          <DomainSection
            title={t('usage.summary.compute')}
            total={summary?.unit_hours}
            pieReady={Array.isArray(summary?.distribution)}
            barReady={Array.isArray(computeByDate?.items)}
            accent={coolColors[1]}
            donutData={computeDonut}
            donutTotalLabel={t('usage.metric.usage')}
            donutTotalUnit="h"
            trendTitle={t('usage.summary.usageOverTime')}
            trendXAxis={computeTrend.xAxis}
            trendData={computeTrend.data}
            trendColor={coolColors[1]}
            trendGran={granularity}
            pieLoading={summaryLoading}
            barLoading={computeLoading}
            headline={
              // No GPU Hours here: it is Usage restricted to GPU rows, and the
              // donut beside this line already splits Usage by instance type —
              // the GPU share is on screen, one slice over. The GPU Instances
              // tab keeps the figure because that screen has no such split.
              <>
                <Stat
                  value={fmt(summary?.unit_hours, ' h')}
                  label={t('usage.metric.usage')}
                />
                <Stat
                  value={fmt(summary?.instance_hours, ' h')}
                  label={t('usage.metric.runningTime')}
                />
                <Stat
                  value={fmt(computeSum?.active_instances)}
                  label={t('usage.metric.activeInstances')}
                />
              </>
            }
          />
        </Col>

        <Col span={24}>
          <DomainSection
            title={t('usage.tabs.storage')}
            total={summary?.storage_gb_days}
            pieReady={Array.isArray(storageByType?.items)}
            barReady={Array.isArray(storageByDate?.items)}
            accent={coolColors[2]}
            donutData={storageDonut}
            donutTotalLabel={t('usage.metric.gbDays')}
            trendTitle={t('usage.summary.gbDaysOverTime')}
            trendXAxis={storageTrend.xAxis}
            trendData={storageTrend.data}
            trendColor={coolColors[2]}
            trendGran={granularity}
            pieLoading={storageByTypeLoading}
            barLoading={storageByDateLoading}
            headline={
              <>
                <Stat
                  value={fmt(
                    summary?.storage_gb_days,
                    ` ${t('usage.metric.gbDays')}`
                  )}
                  label={t('usage.metric.usage')}
                />
                <Stat
                  value={fmt(storageSum?.active_volumes)}
                  label={t('usage.metric.activeStorage')}
                />
                <Stat
                  value={
                    Array.isArray(storageByType?.items)
                      ? storageDonut.length
                      : '—'
                  }
                  label={t('usage.metric.storageTypes')}
                />
              </>
            }
          />
        </Col>
      </Row>
    </div>
  );
};

export default SummaryTab;
