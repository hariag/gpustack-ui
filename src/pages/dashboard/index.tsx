import PluginExtraFields from '@/components/plugin-extra-fields';
import ToolbarConfigProvider from '@/components/toolbar-config-provider';
import { getTokenFlashPlugin } from '@/plugins';
import { ReloadOutlined } from '@ant-design/icons';
import { BaseSelect, HeaderLeft, HeaderRight } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import {
  Alert,
  Button,
  Col,
  Empty,
  Flex,
  Grid,
  Row,
  Segmented,
  Spin
} from 'antd';
import { lazy, Suspense, useState } from 'react';
import PageBox from '../_components/page-box';
import OverviewCard from './components/overview-card';
import OverviewDeployments from './components/overview-deployments';
import OverviewModels from './components/overview-models';
import OverviewRankings from './components/overview-rankings';
import OverviewResources from './components/overview-resources';
import OverviewStats from './components/overview-stats';
import OverviewTrends from './components/overview-trends';
import css from './components/overview.module.less';
import type { DashboardPageProps, DashboardPeriod } from './config/types';
import useDashboardOverview from './services/use-dashboard-overview';
import { formatDashboardDate, periodMessage } from './utils/overview';

const Compute = lazy(() => import('./components/overview-compute'));

function EmptyPanel({
  title,
  description,
  children
}: {
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <OverviewCard style={{ minHeight: 258 }}>
      <Flex vertical style={{ height: '100%' }} gap="small">
        <h2 className={css.title}>{title}</h2>
        <Flex justify="center" align="center" style={{ flex: 1 }}>
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={description}>
            {children}
          </Empty>
        </Flex>
      </Flex>
    </OverviewCard>
  );
}

