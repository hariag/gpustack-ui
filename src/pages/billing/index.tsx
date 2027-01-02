import ToolbarConfigProvider from '@/components/toolbar-config-provider';
import PageBox from '@/pages/_components/page-box';
import FilterBarCss from '@/pages/usage/styles/filter-bar.less';
import {
  createBillingBudget,
  createCostCenter,
  createCostCenterAssignment,
  deleteBillingBudget,
  deleteCostCenter,
  deleteCostCenterAssignment,
  exportBillingBreakdown,
  exportBillingInvoice,
  generateBillingInvoice,
  issueBillingInvoice,
  queryBillingBreakdown,
  queryBillingBudgets,
  queryBillingInvoices,
  queryCostCenterAssignments,
  queryCostCenters,
  recalculateBillingInvoice,
  updateBillingBudget,
  updateCostCenter,
  type BillingBudgetItem,
  type BillingInvoiceItem,
  type BillingLineItem,
  type BillingPlan,
  type CostCenterAssignmentItem,
  type CostCenterItem,
  type PricingRateItem
} from '@/services/enterprise/apis';
import {
  CheckOutlined,
  DownloadOutlined,
  LinkOutlined,
  PlusOutlined,
  ReloadOutlined,
  SyncOutlined
} from '@ant-design/icons';
import {
  CardWrapper,
  GSDrawer,
  HeaderLeft,
  HeaderRight,
  icons,
  Table as SealTable,
  StatusDot,
  ThemeTag
} from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import {
  App,
  Button,
  Col,
  DatePicker,
  Dropdown,
  Flex,
  Form,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Progress,
  Row,
  Segmented,
  Select,
  Space,
  Switch,
  Tabs,
  Tag,
  Typography
} from 'antd';
import type { Dayjs } from 'dayjs';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { billingLabel } from './billing-labels';
import BillingOverview, { BillingEmpty } from './billing-overview';
import css from './billing.module.less';
import { amountLabel, currencyOf } from './currency';
import { ExchangeDrawer, RateTrigger } from './exchange-drawer';
import { fxCopy } from './fx-copy';
import { ExchangeProvider, Money } from './money';

import { PlansTab } from './plans-tab';
import {
  currencyOptions,
  failureText,
  orgName,
  orgOptions,
  useBillableOrgs,
  usePricing
} from './price-fields';
import { RatesTab } from './rates-tab';
import {
  beijing,
  fromOffer,
  METER_TYPES,
  periodNow,
  quantity,
  unit
} from './tariffs';
import { TrialTab, type TrialSelection } from './trial-tab';

export const REPORT_DIMENSIONS = [
  'meter_type',
  'day',
  'model',
  'organization',
  'user',
  'api_key',
  'cost_center'
];

export { METER_TYPES };

