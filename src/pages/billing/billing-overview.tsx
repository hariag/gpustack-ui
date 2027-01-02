import ToolbarConfigProvider from '@/components/toolbar-config-provider';
import OverviewCard from '@/pages/dashboard/components/overview-card';
import {
  exportBillingReport,
  queryBillingReport,
  queryBillingSummary,
  type BillingReport,
  type BillingReportRow,
  type BillingSummary
} from '@/services/enterprise/apis';
import {
  ArrowRightOutlined,
  BarChartOutlined,
  CalendarOutlined,
  DownOutlined,
  DownloadOutlined,
  FileSearchOutlined,
  FileTextOutlined,
  GlobalOutlined,
  PieChartOutlined,
  ReloadOutlined,
  WalletOutlined
} from '@ant-design/icons';
import { HeaderRight, Table as SealTable } from '@tokenflash/core-ui';
import {
  Chart,
  useChartConfig,
  type ECOption
} from '@tokenflash/core-ui/charts';
import { useIntl } from '@umijs/max';
import {
  App,
  Button,
  Col,
  DatePicker,
  Dropdown,
  Flex,
  Grid,
  Row,
  Segmented,
  Select,
  Spin,
  Tooltip
} from 'antd';
import type { Dayjs } from 'dayjs';
import { useEffect, useState, type ReactNode } from 'react';
import { billingLabel, reportLabel } from './billing-labels';
import { buildMeterChartData } from './billing-utils';
import css from './billing.module.less';
import { currencies, localizedTotals, numericAmount, unitOf } from './currency';
import { fxCopy } from './fx-copy';
import { Money, useExchange } from './money';
import { beijing } from './tariffs';

type Period = [Dayjs, Dayjs];
type Props = {
  ratesTrigger?: ReactNode;
  active: boolean;
  dimensions: string[];
  period: Period;
  onPeriod: (period: Period) => void;
  open: (tab: string) => void;
};

const palette = [
  '#246ef2',
  '#08ad9f',
  '#8261e9',
  '#2199d1',
  '#4763be',
  '#007c83',
  '#9955c7',
  '#2d85ba',
  '#636bc4'
];

export function BillingEmpty({
  title,
  hint,
  action,
  icon
}: {
  title: string;
  hint?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <Flex
      vertical
      align="center"
      justify="center"
      gap={8}
      className={css.empty}
    >
      <span className={css.emptyArt} aria-hidden>
        {icon || <FileSearchOutlined />}
      </span>
      <span className={css.emptyTitle}>{title}</span>
      {hint && <span className={css.hint}>{hint}</span>}
      {action}
    </Flex>
  );
}