function DashboardPage({ requestOverview }: DashboardPageProps) {
  const intl = useIntl();
  const [compute, setCompute] = useState(false);
  const chinese = intl.locale?.startsWith('zh');
  const showCompute = compute && !requestOverview;
  const customRankings =
    !!getTokenFlashPlugin()?.components?.DashboardRankingLayout;
  const screens = Grid.useBreakpoint();
  const t = (key: string) =>
    intl.formatMessage({ id: `dashboard.overview.${key}` });
  const { data, filters, loading, error, load, options } =
    useDashboardOverview(requestOverview);
  return (
    <PageBox style={{ height: '100%' }}>
      <HeaderLeft>
        <Flex align="center" gap={16} wrap>
          <h1 className={css.heading}>
            {chinese
              ? '平台概览'
              : intl.formatMessage({ id: 'menu.dashboard' })}
          </h1>
          {!requestOverview && (
            <Segmented
              size="middle"
              value={showCompute ? 'compute' : 'usage'}
              onChange={(v) => setCompute(v === 'compute')}
              options={[
                { value: 'usage', label: chinese ? '运营概览' : 'Overview' },
                { value: 'compute', label: chinese ? '算力监控' : 'Compute' }
              ]}
            />
          )}
        </Flex>
      </HeaderLeft>
      <HeaderRight>
        <ToolbarConfigProvider>
          <Flex
            justify="space-between"
            align="center"
            gap="middle"
            wrap
            className={css.filterToolbar}
          >
            <Flex gap="small" wrap align="center">
              {screens.xxl && data?.generated_at && !showCompute && (
                <span className={css.updated}>
                  {t('updated')}{' '}
                  {formatDashboardDate(data.generated_at, data.timezone, {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: false
                  })}
                </span>
              )}
              <PluginExtraFields
                name="DashboardFilters"
                context={{ options, filters, onChange: load }}
              />
              <BaseSelect
                aria-label={t('cluster')}
                placeholder={t('allClusters')}
                allowClear
                showSearch
                optionFilterProp="label"
                style={{ width: 166 }}
                value={filters.cluster_id}
                options={options.clusters.map((c) => ({
                  value: c.id,
                  label: c.name
                }))}
                onChange={(cluster_id) => {
                  void load({ ...filters, cluster_id });
                }}
              />
            </Flex>
            <Flex
              gap="small"
              align="center"
              wrap
              className={css.periodControls}
            >
              {!showCompute && (
                <Segmented
                  block={!screens.sm}
                  className={css.periodFilter}
                  value={filters.period}
                  options={(
                    (data?.legacy
                      ? ['7d', '30d']
                      : ['24h', '7d', '30d']) as DashboardPeriod[]
                  ).map((period) => ({
                    value: period,
                    label: intl.formatMessage({ id: periodMessage(period) }),
                    title: intl.formatMessage({ id: periodMessage(period) })
                  }))}
                  onChange={(period) => {
                    void load({
                      ...filters,
                      period: period as DashboardPeriod
                    });
                  }}
                />
              )}
              <Button
                aria-label={t('refresh')}
                icon={<ReloadOutlined />}
                loading={loading}
                onClick={() => void load(filters)}
              />
            </Flex>
          </Flex>
        </ToolbarConfigProvider>
      </HeaderRight>
      <Spin spinning={loading} size="middle" wrapperClassName={css.loading}>
        <Flex vertical gap={20} className={css.page} aria-busy={loading}>
          {data?.resources ? (
            <OverviewResources
              resources={data.resources}
              onInspect={
                !requestOverview && !showCompute
                  ? () => setCompute(true)
                  : undefined
              }
            />
          ) : null}
          {error ? (
            <Alert
              type="error"
              showIcon
              title={t('loadError')}
              action={
                <Button size="small" onClick={() => void load(filters)}>
                  {t('retry')}
                </Button>
              }
            />
          ) : null}
          {showCompute && data ? (
            <Suspense fallback={<Spin />}>
              <Compute
                key={
                  data.generated_at +
                  ':' +
                  data.period +
                  ':' +
                  String(filters.cluster_id)
                }
                clusterId={filters.cluster_id}
              />
            </Suspense>
          ) : data ? (
            <>
              {data.unassigned_cluster_requests > 0 ? (
                <Alert type="info" showIcon title={t('clusterCoverage')} />
              ) : null}
              <OverviewStats data={data} />
              <Row gutter={[20, 20]}>
                <Col xs={24} xl={14}>
                  {data.legacy && !data.legacy.hasUsage ? (
                    <EmptyPanel
                      title={chinese ? '用量趋势' : 'Usage trends'}
                      description={
                        chinese
                          ? '所选时段暂无用量记录'
                          : 'No usage records for this period'
                      }
                    >
                      {filters.period !== '30d' && (
                        <Button
                          size="middle"
                          loading={loading}
                          onClick={() =>
                            void load({ ...filters, period: '30d' })
                          }
                        >
                          {intl.formatMessage({ id: periodMessage('30d') })}
                        </Button>
                      )}
                    </EmptyPanel>
                  ) : (
                    <OverviewTrends data={data} />
                  )}
                </Col>
                <Col xs={24} xl={10}>
                  {data.legacy && !data.legacy.details ? (
                    <EmptyPanel
                      title={chinese ? '模型用量分布' : 'Usage by model'}
                      description={
                        chinese
                          ? '当前范围未提供分模型用量'
                          : 'Per-model usage is unavailable in this scope'
                      }
                    />
                  ) : (
                    <OverviewModels data={data} />
                  )}
                </Col>
                <Col xs={24} xl={customRankings ? 24 : 14}>
                  <OverviewDeployments
                    models={data.active_models}
                    period={data.period}
                  />
                </Col>
                <Col xs={24} xl={customRankings ? 24 : 10}>
                  {data.legacy && !data.legacy.hasUsers ? (
                    <EmptyPanel
                      title={t('userTop10')}
                      description={
                        chinese
                          ? '当前范围暂无用户用量明细'
                          : 'No user usage details in this scope'
                      }
                    />
                  ) : (
                    <OverviewRankings data={data} />
                  )}
                </Col>
              </Row>
            </>
          ) : null}
        </Flex>
      </Spin>
    </PageBox>
  );
}

export default function Dashboard() {
  const Page = getTokenFlashPlugin()?.components?.DashboardPage;
  return Page ? <Page DashboardPage={DashboardPage} /> : <DashboardPage />;
}