const BreakdownTab: React.FC<{ initialPeriod: [Dayjs, Dayjs] }> = ({
  initialPeriod
}) => {
  const intl = useIntl();
  const t = billingLabel(intl.locale);
  const { message } = App.useApp();
  const { l } = usePricing();
  const [items, setItems] = useState<BillingLineItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(20);
  const [loading, setLoading] = useState(false);
  const [dateRange, setDateRange] = useState(initialPeriod);
  const requestId = useRef(0);
  const [meterType, setMeterType] = useState<string | undefined>();

  const loadData = useCallback(async () => {
    const revision = ++requestId.current;
    setLoading(true);
    try {
      const res = await queryBillingBreakdown({
        page,
        perPage,
        start_date: dateRange[0].format('YYYY-MM-DD'),
        end_date: dateRange[1].format('YYYY-MM-DD'),
        ...(meterType ? { meter_type: meterType } : {})
      });
      if (revision !== requestId.current) return;
      setItems(res?.items || []);
      setTotal(res?.pagination?.total || 0);
    } catch (err: any) {
      if (revision !== requestId.current) return;
      setItems([]);
      setTotal(0);
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      if (revision === requestId.current) setLoading(false);
    }
  }, [page, perPage, dateRange, meterType, intl, message]);

  useEffect(() => {
    void loadData();
    return () => {
      requestId.current++;
    };
  }, [loadData]);

  const handleExport = async (format: 'csv' | 'xlsx') => {
    try {
      await exportBillingBreakdown({
        format,
        start_date: dateRange[0].format('YYYY-MM-DD'),
        end_date: dateRange[1].format('YYYY-MM-DD'),
        ...(meterType ? { meter_type: meterType } : {})
      });
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    }
  };

  return (
    <Flex vertical gap={16}>
      <ToolbarConfigProvider>
        <div className={FilterBarCss.wrapper}>
          <div className={FilterBarCss.filters}>
            <DatePicker.RangePicker
              allowClear={false}
              value={dateRange}
              onChange={(val) => {
                if (val?.[0] && val?.[1]) {
                  setDateRange([val[0], val[1]]);
                  setPage(1);
                }
              }}
            />
            <Select
              allowClear
              style={{ width: 180 }}
              placeholder={intl.formatMessage({
                id: 'enterprise.billing.meterType'
              })}
              value={meterType}
              onChange={(v) => {
                setMeterType(v);
                setPage(1);
              }}
              options={[...METER_TYPES, 'monthly_fee'].map((m) => ({
                value: m,
                label: t(m)
              }))}
            />
          </div>
          <div className={FilterBarCss.optionsWrapper}>
            <Dropdown
              trigger={['hover', 'click']}
              menu={{
                items: [
                  {
                    key: 'csv',
                    label: 'CSV',
                    onClick: () => void handleExport('csv')
                  },
                  {
                    key: 'xlsx',
                    label: 'XLSX',
                    onClick: () => void handleExport('xlsx')
                  }
                ]
              }}
            >
              <Button icon={<DownloadOutlined />}>{t('export')}</Button>
            </Dropdown>
          </div>
        </div>
      </ToolbarConfigProvider>
      <SealTable
        rowKey="id"
        loading={loading}
        dataSource={items}
        empty={<BillingEmpty title={t('noReport')} hint={t('detailsHint')} />}
        scroll={{ x: true }}
        pagination={{
          hideOnSinglePage: true,
          size: 'middle',
          current: page,
          pageSize: perPage,
          total,
          showSizeChanger: true,
          onChange: (p, ps) => {
            setPage(ps !== perPage ? 1 : p);
            setPerPage(ps);
          }
        }}
        columns={[
          {
            title: l(
              '时间 · 北京时间',
              'Time · UTC+08',
              '日時（北京時間）',
              '시간 · 베이징 시간'
            ),
            dataIndex: 'billing_date',
            render: (v: string, r: BillingLineItem) =>
              r.measured_at
                ? beijing(r.measured_at).format('YYYY-MM-DD HH:mm')
                : v
          },
          {
            title: l('时段', 'Band', '時間帯', '시간대'),
            dataIndex: 'time_band',
            render: (v: string) => t(v || 'standard')
          },
          {
            title: intl.formatMessage({ id: 'enterprise.billing.meterType' }),
            dataIndex: 'meter_type',
            render: (v: string) => <ThemeTag>{t(v)}</ThemeTag>
          },
          {
            title: t('target'),
            dataIndex: 'target_key',
            render: (v: string) => (v === '*' ? t('wildcard') : v)
          },
          {
            title: t('resource'),
            dataIndex: 'resource_name',
            render: (v: string) => v || '-'
          },
          {
            title: t('api_key'),
            dataIndex: 'api_key_id',
            render: (v: number) => v ?? '-'
          },
          {
            title: t('quantity'),
            dataIndex: 'raw_quantity',
            align: 'right',
            render: (v: string, r: BillingLineItem) =>
              quantity(v) + ' ' + unit(r.meter_type, 1, l)
          },
          {
            title: l(
              '套餐抵扣',
              'Included',
              'プラン適用分',
              '기본 제공량 차감'
            ),
            dataIndex: 'included_quantity',
            align: 'right',
            render: (v: string, r: BillingLineItem) =>
              Number(v) > 0 ? quantity(v) + ' ' + unit(r.meter_type, 1, l) : '—'
          },
          {
            title: l('计价单位', 'Price unit', '課金単位', '과금 단위'),
            dataIndex: 'unit_scale',
            render: (v: string, r: BillingLineItem) => unit(r.meter_type, v, l)
          },
          {
            title: t('price'),
            dataIndex: 'unit_price',
            align: 'right',
            render: (v: string, r: BillingLineItem) => (
              <Money
                kind="posted"
                currency={r.currency}
                value={v}
                snapshot={r.fx_snapshot}
                settledAt={r.settled_at}
                unit
              />
            )
          },
          {
            title: intl.formatMessage({ id: 'enterprise.billing.amount' }),
            dataIndex: 'amount',
            align: 'right',
            render: (v: string, r: BillingLineItem) => (
              <Money
                kind="posted"
                currency={r.currency}
                value={v}
                snapshot={r.fx_snapshot}
                settledAt={r.settled_at}
              />
            )
          }
        ]}
      />
    </Flex>
  );
};