function MeterDistribution({
  summary,
  openRates,
  busy,
  retry
}: {
  summary: BillingSummary | null;
  busy: boolean;
  openRates: () => void;
  retry: () => void;
}) {
  const intl = useIntl();
  const t = billingLabel(intl.locale);
  const [view, setView] = useState('pie');
  const shared = useChartConfig();
  const { meters, meterCurrency, incompleteMeters } = localizedTotals(
    summary,
    intl.locale
  );
  const chart = buildMeterChartData(meters);
  const rows = chart.xAxisData.map((key, i) => ({
    name: t(key),
    value: chart.barValues[i],
    amount: numericAmount(meters?.[key], meterCurrency, intl.locale)
  }));
  const canSwitch = chart.pieData.length > 0 && !rows.some((r) => r.value < 0);
  const pie = view === 'pie' && canSwitch;
  const chartOptions: ECOption = {
    color: palette,
    aria: { enabled: true },
    tooltip: {
      ...shared.tooltip,
      trigger: 'item',
      confine: true,
      renderMode: 'richText',
      formatter: (p) => {
        const i = Array.isArray(p) ? p[0].dataIndex : p.dataIndex;
        const row = rows[i];
        return row
          ? [row.name, unitOf(meterCurrency, intl.locale), row.amount].join(
              '  '
            )
          : '';
      }
    },
    ...(pie
      ? {}
      : {
          grid: { top: 12, left: 6, right: 18, bottom: 4, containLabel: true },
          xAxis: { type: 'value' as const, show: false },
          yAxis: {
            type: 'category' as const,
            inverse: true,
            axisLine: { show: false },
            axisTick: { show: false },
            data: rows.map((row) => row.name),
            axisLabel: {
              ...shared.xAxis.axisLabel,
              interval: 0
            }
          }
        }),
    series: pie
      ? [
          {
            type: 'pie',
            radius: ['61%', '83%'],
            label: { show: false },
            labelLine: { show: false },
            data: rows,
            emphasis: { scaleSize: 3 }
          }
        ]
      : [
          {
            type: 'bar',
            barMaxWidth: 22,
            itemStyle: { borderRadius: 4 },
            data: rows.map((row, i) => ({
              ...row,
              itemStyle: { color: palette[i % palette.length] }
            }))
          }
        ]
  };
  return (
    <OverviewCard>
      <Flex className={css.content} vertical gap={16}>
        <Flex align="center" justify="space-between" wrap gap={8}>
          <h2 className={css.title}>
            {t('distribute')}
            {summary && (
              <span className={css.unit}>
                {unitOf(meterCurrency, intl.locale)}
              </span>
            )}
          </h2>
          {canSwitch && (
            <Segmented
              size="small"
              value={view}
              onChange={setView}
              options={[
                {
                  value: 'pie',
                  label: (
                    <Tooltip title={t('distribution')}>
                      <PieChartOutlined aria-label={t('distribution')} />
                    </Tooltip>
                  )
                },
                {
                  value: 'bar',
                  label: (
                    <Tooltip title={t('compare')}>
                      <BarChartOutlined aria-label={t('compare')} />
                    </Tooltip>
                  )
                }
              ]}
            />
          )}
        </Flex>
        <Flex vertical justify="center" className={css.visual} gap={12}>
          {busy ? (
            <Spin />
          ) : !summary ? (
            <BillingEmpty
              title={t('loadError')}
              action={<Button onClick={retry}>{t('retry')}</Button>}
            />
          ) : incompleteMeters ? (
            <BillingEmpty title={fxCopy(intl.locale)('incompleteMeters')} />
          ) : rows.length ? (
            <>
              <div aria-label={t('distribute')} role="img">
                <Chart
                  key={pie ? 'pie' : 'bar'}
                  options={chartOptions}
                  width="100%"
                  height={pie ? 216 : Math.max(180, rows.length * 30)}
                />
              </div>
              <div className={css.legend}>
                {rows.map((row, i) => (
                  <Flex key={chart.xAxisData[i]} gap={8} align="center">
                    <span
                      className={css.dot}
                      style={{ background: palette[i % palette.length] }}
                    />
                    <span>{row.name}</span>
                    <span className={css.legendValue}>{row.amount}</span>
                  </Flex>
                ))}
              </div>
            </>
          ) : (
            <BillingEmpty
              icon={<PieChartOutlined />}
              title={t('noCharges')}
              hint={t('noChargesHint')}
              action={
                <Button onClick={openRates}>
                  {t('rateLink')}
                  <ArrowRightOutlined />
                </Button>
              }
            />
          )}
        </Flex>
      </Flex>
    </OverviewCard>
  );
}

