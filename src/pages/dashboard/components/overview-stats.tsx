import { IconFont } from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import { Col, Flex, Row, Tooltip, Typography } from 'antd';
import type { DashboardOverview } from '../config/types';
import { cachedShare, compactCount, percentageChange } from '../utils/overview';
import OverviewCard from './overview-card';
import OverviewLabel from './overview-label';
import css from './overview.module.less';

function displayCount(value: number) {
  return value >= 1e9 ? compactCount(value) : value.toLocaleString('en-US');
}

function Sparkline({ points }: { points: (number | null)[] }) {
  const valid = points.filter(
    (n): n is number => n != null && Number.isFinite(n)
  );
  if (valid.length < 2) return null;
  const min = Math.min(...valid),
    max = Math.max(...valid);
  const path = points
    .map((n, i) => {
      if (n == null || !Number.isFinite(n)) return '';
      const x = (i * 112) / (points.length - 1);
      const y = max === min ? 20 : 37 - (34 * (n - min)) / (max - min);
      return `${i && points[i - 1] != null ? 'L' : 'M'}${x} ${y}`;
    })
    .join(' ');
  return (
    <svg viewBox="0 0 112 40" aria-hidden="true" className={css.sparkline}>
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="2.2"
        fill="none"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function OverviewStats({ data }: { data: DashboardOverview }) {
  const intl = useIntl();
  const t = (key: string) =>
    intl.formatMessage({ id: `dashboard.overview.${key}` });

  const hourly = data.period === '24h';
  const ratio = cachedShare(
    data.current.input_tokens,
    data.current.input_cached_tokens
  );
  const previousRatio = cachedShare(
    data.previous.input_tokens,
    data.previous.input_cached_tokens
  );
  const latestActive = data.buckets.at(-1)?.active_users ?? 0;
  const avgActive = data.buckets.length
    ? Math.round(
        data.buckets.reduce((sum, bucket) => sum + bucket.active_users, 0) /
          data.buckets.length
      )
    : 0;
  const definitions = [
    {
      key: 'total_tokens' as const,
      title: t('tokens'),
      icon: 'icon-layers',
      help: t('tokensHelp'),
      value: displayCount(data.current.total_tokens)
    },
    {
      key: 'api_requests' as const,
      title: t('requests'),
      icon: 'icon-usage-outlined',
      help: t('requestsHelp'),
      value: displayCount(data.current.api_requests)
    },
    {
      key: 'active_users' as const,
      title: t('activeUsers'),
      icon: 'icon-users',
      help: t('activeHelp'),
      value: String(data.current.active_users)
    },
    {
      key: 'cache' as const,
      title: t('cacheShare'),
      icon: 'icon-database-outlined',
      help: t('cacheHelp'),
      value: ratio === null ? '—' : `${ratio.toFixed(1)}%`
    }
  ];
  const legacy = data.legacy;
  const zh = intl.locale?.startsWith('zh');
  const percent = (n?: number) =>
    typeof n === 'number' && Number.isFinite(n) ? n.toFixed(1) + '%' : '—';
  const comparison = t(`comparedWith.${data.period}`);
  const comparisonHelp = t('comparisonHelp');
  const cacheComparisonHelp = t('cacheComparisonHelp');
  return (
    <Row gutter={[20, 20]}>
      {definitions.map((item) => {
        const isTotal =
          item.key === 'total_tokens' || item.key === 'api_requests';
        const loadMetric =
          legacy &&
          (item.key === 'cache' && !legacy.hasCache
            ? 'gpu'
            : item.key === 'active_users' && !legacy.hasUsers
              ? 'cpu'
              : undefined);
        const change =
          item.key === 'cache'
            ? ratio === null || previousRatio === null
              ? null
              : ratio - previousRatio
            : percentageChange(
                data.current[
                  item.key as 'total_tokens' | 'api_requests' | 'active_users'
                ],
                data.previous[
                  item.key as 'total_tokens' | 'api_requests' | 'active_users'
                ]
              );
        const direction =
          typeof change === 'number'
            ? Number(change.toFixed(1)) === 0
              ? 'unchanged'
              : change > 0
                ? 'up'
                : 'down'
            : undefined;
        const changeText =
          change === null
            ? '—'
            : change === 'new'
              ? t('new')
              : direction === 'unchanged'
                ? t('unchanged')
                : `${direction === 'up' ? '↑ ' : '↓ '}${Math.abs(change).toFixed(1)}${item.key === 'cache' ? ` ${t('percentagePoints')}` : '%'}`;
        return (
          <Col
            key={item.key}
            xs={24}
            sm={12}
            xl={item.key === 'total_tokens' ? 9 : 5}
            className={css.kpi}
            data-kind={item.key}
          >
            <OverviewCard
              style={{
                position: 'relative',
                overflow: 'hidden',
                minHeight: 178,
                ...(item.key === 'total_tokens'
                  ? {
                      background:
                        'linear-gradient(120deg,#404ae2 2%,#2b5fe6 61%,#5fd1ed)',
                      borderColor: 'transparent'
                    }
                  : {})
              }}
            >
              <Flex
                vertical
                justify="center"
                style={{ height: '100%' }}
                className={css.kpiInner}
              >
                <Flex vertical gap={8} style={{ position: 'relative' }}>
                  <Typography.Text type="secondary" className={css.kpiLabel}>
                    <Flex component="span" align="center" gap={8}>
                      <IconFont
                        type={
                          loadMetric
                            ? loadMetric === 'gpu'
                              ? 'icon-gpu1'
                              : 'icon-cpu'
                            : item.icon
                        }
                        aria-hidden
                      />
                      {loadMetric ? (
                        loadMetric.toUpperCase() +
                        (zh ? ' 利用率' : ' utilization')
                      ) : (
                        <OverviewLabel help={item.help}>
                          {item.title}
                        </OverviewLabel>
                      )}
                    </Flex>
                  </Typography.Text>
                  <Flex align="center" gap={8} wrap>
                    <strong className={css.value}>
                      {loadMetric
                        ? percent(legacy?.load?.[loadMetric])
                        : legacy && !legacy.hasUsage
                          ? '—'
                          : item.value}
                    </strong>
                    {!legacy && (
                      <Tooltip
                        title={
                          <>
                            {changeText} {comparison}
                            <br />
                            {item.key === 'cache'
                              ? cacheComparisonHelp
                              : comparisonHelp}
                          </>
                        }
                        trigger={['hover', 'focus']}
                      >
                        <span
                          className={css.comparisonValue}
                          data-direction={direction}
                          tabIndex={0}
                        >
                          {changeText}
                        </span>
                      </Tooltip>
                    )}
                  </Flex>
                  {!loadMetric &&
                    (!legacy || legacy.hasUsage) &&
                    item.key !== 'total_tokens' && (
                      <Sparkline
                        points={data.buckets.map((b) =>
                          item.key === 'cache'
                            ? cachedShare(b.input_tokens, b.input_cached_tokens)
                            : b[item.key]
                        )}
                      />
                    )}
                </Flex>

                <div className={css.kpiFooter}>
                  {loadMetric ? (
                    <Flex vertical gap={4}>
                      <span className={css.secondary}>
                        {zh ? '当前系统负载' : 'Current system load'}
                      </span>
                      <span className={css.secondary}>
                        {loadMetric === 'gpu' ? 'VRAM' : 'RAM'}　
                        {percent(
                          loadMetric === 'gpu'
                            ? legacy?.load?.vram
                            : legacy?.load?.ram
                        )}
                      </span>
                    </Flex>
                  ) : legacy && !legacy.hasUsage ? (
                    <span className={css.secondary}>
                      {zh
                        ? '所选时段暂无用量记录'
                        : 'No usage records in this period'}
                    </span>
                  ) : isTotal ? (
                    <Flex vertical gap={4} style={{ width: '100%' }}>
                      <Flex
                        justify="space-between"
                        gap="small"
                        className={css.kpiFooterRow}
                      >
                        <span className={css.secondary}>
                          <OverviewLabel help={t('todayHelp')}>
                            {t('today')}
                          </OverviewLabel>
                        </span>
                        <span
                          className={css.kpiFooterValue}
                          data-testid={`today-${item.key}`}
                        >
                          {data.today[
                            item.key as 'total_tokens' | 'api_requests'
                          ].toLocaleString('en-US')}
                        </span>
                      </Flex>
                      <Flex
                        justify="space-between"
                        gap="small"
                        className={css.kpiFooterRow}
                      >
                        <span className={css.secondary}>
                          {legacy ? (
                            zh ? (
                              '本期日均'
                            ) : (
                              'Daily average'
                            )
                          ) : (
                            <OverviewLabel help={t('lifetimeHelp')}>
                              {t('lifetime')}
                            </OverviewLabel>
                          )}
                        </span>
                        <span className={css.kpiFooterValue}>
                          {legacy
                            ? compactCount(
                                Math.round(
                                  data.current[
                                    item.key as 'total_tokens' | 'api_requests'
                                  ] / data.buckets.length
                                )
                              )
                            : compactCount(
                                data.lifetime[
                                  item.key as 'total_tokens' | 'api_requests'
                                ]
                              )}
                        </span>
                      </Flex>
                    </Flex>
                  ) : item.key === 'active_users' ? (
                    <Flex vertical gap={4} style={{ width: '100%' }}>
                      <Flex
                        justify="space-between"
                        gap="small"
                        className={css.kpiFooterRow}
                      >
                        <span className={css.secondary}>
                          <OverviewLabel help={t('bucketActivityHelp')}>
                            {t(hourly ? 'latestHour' : 'todayActive')}
                          </OverviewLabel>
                        </span>
                        <span className={css.kpiFooterValue}>
                          {latestActive.toLocaleString('en-US')}
                        </span>
                      </Flex>
                      <Flex
                        justify="space-between"
                        gap="small"
                        className={css.kpiFooterRow}
                      >
                        <span className={css.secondary}>
                          <OverviewLabel help={t('averageActivityHelp')}>
                            {t(hourly ? 'hourlyAverage' : 'dailyAverage')}
                          </OverviewLabel>
                        </span>
                        <span className={css.kpiFooterValue}>
                          {avgActive.toLocaleString('en-US')}
                        </span>
                      </Flex>
                    </Flex>
                  ) : (
                    <Flex vertical gap={4} style={{ width: '100%' }}>
                      <Flex
                        justify="space-between"
                        gap="small"
                        className={css.kpiFooterRow}
                      >
                        <span className={css.secondary}>
                          <OverviewLabel help={t('cachedHelp')}>
                            {t('cachedInput')}
                          </OverviewLabel>
                        </span>
                        <span className={css.kpiFooterValue}>
                          {compactCount(data.current.input_cached_tokens)}
                        </span>
                      </Flex>
                      <Flex
                        justify="space-between"
                        gap="small"
                        className={css.kpiFooterRow}
                      >
                        <span className={css.secondary}>{t('input')}</span>
                        <span className={css.kpiFooterValue}>
                          {compactCount(data.current.input_tokens)}
                        </span>
                      </Flex>
                    </Flex>
                  )}
                </div>
              </Flex>
            </OverviewCard>
          </Col>
        );
      })}
    </Row>
  );
}