const InvoicesTab: React.FC = () => {
  const intl = useIntl();
  const t = billingLabel(intl.locale);
  const { message } = App.useApp();
  const [items, setItems] = useState<BillingInvoiceItem[]>([]);
  const orgs = useBillableOrgs();
  const { org, write, l } = usePricing();
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [genOpen, setGenOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(20);
  const [form] = Form.useForm();

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await queryBillingInvoices({ page, perPage });
      setItems(res?.items || []);
      setTotal(res?.pagination?.total || 0);
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setLoading(false);
    }
  }, [intl, message, page, perPage]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleGenerate = async () => {
    const values = await form.validateFields().catch(() => null);
    if (!values) return;
    try {
      await generateBillingInvoice({
        ...values,
        billing_period: values.billing_period.format('YYYY-MM')
      });
      message.success(intl.formatMessage({ id: 'common.message.success' }));
      setGenOpen(false);
      await loadData();
    } catch (err: any) {
      message.error(
        err?.response?.data?.message ||
          err?.message ||
          intl.formatMessage({ id: 'common.message.failed' })
      );
    }
  };

  return (
    <Flex vertical gap={16}>
      <Flex justify="end" gap={8}>
        <Button
          title={t('refresh')}
          aria-label={t('refresh')}
          loading={loading}
          icon={<ReloadOutlined />}
          onClick={() => void loadData()}
        />
        {write && (
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              form.resetFields();
              form.setFieldsValue({
                owner_principal_id: org,
                billing_period: beijing().subtract(1, 'month'),
                currency: currencyOf(intl.locale)
              });
              setGenOpen(true);
            }}
          >
            {intl.formatMessage({ id: 'enterprise.billing.generateInvoice' })}
          </Button>
        )}
      </Flex>
      <SealTable
        rowKey="id"
        loading={loading}
        dataSource={items}
        scroll={{ x: true }}
        empty={
          <BillingEmpty
            title={t('invoicesEmpty')}
            hint={
              write
                ? t('invoicesHint')
                : l(
                    '每月结算后在此查看组织账单。',
                    'Invoices appear after month end.',
                    '毎月の精算後、ここで組織の請求書を確認できます。',
                    '매월 정산 후 여기에서 조직 청구서를 확인할 수 있습니다.'
                  )
            }
          />
        }
        pagination={{
          current: page,
          pageSize: perPage,
          total,
          hideOnSinglePage: true,
          showSizeChanger: true,
          onChange: (next, size) => {
            setPage(size !== perPage ? 1 : next);
            setPerPage(size);
          }
        }}
        columns={[
          { title: t('period'), dataIndex: 'billing_period' },
          {
            title: t('principal'),
            dataIndex: 'owner_principal_id',
            render: (id: number) => orgName(orgs, id)
          },
          {
            title: intl.formatMessage({ id: 'common.table.status' }),
            dataIndex: 'status',
            render: (v: string) => (
              <StatusDot
                statusValue={{
                  status: v === 'issued' ? 'success' : 'transitioning',
                  text: t(v)
                }}
              />
            )
          },
          {
            title: intl.formatMessage({ id: 'enterprise.billing.amount' }),
            dataIndex: 'total_amount',
            align: 'right',
            render: (v: string, r: BillingInvoiceItem) => (
              <Money
                kind="posted"
                currency={r.currency}
                value={v}
                snapshot={r.fx_snapshot}
              />
            )
          },
          {
            title: intl.formatMessage({ id: 'enterprise.billing.lineItems' }),
            dataIndex: 'line_item_count'
          },
          {
            title: intl.formatMessage({ id: 'common.table.operation' }),
            dataIndex: 'operation',
            key: 'op',
            render: (_: any, r: BillingInvoiceItem) => (
              <Space size={4}>
                {write && r.status === 'draft' && (
                  <>
                    <Button
                      type="text"
                      size="small"
                      icon={<SyncOutlined />}
                      title={t('recalculate')}
                      aria-label={t('recalculate')}
                      onClick={() =>
                        void recalculateBillingInvoice(r.id)
                          .then(loadData)
                          .catch((e) => message.error(failureText(e, l)))
                      }
                    />
                    <Popconfirm
                      title={intl.formatMessage({
                        id: 'enterprise.billing.issueConfirm'
                      })}
                      onConfirm={() =>
                        void issueBillingInvoice(r.id)
                          .then(loadData)
                          .catch((e) => message.error(failureText(e, l)))
                      }
                    >
                      <Button
                        type="text"
                        size="small"
                        disabled={r.billing_period >= periodNow()}
                        icon={<CheckOutlined />}
                        title={
                          r.billing_period >= periodNow()
                            ? l(
                                '账期结束后可签发',
                                'Available after month end',
                                '請求期間の終了後に発行できます',
                                '청구 기간이 끝난 후 발행할 수 있습니다.'
                              )
                            : t('issue')
                        }
                        aria-label={t('issue')}
                      />
                    </Popconfirm>
                  </>
                )}
                <Dropdown
                  trigger={['hover', 'click']}
                  menu={{
                    items: [
                      {
                        key: 'csv',
                        label: 'CSV',
                        onClick: () => void exportBillingInvoice(r.id, 'csv')
                      },
                      {
                        key: 'xlsx',
                        label: 'XLSX',
                        onClick: () => void exportBillingInvoice(r.id, 'xlsx')
                      }
                    ]
                  }}
                >
                  <Button
                    type="text"
                    size="small"
                    icon={<DownloadOutlined />}
                    title={t('export')}
                    aria-label={t('export')}
                  />
                </Dropdown>
              </Space>
            )
          }
        ]}
      />
      <Modal
        open={genOpen}
        title={intl.formatMessage({ id: 'enterprise.billing.generateInvoice' })}
        onOk={() => void handleGenerate()}
        onCancel={() => setGenOpen(false)}
        destroyOnHidden
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="owner_principal_id"
            label={t('principal')}
            rules={[{ required: true }]}
          >
            <Select
              disabled={Boolean(org)}
              showSearch={{ optionFilterProp: 'label' }}
              options={orgOptions(orgs)}
            />
          </Form.Item>
          <Form.Item
            name="billing_period"
            label={t('period') + ' (YYYY-MM)'}
            rules={[{ required: true }]}
          >
            <DatePicker
              picker="month"
              style={{ width: '100%' }}
              disabledDate={(d) => d.format('YYYY-MM') > periodNow()}
            />
          </Form.Item>
          <Form.Item name="currency" label={fxCopy(intl.locale)('settlement')}>
            <Select options={currencyOptions} />
          </Form.Item>
        </Form>
      </Modal>
    </Flex>
  );
};