export default function BillingOverview({
  active,
  ratesTrigger,
  dimensions,
  period,
  onPeriod,
  open
}: Props) {
  const intl = useIntl();
  const t = billingLabel(intl.locale);
  const { message } = App.useApp();
  const screens = Grid.useBreakpoint();
  const [currency, setCurrency] = useState<string>();
  const [dimension, setDimension] = useState('meter_type');
  const [refresh, setRefresh] = useState(0);
  const [summary, setSummary] = useState<BillingSummary | null>(null);
  const [report, setReport] = useState<BillingReport | null>(null);
  const [summaryLoading, setSummaryLoading] = useState(true);
  const [reportLoading, setReportLoading] = useState(true);
  const [page, setPage] = useState(1);
  const start_date = period[0].format('YYYY-MM-DD');
  const end_date = period[1].format('YYYY-MM-DD');
  const reload = () => setRefresh((v) => v + 1);

  // Ignore older in-flight responses on filter changes and tab switches.
  useEffect(() => {
    if (!active) return;
    let current = true;
    setSummaryLoading(true);
    setSummary(null);
    queryBillingSummary({ start_date, end_date, currency })
      .then((result) => {
        if (current) setSummary(result);
      })
      .catch(() => {
        if (current) setSummary(null);
      })
      .finally(() => {
        if (current) setSummaryLoading(false);
      });
    return () => {
      current = false;
    };
  }, [active, start_date, end_date, currency, refresh]);

  useEffect(() => {
    if (!active) return;
    let current = true;
    setReportLoading(true);
    setReport(null);
    setPage(1);
    queryBillingReport({ dimension, start_date, end_date, currency })
      .then((result) => {
        if (current) setReport(result);
      })
      .catch(() => {
        if (current) setReport(null);
      })
      .finally(() => {
        if (current) setReportLoading(false);
      });
    return () => {
      current = false;
    };
  }, [active, dimension, start_date, end_date, currency, refresh]);

  const exportReport = async (format: 'csv' | 'xlsx') => {
    try {
      await exportBillingReport({
        dimension,
        start_date,
        end_date,
        currency,
        format
      });
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    }
  };

  const totals = localizedTotals(summary, intl.locale);
  const f = fxCopy(intl.locale);
  const { refresh: refreshRate } = useExchange();
  const codes = Array.from(
    new Set([...currencies, ...totals.amounts.map(([key]) => key)])
  );
  const periodLabel =
    start_date === end_date ? start_date : start_date + ' – ' + end_date;
  const last30: Period = [beijing().subtract(29, 'day'), beijing()];
  const recent =
    period[0].isSame(last30[0], 'day') && period[1].isSame(last30[1], 'day');
  const lastMonth = beijing().subtract(1, 'month');
  const filters = (
    <ToolbarConfigProvider>
      <Flex wrap gap={8} align="center">
        {ratesTrigger}
        <DatePicker.RangePicker
          value={period}
          allowClear={false}
          className={css.dates}
          placeholder={[t('start'), t('end')]}
          presets={[
            {
              label: t('currentMonth'),
              value: [beijing().startOf('month'), beijing()]
            },
            {
              label: t('lastMonth'),
              value: [lastMonth.startOf('month'), lastMonth.endOf('month')]
            },
            { label: t('last30'), value: last30 }
          ]}
          onChange={(v) => {
            if (v?.[0] && v[1]) onPeriod([v[0], v[1]]);
          }}
        />
        <Select
          aria-label={intl.formatMessage({ id: 'enterprise.billing.currency' })}
          value={currency || ''}
          onChange={(v) => setCurrency(v || undefined)}
          className={css.currencyFilter}
          options={[
            { label: t('allCurrencies'), value: '' },
            ...codes.map((code) => ({ label: code, value: code }))
          ]}
        />
        <Button
          title={t('refresh')}
          aria-label={t('refresh')}
          icon={<ReloadOutlined />}
          loading={summaryLoading || reportLoading}
          onClick={() => {
            reload();
            refreshRate();
          }}
        />
      </Flex>
    </ToolbarConfigProvider>
  );
  const reportRows = report?.items || [];
  const pageSize = 8;
  return (
    <Flex vertical gap={20}>
      {active && (screens.xxl ? <HeaderRight>{filters}</HeaderRight> : filters)}
      <Row gutter={[20, 20]} align="stretch" aria-busy={summaryLoading}>
        <Col span={24} md={10}>
          <OverviewCard
            style={{
              background:
                'linear-gradient(120deg,#404ae2 2%,#2b5fe6 61%,#5fd1ed)',
              borderColor: 'transparent'
            }}
          >
            <Flex
              vertical
              align="start"
              justify="space-between"
              gap={12}
              className={css.hero}
            >
              <Flex align="center" gap={8} className={css.caption}>
                <WalletOutlined />
                {t('periodAmount')}
                {totals.unit && (
                  <span className={css.heroCurrency}>{totals.unit}</span>
                )}
              </Flex>
              {totals.mixed && totals.missing && !totals.unit ? (
                <span>{f('partial')}</span>
              ) : (
                <div className={css.figure}>{totals.amount}</div>
              )}
              <Flex align="center" gap={8} className={css.period}>
                <CalendarOutlined />
                {periodLabel}
              </Flex>
            </Flex>
          </OverviewCard>
        </Col>
        <Col span={24} md={6}>
          <OverviewCard>
            <Flex
              vertical
              align="start"
              justify="space-between"
              gap={12}
              className={css.stat}
            >
              <Flex align="center" gap={8} className={css.caption}>
                <FileTextOutlined />
                {intl.formatMessage({ id: 'enterprise.billing.lineItems' })}
                {totals.mixed && (
                  <span className={css.unit}>{t('allCurrencies')}</span>
                )}
              </Flex>
              <span className={css.figure}>
                {totals.count?.toLocaleString() ?? '—'}
              </span>
              <Button
                type="link"
                size="small"
                className={css.inlineAction}
                onClick={() => open('breakdown')}
              >
                {t(currency ? 'breakdownAll' : 'breakdownLink')}{' '}
                <ArrowRightOutlined />
              </Button>
            </Flex>
          </OverviewCard>
        </Col>
        <Col span={24} md={8}>
          <OverviewCard>
            <Flex
              vertical
              className={css.stat}
              justify="space-between"
              gap={12}
            >
              <Flex align="center" gap={8} className={css.caption}>
                <GlobalOutlined />
                {t('byCurrency')}
              </Flex>
              <div className={css.currencyList}>
                {totals.amounts.length ? (
                  totals.amounts.map(([code, amount]) => (
                    <Flex
                      className={css.currencyLine}
                      key={code}
                      align="center"
                      justify="space-between"
                      gap={12}
                    >
                      <span className={css.code}>{code}</span>
                      <span>
                        <Money
                          kind="posted"
                          value={amount}
                          currency={code}
                          snapshot={summary?.fx_by_currency?.[code]}
                        />
                      </span>
                    </Flex>
                  ))
                ) : (
                  <span className={css.currencyEmpty}>
                    {summary ? t('noCurrencies') : '—'}
                  </span>
                )}
              </div>
              <span className={css.note}>
                {f(totals.missing ? 'missing' : 'locked')}
              </span>
            </Flex>
          </OverviewCard>
        </Col>
      </Row>
      <Row gutter={[20, 20]} align="stretch">
        <Col span={24} xl={9}>
          <MeterDistribution
            summary={summary}
            busy={summaryLoading}
            openRates={() => open('rates')}
            retry={reload}
          />
        </Col>
        <Col span={24} xl={15}>
          <OverviewCard>
            <Flex vertical gap={16} className={css.content}>
              <Flex justify="space-between" align="center" gap={12} wrap>
                <h2 className={css.title}>{t('report')}</h2>
                <Flex gap={8} align="center" wrap>
                  <Select
                    aria-label={t('groups')}
                    style={{ width: 146 }}
                    value={dimension}
                    onChange={setDimension}
                    options={dimensions.map((d) => ({ value: d, label: t(d) }))}
                  />
                  <Dropdown
                    trigger={['click']}
                    menu={{
                      items: (['csv', 'xlsx'] as const).map((format) => ({
                        key: format,
                        label: format.toUpperCase(),
                        onClick: () => void exportReport(format)
                      }))
                    }}
                  >
                    <Button icon={<DownloadOutlined />}>
                      {t('export')}
                      <DownOutlined />
                    </Button>
                  </Dropdown>
                </Flex>
              </Flex>
              <SealTable
                rowKey="row_key"
                stickyPagination={false}
                scroll={{ x: true }}
                loading={reportLoading}
                emptyMinHeight="clamp(224px, 32vh, 360px)"
                empty={
                  reportLoading ? (
                    <span />
                  ) : !report ? (
                    <BillingEmpty
                      title={t('loadError')}
                      action={<Button onClick={reload}>{t('retry')}</Button>}
                    />
                  ) : (
                    <BillingEmpty
                      title={t('noReport')}
                      hint={t('noReportHint')}
                      action={
                        <Button
                          onClick={() =>
                            onPeriod(
                              recent
                                ? [beijing().startOf('month'), beijing()]
                                : last30
                            )
                          }
                        >
                          <CalendarOutlined />
                          {t(recent ? 'currentMonth' : 'last30')}
                        </Button>
                      }
                    />
                  )
                }
                dataSource={reportRows
                  .slice((page - 1) * pageSize, page * pageSize)
                  .map((row) => ({
                    ...row,
                    row_key: JSON.stringify([row.dimension_key, row.currency])
                  }))}
                pagination={{
                  hideOnSinglePage: true,
                  showSizeChanger: false,
                  current: page,
                  total: reportRows.length,
                  pageSize,
                  onChange: setPage
                }}
                columns={[
                  {
                    title: t(dimension),
                    dataIndex: 'dimension_key',
                    minWidth: 146,
                    render: (v: string) => (
                      <span className={css.dimension}>
                        {reportLabel(dimension, v, intl.locale)}
                      </span>
                    )
                  },
                  {
                    title: f('settlement'),
                    dataIndex: 'currency',
                    width: 122
                  },
                  {
                    title: t('amount'),
                    dataIndex: 'amount',
                    align: 'right',
                    minWidth: 132,
                    render: (v: string | number, row: BillingReportRow) => (
                      <span className={css.amount}>
                        <Money
                          kind="posted"
                          value={v}
                          currency={row.currency}
                          snapshot={row.fx_snapshot}
                        />
                      </span>
                    )
                  },
                  {
                    title: intl.formatMessage({
                      id: 'enterprise.billing.lineItems'
                    }),
                    dataIndex: 'line_item_count',
                    align: 'right',
                    width: 105,
                    render: (v: number) => v.toLocaleString()
                  }
                ]}
              />
            </Flex>
          </OverviewCard>
        </Col>
      </Row>
    </Flex>
  );
}