const BudgetsAndCostCentersTab: React.FC = () => {
  const intl = useIntl();
  const t = billingLabel(intl.locale);
  const { message } = App.useApp();
  const [budgets, setBudgets] = useState<BillingBudgetItem[]>([]);
  const [centers, setCenters] = useState<CostCenterItem[]>([]);
  const orgs = useBillableOrgs();
  const { org, l } = usePricing();
  const [loading, setLoading] = useState(true);
  const [assignmentsLoading, setAssignmentsLoading] = useState(false);
  const assignmentsRevision = useRef(0);
  const tableRevision = useRef(0);
  const [budgetOpen, setBudgetOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState<BillingBudgetItem | null>(
    null
  );
  const [budgetForm] = Form.useForm();
  const budgetOwner = Form.useWatch('owner_principal_id', budgetForm);
  const allSpend = l(
    '全组织',
    'Entire organization',
    'すべての組織',
    '모든 조직'
  );
  const centerName = (id?: number | null) =>
    id == null
      ? allSpend
      : centers.find((item) => item.id === id)?.name || '#' + id;
  const scopeColumn = {
    title: t('principal'),
    dataIndex: 'owner_principal_id',
    render: (owner?: number | null) =>
      owner == null ? t('platform') : orgName(orgs, owner)
  };
  const statusColumn = {
    title: intl.formatMessage({ id: 'common.table.status' }),
    width: 108,
    dataIndex: 'enabled',
    render: (active: boolean) =>
      active ? (
        <Tag color="success">{l('已启用', 'Enabled', '有効', '활성화됨')}</Tag>
      ) : (
        <Tag>{l('未启用', 'Disabled', '無効', '비활성화됨')}</Tag>
      )
  };

  const [centerOpen, setCenterOpen] = useState(false);
  const [editingCenter, setEditingCenter] = useState<CostCenterItem | null>(
    null
  );
  const [centerForm] = Form.useForm();

  const [activeCenter, setActiveCenter] = useState<CostCenterItem | null>(null);
  const [assignments, setAssignments] = useState<CostCenterAssignmentItem[]>(
    []
  );
  const [assignForm] = Form.useForm();

  const loadAll = useCallback(async () => {
    const id = ++tableRevision.current;
    setLoading(true);
    try {
      const [b, c] = await Promise.allSettled([
        queryBillingBudgets(),
        queryCostCenters()
      ]);
      if (id !== tableRevision.current) return;
      if (b.status === 'fulfilled') setBudgets(b.value || []);
      if (c.status === 'fulfilled') setCenters(c.value || []);
      if (b.status === 'rejected' || c.status === 'rejected')
        message.error(billingLabel(intl.locale)('loadError'));
    } finally {
      if (id === tableRevision.current) setLoading(false);
    }
  }, [intl.locale, message]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const loadAssignments = async (cc: CostCenterItem) => {
    const id = ++assignmentsRevision.current;
    if (activeCenter?.id !== cc.id) {
      assignForm.resetFields();
      setAssignments([]);
    }
    setActiveCenter(cc);
    setAssignmentsLoading(true);
    try {
      const list = await queryCostCenterAssignments(cc.id);
      if (id === assignmentsRevision.current)
        setAssignments(Array.isArray(list) ? list : []);
    } catch {
      if (id === assignmentsRevision.current) message.error(t('loadError'));
    } finally {
      if (id === assignmentsRevision.current) setAssignmentsLoading(false);
    }
  };

  const handleSaveBudget = async () => {
    const values = await budgetForm.validateFields().catch(() => null);
    if (!values) return;
    if (values.warn_threshold_pct > values.critical_threshold_pct) {
      budgetForm.setFields([
        {
          name: 'critical_threshold_pct',
          errors: [
            l(
              '严重阈值不能低于预警阈值',
              'The critical threshold must be at least the warning threshold',
              '重大アラートのしきい値は警告のしきい値以上にしてください',
              '심각 임계값은 경고 임계값 이상이어야 합니다.'
            )
          ]
        }
      ]);
      return;
    }
    try {
      if (editingBudget) {
        await updateBillingBudget(editingBudget.id, values);
      } else {
        await createBillingBudget(values);
      }
      message.success(intl.formatMessage({ id: 'common.message.success' }));
      setBudgetOpen(false);
      await loadAll();
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    }
  };

  const handleSaveCenter = async () => {
    const values = await centerForm.validateFields().catch(() => null);
    if (!values) return;
    try {
      if (editingCenter) {
        await updateCostCenter(editingCenter.id, values);
      } else {
        await createCostCenter(values);
      }
      message.success(intl.formatMessage({ id: 'common.message.success' }));
      setCenterOpen(false);
      await loadAll();
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    }
  };

  const handleAddAssignment = async () => {
    if (!activeCenter) return;
    const values = await assignForm.validateFields();
    try {
      await createCostCenterAssignment(activeCenter.id, values);
      assignForm.resetFields();
      message.success(intl.formatMessage({ id: 'common.message.success' }));
      await loadAssignments(activeCenter);
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    }
  };

  return (
    <Flex vertical gap={16}>
      <CardWrapper style={{ padding: '20px 24px', borderRadius: 18 }}>
        <Flex
          justify="space-between"
          align="center"
          style={{ marginBottom: 12 }}
        >
          <Typography.Text
            strong
            style={{ fontSize: 'var(--font-size-large)' }}
          >
            {intl.formatMessage({ id: 'enterprise.billing.budgets' })}
          </Typography.Text>
          <Button
            type="primary"
            size="small"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditingBudget(null);
              budgetForm.resetFields();
              budgetForm.setFieldsValue({
                owner_principal_id: org,
                currency: currencyOf(intl.locale),
                warn_threshold_pct: 80,
                critical_threshold_pct: 95,
                enabled: true
              });
              setBudgetOpen(true);
            }}
          >
            {intl.formatMessage({ id: 'common.button.create' })}
          </Button>
        </Flex>
        <SealTable
          rowKey="id"
          dataSource={budgets}
          loading={loading}
          stickyPagination={false}
          scroll={{ x: true }}
          pagination={{ hideOnSinglePage: true, pageSize: 100 }}
          columns={[
            {
              title: intl.formatMessage({ id: 'common.table.name' }),
              dataIndex: 'name'
            },
            scopeColumn,
            {
              title: t('cost_center'),
              dataIndex: 'cost_center_id',
              render: centerName
            },
            statusColumn,
            {
              title: t('spendLimit'),
              dataIndex: 'current_spend',
              key: 'util',
              width: 240,
              render: (_: any, r: BillingBudgetItem) => (
                <Flex vertical gap={2}>
                  <Progress
                    size="small"
                    percent={Math.min(100, Math.round(r.utilization_pct || 0))}
                    status={
                      r.utilization_pct >= r.critical_threshold_pct
                        ? 'exception'
                        : 'normal'
                    }
                  />
                  <div title={fxCopy(intl.locale)('budget')}>
                    {amountLabel(r.current_spend, r.currency, intl.locale)} /{' '}
                    {amountLabel(r.monthly_limit, r.currency, intl.locale)}
                  </div>
                  {r.currency !== currencyOf(intl.locale) && (
                    <div
                      style={{
                        fontSize: 12,
                        color: 'var(--ant-color-text-secondary)'
                      }}
                    >
                      <div>
                        {fxCopy(intl.locale)('spend')} ·{' '}
                        <Money
                          kind="posted"
                          value={r.current_spend}
                          currency={r.currency}
                          snapshot={r.fx_snapshot}
                        />
                      </div>
                      <div>
                        {fxCopy(intl.locale)('limit')} ·{' '}
                        <Money
                          kind="current"
                          value={r.monthly_limit}
                          currency={r.currency}
                        />
                      </div>
                    </div>
                  )}
                </Flex>
              )
            },
            {
              title: intl.formatMessage({ id: 'common.table.operation' }),
              dataIndex: 'operation',
              key: 'op',
              width: 100,
              render: (_: any, r: BillingBudgetItem) => (
                <Space size={4}>
                  <Button
                    type="text"
                    size="small"
                    icon={icons.EditOutlined}
                    aria-label={intl.formatMessage({
                      id: 'common.button.edit'
                    })}
                    title={intl.formatMessage({ id: 'common.button.edit' })}
                    onClick={() => {
                      setEditingBudget(r);
                      budgetForm.resetFields();
                      budgetForm.setFieldsValue(r);
                      setBudgetOpen(true);
                    }}
                  />
                  <Popconfirm
                    title={intl.formatMessage({ id: 'common.button.delete' })}
                    onConfirm={() =>
                      void deleteBillingBudget(r.id).then(loadAll)
                    }
                  >
                    <Button
                      type="text"
                      size="small"
                      danger
                      icon={icons.DeleteOutlined}
                      aria-label={intl.formatMessage({
                        id: 'common.button.delete'
                      })}
                      title={intl.formatMessage({ id: 'common.button.delete' })}
                    />
                  </Popconfirm>
                </Space>
              )
            }
          ]}
        />
      </CardWrapper>

      <CardWrapper style={{ padding: '20px 24px', borderRadius: 18 }}>
        <Flex
          justify="space-between"
          align="center"
          style={{ marginBottom: 12 }}
        >
          <Typography.Text
            strong
            style={{ fontSize: 'var(--font-size-large)' }}
          >
            {intl.formatMessage({ id: 'enterprise.billing.costCenters' })}
          </Typography.Text>
          <Button
            type="primary"
            size="small"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditingCenter(null);
              centerForm.resetFields();
              centerForm.setFieldsValue({
                enabled: true,
                owner_principal_id: org
              });
              setCenterOpen(true);
            }}
          >
            {intl.formatMessage({ id: 'common.button.create' })}
          </Button>
        </Flex>
        <SealTable
          rowKey="id"
          dataSource={centers}
          loading={loading}
          stickyPagination={false}
          scroll={{ x: true }}
          pagination={{ hideOnSinglePage: true, pageSize: 100 }}
          columns={[
            {
              title: t('code'),
              dataIndex: 'code',
              render: (v: string) => <ThemeTag>{v}</ThemeTag>
            },
            {
              title: intl.formatMessage({ id: 'common.table.name' }),
              dataIndex: 'name'
            },
            {
              title: intl.formatMessage({ id: 'common.table.description' }),
              dataIndex: 'description',
              render: (v: string) => v || '-'
            },
            scopeColumn,
            statusColumn,
            {
              title: intl.formatMessage({ id: 'common.table.operation' }),
              dataIndex: 'operation',
              key: 'op',
              width: 150,
              render: (_: any, r: CostCenterItem) => (
                <Space size={4}>
                  <Button
                    type="text"
                    size="small"
                    icon={<LinkOutlined />}
                    title={intl.formatMessage({
                      id: 'enterprise.billing.assignments'
                    })}
                    aria-label={intl.formatMessage({
                      id: 'enterprise.billing.assignments'
                    })}
                    onClick={() => void loadAssignments(r)}
                  />
                  <Button
                    type="text"
                    size="small"
                    icon={icons.EditOutlined}
                    aria-label={intl.formatMessage({
                      id: 'common.button.edit'
                    })}
                    title={intl.formatMessage({ id: 'common.button.edit' })}
                    onClick={() => {
                      setEditingCenter(r);
                      centerForm.setFieldsValue(r);
                      setCenterOpen(true);
                    }}
                  />
                  <Popconfirm
                    title={intl.formatMessage({ id: 'common.button.delete' })}
                    description={l(
                      '已有费用会保留，归属规则将同时移除。',
                      'Past charges are retained. Assignment rules will be removed.',
                      'すでに発生した料金は保持され、割り当てルールは同時に削除されます。',
                      '기존 요금은 유지되며 귀속 규칙은 함께 삭제됩니다.'
                    )}
                    onConfirm={async () => {
                      if (budgets.some((b) => b.cost_center_id === r.id)) {
                        message.warning(
                          l(
                            '请先删除关联预算，再删除成本中心。',
                            'Remove linked budgets first.',
                            '関連付けられた予算を削除してから、コストセンターを削除してください。',
                            '연결된 예산을 먼저 삭제한 후 비용 센터를 삭제하세요.'
                          )
                        );
                        return;
                      }
                      try {
                        await deleteCostCenter(r.id);
                        await loadAll();
                      } catch (err) {
                        message.error(failureText(err, l));
                      }
                    }}
                  >
                    <Button
                      type="text"
                      size="small"
                      danger
                      icon={icons.DeleteOutlined}
                      aria-label={intl.formatMessage({
                        id: 'common.button.delete'
                      })}
                      title={intl.formatMessage({ id: 'common.button.delete' })}
                    />
                  </Popconfirm>
                </Space>
              )
            }
          ]}
        />
      </CardWrapper>

      <Modal
        open={budgetOpen}
        title={intl.formatMessage({ id: 'enterprise.billing.budgets' })}
        onOk={() => void handleSaveBudget()}
        onCancel={() => setBudgetOpen(false)}
        destroyOnHidden
      >
        <Form form={budgetForm} layout="vertical">
          <Form.Item
            name="name"
            label={t('name')}
            rules={[{ required: true, whitespace: true, max: 128 }]}
          >
            <Input />
          </Form.Item>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item
                name="owner_principal_id"
                label={t('principal')}
                rules={[{ required: true }]}
              >
                <Select
                  disabled={Boolean(org || editingBudget)}
                  onChange={() =>
                    budgetForm.setFieldValue('cost_center_id', undefined)
                  }
                  showSearch={{ optionFilterProp: 'label' }}
                  options={orgOptions(orgs)}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="monthly_limit"
                label={t('limit')}
                rules={[
                  {
                    required: true,
                    type: 'number',
                    transform: Number,
                    min: 0.00000001,
                    max: 999999999999.9999
                  }
                ]}
              >
                <InputNumber
                  stringMode
                  min={0}
                  precision={8}
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="cost_center_id" label={t('cost_center')}>
            <Select
              disabled={!budgetOwner || Boolean(editingBudget)}
              showSearch={{ optionFilterProp: 'label' }}
              allowClear
              placeholder={
                budgetOwner
                  ? allSpend
                  : l(
                      '请先选择组织',
                      'Select an organization first',
                      '先に組織を選択してください',
                      '먼저 조직을 선택하세요.'
                    )
              }
              options={centers
                .filter(
                  (item) =>
                    item.owner_principal_id === budgetOwner &&
                    (item.enabled || item.id === editingBudget?.cost_center_id)
                )
                .map((item) => ({
                  value: item.id,
                  label: item.name + ' · ' + item.code
                }))}
            />
          </Form.Item>
          <Row gutter={12}>
            <Col span={8}>
              <Form.Item
                name="currency"
                label={intl.formatMessage({
                  id: 'enterprise.billing.currency'
                })}
              >
                <Select
                  disabled={Boolean(editingBudget)}
                  options={currencyOptions}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="warn_threshold_pct"
                label={t('warn')}
                rules={[{ required: true }]}
              >
                <InputNumber
                  min={1}
                  max={100}
                  precision={0}
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="critical_threshold_pct"
                label={t('critical')}
                rules={[{ required: true }]}
              >
                <InputNumber
                  min={1}
                  max={100}
                  precision={0}
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            name="enabled"
            valuePropName="checked"
            label={t('enabled')}
          >
            <Switch aria-label={t('enabled')} />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        open={centerOpen}
        title={intl.formatMessage({ id: 'enterprise.billing.costCenters' })}
        onOk={() => void handleSaveCenter()}
        onCancel={() => setCenterOpen(false)}
        destroyOnHidden
      >
        <Form form={centerForm} layout="vertical">
          <Form.Item name="owner_principal_id" label={t('scope')}>
            <Select
              disabled={Boolean(org || editingCenter)}
              options={orgOptions(orgs)}
              showSearch={{ optionFilterProp: 'label' }}
              allowClear
              placeholder={t('platform')}
            />
          </Form.Item>
          <Form.Item
            name="code"
            label={t('code')}
            rules={[{ required: true, whitespace: true, max: 64 }]}
          >
            <Input disabled={!!editingCenter} />
          </Form.Item>
          <Form.Item
            name="name"
            label={t('name')}
            rules={[{ required: true, whitespace: true, max: 128 }]}
          >
            <Input />
          </Form.Item>
          <Form.Item name="description" label={t('desc')}>
            <Input.TextArea rows={2} />
          </Form.Item>
          <Form.Item
            name="enabled"
            valuePropName="checked"
            label={t('enabled')}
          >
            <Switch aria-label={t('enabled')} />
          </Form.Item>
        </Form>
      </Modal>

      <GSDrawer
        open={!!activeCenter}
        width={540}
        title={
          activeCenter
            ? `${intl.formatMessage({ id: 'enterprise.billing.assignments' })} — ${activeCenter.code}`
            : ''
        }
        onClose={() => {
          ++assignmentsRevision.current;
          setActiveCenter(null);
        }}
      >
        <div style={{ paddingInline: 24 }}>
          <Flex vertical gap={16}>
            <Form
              form={assignForm}
              layout="inline"
              onFinish={() => void handleAddAssignment()}
            >
              <Form.Item
                name="scope_type"
                rules={[{ required: true }]}
                initialValue="model"
              >
                <Select
                  style={{ width: 140 }}
                  options={[
                    { value: 'organization', label: t('organization') },
                    { value: 'user', label: t('user') },
                    { value: 'api_key', label: t('api_key') },
                    { value: 'model', label: t('model') }
                  ]}
                />
              </Form.Item>
              <Form.Item
                name="target_ref"
                rules={[{ required: true, whitespace: true, max: 191 }]}
              >
                <Input placeholder={t('refHint')} style={{ width: 180 }} />
              </Form.Item>
              <Button type="primary" htmlType="submit" icon={<PlusOutlined />}>
                {intl.formatMessage({ id: 'common.button.add' })}
              </Button>
            </Form>
            <SealTable
              rowKey="id"
              dataSource={assignments}
              loading={assignmentsLoading}
              stickyPagination={false}
              scroll={{ x: true }}
              pagination={{ hideOnSinglePage: true, pageSize: 100 }}
              columns={[
                {
                  title: t('scope'),
                  dataIndex: 'scope_type',
                  render: (v: string) => <ThemeTag>{t(v)}</ThemeTag>
                },
                { title: t('ref'), dataIndex: 'target_ref' },
                {
                  title: intl.formatMessage({ id: 'common.table.operation' }),
                  dataIndex: 'operation',
                  key: 'op',
                  width: 80,
                  render: (_: any, r: CostCenterAssignmentItem) =>
                    activeCenter ? (
                      <Popconfirm
                        title={intl.formatMessage({
                          id: 'common.button.delete'
                        })}
                        onConfirm={() =>
                          void deleteCostCenterAssignment(
                            activeCenter.id,
                            r.id
                          ).then(() => loadAssignments(activeCenter))
                        }
                      >
                        <Button
                          type="text"
                          size="small"
                          danger
                          icon={icons.DeleteOutlined}
                          aria-label={intl.formatMessage({
                            id: 'common.button.delete'
                          })}
                          title={intl.formatMessage({
                            id: 'common.button.delete'
                          })}
                        />
                      </Popconfirm>
                    ) : null
                }
              ]}
            />
          </Flex>
        </div>
      </GSDrawer>
    </Flex>
  );
};

const Billing: React.FC = () => {
  const { scope, manage, write } = usePricing();
  return (
    <ExchangeProvider
      key={JSON.stringify([
        scope.kind,
        scope.kind === 'platform_all' ? 0 : scope.id,
        manage,
        write
      ])}
    >
      <BillingView />
    </ExchangeProvider>
  );
};
const BillingView: React.FC = () => {
  const { manage } = usePricing();
  const [active, setActive] = useState('overview');
  const [showRates, setShowRates] = useState(false);
  const trigger = <RateTrigger onOpen={() => setShowRates(true)} />;
  const [trial, setTrial] = useState<TrialSelection>({ id: 0 });
  const onTry = (offer?: BillingPlan | PricingRateItem, plan = false) => {
    setTrial((prev) => ({
      id: prev.id + 1,
      offer: offer ? fromOffer(offer) : undefined,
      scenario: plan ? 'plan' : 'machine'
    }));
    setActive('trial');
  };
  const intl = useIntl();

  const [period, setPeriod] = useState<[Dayjs, Dayjs]>(() => [
    beijing().startOf('month'),
    beijing()
  ]);
  const [detailPeriod, setDetailPeriod] = useState(period);
  const [detailKey, setDetailKey] = useState(0);
  const open = (tab: string) => {
    if (tab === 'breakdown') {
      setDetailPeriod(period);
      setDetailKey((key) => key + 1);
    }
    setActive(tab);
  };
  const tabs = [
    {
      key: 'overview',
      title: 'overview',
      children: (
        <BillingOverview
          active={active === 'overview'}
          ratesTrigger={trigger}
          dimensions={REPORT_DIMENSIONS}
          period={period}
          onPeriod={setPeriod}
          open={open}
        />
      )
    },
    {
      key: 'breakdown',
      title: 'breakdown',
      children: <BreakdownTab key={detailKey} initialPeriod={detailPeriod} />
    },
    { key: 'invoices', title: 'invoices', children: <InvoicesTab /> },
    { key: 'rates', title: 'rates', children: <RatesTab onTry={onTry} /> },
    {
      key: 'plans',
      title: 'plans',
      children: <PlansTab onTry={(row) => onTry(row, true)} />
    },
    {
      key: 'trial',
      title: 'trial',
      children: <TrialTab key={trial.id} initial={trial} />
    },
    {
      key: 'budgets',
      title: 'budgetsCenters',
      children: <BudgetsAndCostCentersTab />
    }
  ].filter(
    ({ key }) => manage || !['invoices', 'budgets', 'plans'].includes(key)
  );
  const title = intl.formatMessage({ id: 'menu.billingAndUsage.billing' });
  return (
    <PageBox>
      <HeaderLeft>
        <Flex gap={16} align="center" className={css.header}>
          <h1 className="ais-page-title">{title}</h1>
          <div className={css.nav}>
            <Segmented
              size="middle"
              aria-label={title}
              value={active}
              onChange={setActive}
              options={tabs.map(({ key, title }) => ({
                value: key,
                label: intl.formatMessage({ id: 'enterprise.billing.' + title })
              }))}
            />
          </div>
        </Flex>
      </HeaderLeft>
      {active !== 'overview' && <HeaderRight>{trigger}</HeaderRight>}
      {showRates && <ExchangeDrawer open close={() => setShowRates(false)} />}
      <div className={css.billing}>
        <Tabs
          destroyOnHidden
          renderTabBar={() => <></>}
          activeKey={active}
          items={tabs.map(({ key, children, title }) => ({
            key,
            label: intl.formatMessage({ id: 'enterprise.billing.' + title }),
            children
          }))}
        />
      </div>
    </PageBox>
  );
};

export default Billing;
