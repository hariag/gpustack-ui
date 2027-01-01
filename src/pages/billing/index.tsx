import ToolbarConfigProvider from '@/components/toolbar-config-provider';
import BarChart from '@/pages/_components/bar-chart';
import PageBox from '@/pages/_components/page-box';
import PieChart from '@/pages/_components/pie-chart';
import FilterBarCss from '@/pages/usage/styles/filter-bar.less';
import summaryCss from '@/pages/usage/summary-tab/summary.module.less';
import {
  createBillingBudget,
  createCostCenter,
  createCostCenterAssignment,
  createPricingRate,
  deleteBillingBudget,
  deleteCostCenter,
  deleteCostCenterAssignment,
  deletePricingRate,
  exportBillingBreakdown,
  exportBillingInvoice,
  exportBillingReport,
  generateBillingInvoice,
  issueBillingInvoice,
  queryBillingBreakdown,
  queryBillingBudgets,
  queryBillingInvoices,
  queryBillingReport,
  queryBillingSummary,
  queryCostCenterAssignments,
  queryCostCenters,
  queryOrganizations,
  queryPricingRates,
  recalculateBillingInvoice,
  updateBillingBudget,
  updateCostCenter,
  updatePricingRate,
  type BillingBudgetItem,
  type BillingInvoiceItem,
  type BillingLineItem,
  type BillingReport,
  type BillingSummary,
  type CostCenterAssignmentItem,
  type CostCenterItem,
  type OrganizationItem,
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
  Table as SealTable,
  StatusDot,
  ThemeTag,
  icons
} from '@gpustack/core-ui';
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
  Select,
  Space,
  Switch,
  Tabs,
  Typography
} from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { buildMeterChartData, formatCurrencyAmount } from './billing-utils';

export const REPORT_DIMENSIONS = [
  'meter_type',
  'day',
  'model',
  'organization',
  'user',
  'api_key',
  'cost_center'
];

export const METER_TYPES = [
  'token_prompt',
  'token_completion',
  'token_cached_prompt',
  'media_image',
  'media_video_second',
  'media_audio_second',
  'media_tts_char',
  'gpu_instance_sku',
  'storage_sku'
];

const OverviewTab: React.FC = () => {
  const intl = useIntl();
  const { message } = App.useApp();
  const [dateRange, setDateRange] = useState<[Dayjs, Dayjs]>([
    dayjs().startOf('month'),
    dayjs()
  ]);
  const [currency, setCurrency] = useState<string | undefined>();
  const [summary, setSummary] = useState<BillingSummary | null>(null);
  const [summaryLoading, setSummaryLoading] = useState(false);

  const [dimension, setDimension] = useState<string>('meter_type');
  const [report, setReport] = useState<BillingReport | null>(null);
  const [reportLoading, setReportLoading] = useState(false);

  const loadSummary = useCallback(async () => {
    setSummaryLoading(true);
    try {
      const res = await queryBillingSummary({
        start_date: dateRange[0].format('YYYY-MM-DD'),
        end_date: dateRange[1].format('YYYY-MM-DD'),
        ...(currency ? { currency } : {})
      });
      setSummary(res);
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setSummaryLoading(false);
    }
  }, [dateRange, currency, intl, message]);

  const loadReport = useCallback(async () => {
    setReportLoading(true);
    try {
      const res = await queryBillingReport({
        dimension,
        start_date: dateRange[0].format('YYYY-MM-DD'),
        end_date: dateRange[1].format('YYYY-MM-DD'),
        ...(currency ? { currency } : {})
      });
      setReport(res);
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setReportLoading(false);
    }
  }, [dimension, dateRange, currency, intl, message]);

  useEffect(() => {
    void loadSummary();
  }, [loadSummary]);

  useEffect(() => {
    void loadReport();
  }, [loadReport]);

  const handleExportReport = async (format: 'csv' | 'xlsx') => {
    try {
      await exportBillingReport({
        dimension,
        format,
        start_date: dateRange[0].format('YYYY-MM-DD'),
        end_date: dateRange[1].format('YYYY-MM-DD'),
        ...(currency ? { currency } : {})
      });
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    }
  };

  const chartData = useMemo(
    () => buildMeterChartData(summary?.by_meter_type),
    [summary?.by_meter_type]
  );

  return (
    <Flex vertical gap={16}>
      <ToolbarConfigProvider>
        <div className={FilterBarCss.wrapper}>
          <div className={FilterBarCss.filters}>
            <DatePicker.RangePicker
              value={dateRange}
              onChange={(val) => {
                if (val?.[0] && val?.[1]) setDateRange([val[0], val[1]]);
              }}
            />
            <Select
              allowClear
              style={{ width: 130 }}
              placeholder={intl.formatMessage({
                id: 'enterprise.billing.currency'
              })}
              value={currency}
              onChange={setCurrency}
              options={[
                { value: 'USD', label: 'USD' },
                { value: 'CNY', label: 'CNY' },
                { value: 'EUR', label: 'EUR' }
              ]}
            />
          </div>
          <div className={FilterBarCss.optionsWrapper}>
            <Button
              type="text"
              icon={<ReloadOutlined />}
              onClick={() => {
                void loadSummary();
                void loadReport();
              }}
            />
          </div>
        </div>
      </ToolbarConfigProvider>

      <CardWrapper style={{ padding: 20 }}>
        <div className={summaryCss.header}>
          <span className={summaryCss.title}>
            <span
              className={summaryCss.line}
              style={{ background: 'var(--ant-color-primary)' }}
            />
            <span>
              {intl.formatMessage({ id: 'enterprise.billing.meterBreakdown' })}
            </span>
          </span>
          <div className={summaryCss.stats}>
            <span className={summaryCss.stat}>
              <span>
                {intl.formatMessage({ id: 'enterprise.billing.totalSpend' })}
              </span>
              <span className={summaryCss.value}>
                {formatCurrencyAmount(
                  summary?.total_amount ?? '0.00',
                  summary?.currency || currency
                )}
              </span>
            </span>
            <span className={summaryCss.stat}>
              <span>
                {intl.formatMessage({ id: 'enterprise.billing.lineItems' })}
              </span>
              <span className={summaryCss.value}>
                {(summary?.line_item_count ?? 0).toLocaleString()}
              </span>
            </span>
            {Object.entries(summary?.by_currency || {}).map(([cur, amt]) => (
              <span className={summaryCss.stat} key={cur}>
                <span>{cur}</span>
                <span className={summaryCss.value}>{amt}</span>
              </span>
            ))}
          </div>
        </div>
        <div className={summaryCss.content}>
          <div className={summaryCss.pie}>
            <PieChart
              data={chartData.pieData}
              height={240}
              loading={summaryLoading}
              total={Number(summary?.total_amount) || 0}
              totalLabel={intl.formatMessage({
                id: 'enterprise.billing.totalSpend'
              })}
            />
          </div>
          <div className={summaryCss.trend}>
            <BarChart
              height={240}
              loading={summaryLoading}
              xAxisData={chartData.xAxisData}
              seriesData={[
                {
                  name: intl.formatMessage({ id: 'enterprise.billing.amount' }),
                  data: chartData.barValues
                }
              ]}
            />
          </div>
        </div>
      </CardWrapper>

      <CardWrapper style={{ padding: 20 }}>
        <Flex
          justify="space-between"
          align="center"
          wrap
          gap={12}
          style={{ marginBottom: 16 }}
        >
          <Typography.Text strong style={{ fontSize: 'var(--font-size-large)' }}>
            {intl.formatMessage({ id: 'enterprise.billing.report' })}
          </Typography.Text>
          <Space wrap>
            <Select
              style={{ width: 160 }}
              value={dimension}
              onChange={setDimension}
              options={REPORT_DIMENSIONS.map((d) => ({ value: d, label: d }))}
            />
            <Dropdown
              trigger={['hover', 'click']}
              menu={{
                items: [
                  {
                    key: 'csv',
                    label: 'CSV',
                    onClick: () => void handleExportReport('csv')
                  },
                  {
                    key: 'xlsx',
                    label: 'XLSX',
                    onClick: () => void handleExportReport('xlsx')
                  }
                ]
              }}
            >
              <Button icon={<DownloadOutlined />} />
            </Dropdown>
          </Space>
        </Flex>
        <SealTable
          rowKey="row_key"
          loading={reportLoading}
          dataSource={(report?.items || []).map((r) => ({
            ...r,
            row_key: `${r.dimension_key}-${r.currency}`
          }))}
          pagination={{ pageSize: 10 }}
          columns={[
            {
              title: dimension,
              dataIndex: 'dimension_key'
            },
            {
              title: intl.formatMessage({ id: 'enterprise.billing.currency' }),
              dataIndex: 'currency',
              width: 100
            },
            {
              title: intl.formatMessage({ id: 'enterprise.billing.amount' }),
              dataIndex: 'amount',
              width: 160
            },
            {
              title: intl.formatMessage({ id: 'enterprise.billing.lineItems' }),
              dataIndex: 'line_item_count',
              width: 120
            }
          ]}
        />
      </CardWrapper>
    </Flex>
  );
};

const BreakdownTab: React.FC = () => {
  const intl = useIntl();
  const { message } = App.useApp();
  const [items, setItems] = useState<BillingLineItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(20);
  const [loading, setLoading] = useState(false);
  const [dateRange, setDateRange] = useState<[Dayjs, Dayjs]>([
    dayjs().startOf('month'),
    dayjs()
  ]);
  const [meterType, setMeterType] = useState<string | undefined>();

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await queryBillingBreakdown({
        page,
        perPage,
        start_date: dateRange[0].format('YYYY-MM-DD'),
        end_date: dateRange[1].format('YYYY-MM-DD'),
        ...(meterType ? { meter_type: meterType } : {})
      });
      setItems(res?.items || []);
      setTotal(res?.pagination?.total || 0);
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setLoading(false);
    }
  }, [page, perPage, dateRange, meterType, intl, message]);

  useEffect(() => {
    void loadData();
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
              options={METER_TYPES.map((m) => ({ value: m, label: m }))}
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
              <Button icon={<DownloadOutlined />} />
            </Dropdown>
          </div>
        </div>
      </ToolbarConfigProvider>
      <SealTable
        rowKey="id"
        loading={loading}
        dataSource={items}
        scroll={{ x: true }}
        pagination={{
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
          { title: 'Date', dataIndex: 'billing_date', width: 120 },
          {
            title: intl.formatMessage({ id: 'enterprise.billing.meterType' }),
            dataIndex: 'meter_type',
            render: (v: string) => <ThemeTag>{v}</ThemeTag>
          },
          { title: 'Target', dataIndex: 'target_key' },
          {
            title: 'Resource',
            dataIndex: 'resource_name',
            render: (v: string) => v || '-'
          },
          {
            title: 'API Key',
            dataIndex: 'api_key_id',
            render: (v: number) => v ?? '-'
          },
          { title: 'Qty', dataIndex: 'raw_quantity' },
          { title: 'Price', dataIndex: 'unit_price' },
          {
            title: intl.formatMessage({ id: 'enterprise.billing.amount' }),
            dataIndex: 'amount',
            render: (v: string, r: BillingLineItem) =>
              formatCurrencyAmount(v, r.currency)
          }
        ]}
      />
    </Flex>
  );
};

const InvoicesTab: React.FC = () => {
  const intl = useIntl();
  const { message } = App.useApp();
  const [items, setItems] = useState<BillingInvoiceItem[]>([]);
  const [orgs, setOrgs] = useState<OrganizationItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [genOpen, setGenOpen] = useState(false);
  const [form] = Form.useForm();

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await queryBillingInvoices({ page: 1, perPage: 50 });
      setItems(res?.items || []);
      setTotal(res?.pagination?.total || 0);
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setLoading(false);
    }
  }, [intl, message]);

  useEffect(() => {
    void loadData();
    void queryOrganizations({ page: 1, perPage: 100 })
      .then((res) => setOrgs(res?.items || []))
      .catch(() => setOrgs([]));
  }, [loadData]);

  const handleGenerate = async () => {
    const values = await form.validateFields();
    try {
      await generateBillingInvoice(values);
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
        <Button icon={<ReloadOutlined />} onClick={() => void loadData()} />
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            form.resetFields();
            form.setFieldsValue({
              owner_principal_id: orgs[0]?.id,
              billing_period: dayjs().subtract(1, 'month').format('YYYY-MM'),
              currency: 'USD'
            });
            setGenOpen(true);
          }}
        >
          {intl.formatMessage({ id: 'enterprise.billing.generateInvoice' })}
        </Button>
      </Flex>
      <SealTable
        rowKey="id"
        loading={loading}
        dataSource={items}
        scroll={{ x: true }}
        pagination={{ total }}
        columns={[
          { title: 'Period', dataIndex: 'billing_period' },
          { title: 'Owner Principal', dataIndex: 'owner_principal_id' },
          {
            title: intl.formatMessage({ id: 'common.table.status' }),
            dataIndex: 'status',
            render: (v: string) => (
              <StatusDot
                statusValue={{
                  status: v === 'issued' ? 'success' : 'transitioning',
                  text: v
                }}
              />
            )
          },
          {
            title: intl.formatMessage({ id: 'enterprise.billing.amount' }),
            dataIndex: 'total_amount',
            render: (v: string, r: BillingInvoiceItem) =>
              formatCurrencyAmount(v, r.currency)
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
                {r.status === 'draft' && (
                  <>
                    <Button
                      type="text"
                      size="small"
                      icon={<SyncOutlined />}
                      onClick={() =>
                        void recalculateBillingInvoice(r.id).then(loadData)
                      }
                    />
                    <Popconfirm
                      title={intl.formatMessage({
                        id: 'enterprise.billing.issueConfirm'
                      })}
                      onConfirm={() =>
                        void issueBillingInvoice(r.id).then(loadData)
                      }
                    >
                      <Button
                        type="text"
                        size="small"
                        icon={<CheckOutlined />}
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
                  <Button type="text" size="small" icon={<DownloadOutlined />} />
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
            label="Organization / Principal ID"
            rules={[{ required: true }]}
          >
            {orgs.length > 0 ? (
              <Select
                showSearch
                optionFilterProp="label"
                options={orgs.map((o) => ({
                  value: o.id,
                  label: `${o.display_name || o.name} (#${o.id})`
                }))}
              />
            ) : (
              <InputNumber min={1} style={{ width: '100%' }} />
            )}
          </Form.Item>
          <Form.Item
            name="billing_period"
            label="Billing Period (YYYY-MM)"
            rules={[{ required: true }]}
          >
            <Input placeholder="2026-12" />
          </Form.Item>
          <Form.Item name="currency" label="Currency">
            <Select
              options={[
                { value: 'USD', label: 'USD' },
                { value: 'CNY', label: 'CNY' },
                { value: 'EUR', label: 'EUR' }
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>
    </Flex>
  );
};

const RatesTab: React.FC = () => {
  const intl = useIntl();
  const { message } = App.useApp();
  const [items, setItems] = useState<PricingRateItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<PricingRateItem | null>(null);
  const [form] = Form.useForm();

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await queryPricingRates();
      setItems(Array.isArray(res) ? res : []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleSave = async () => {
    const values = await form.validateFields();
    try {
      if (editing) {
        await updatePricingRate(editing.id, {
          unit_scale: values.unit_scale,
          unit_price: values.unit_price,
          enabled: values.enabled
        });
      } else {
        const rawEff = String(values.effective_from || '').trim();
        const effectiveFrom = /^\d{4}-\d{2}-\d{2}$/.test(rawEff)
          ? `${rawEff}T00:00:00Z`
          : rawEff;
        await createPricingRate({
          ...values,
          effective_from: effectiveFrom
        });
      }
      message.success(intl.formatMessage({ id: 'common.message.success' }));
      setOpen(false);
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
        <Button icon={<ReloadOutlined />} onClick={() => void loadData()} />
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setEditing(null);
            form.resetFields();
            form.setFieldsValue({
              scope_type: 'platform',
              scope_id: 0,
              meter_type: 'token_prompt',
              target_key: '*',
              unit_scale: 1000000,
              unit_price: '0.50',
              currency: 'USD',
              effective_from: dayjs().format('YYYY-MM-DD'),
              enabled: true
            });
            setOpen(true);
          }}
        >
          {intl.formatMessage({ id: 'common.button.create' })}
        </Button>
      </Flex>
      <SealTable
        rowKey="id"
        loading={loading}
        dataSource={items}
        scroll={{ x: true }}
        columns={[
          {
            title: 'Scope',
            dataIndex: 'scope_type',
            render: (v: string) => <ThemeTag>{v}</ThemeTag>
          },
          { title: 'Meter', dataIndex: 'meter_type' },
          { title: 'Target', dataIndex: 'target_key' },
          { title: 'Scale', dataIndex: 'unit_scale' },
          {
            title: 'Price',
            dataIndex: 'unit_price',
            render: (v: string, r: PricingRateItem) =>
              formatCurrencyAmount(v, r.currency)
          },
          { title: 'Effective From', dataIndex: 'effective_from' },
          {
            title: intl.formatMessage({ id: 'common.status.enabled' }),
            dataIndex: 'enabled',
            render: (v: boolean) => (
              <StatusDot
                statusValue={{
                  status: v ? 'success' : 'inactive',
                  text: intl.formatMessage({
                    id: v ? 'common.status.enabled' : 'common.status.disabled'
                  })
                }}
              />
            )
          },
          {
            title: intl.formatMessage({ id: 'common.table.operation' }),
            dataIndex: 'operation',
            key: 'op',
            width: 100,
            render: (_: any, r: PricingRateItem) => (
              <Space size={4}>
                <Button
                  type="text"
                  size="small"
                  icon={icons.EditOutlined}
                  onClick={() => {
                    setEditing(r);
                    form.setFieldsValue(r);
                    setOpen(true);
                  }}
                />
                <Popconfirm
                  title={intl.formatMessage({ id: 'common.button.delete' })}
                  onConfirm={() => void deletePricingRate(r.id).then(loadData)}
                >
                  <Button
                    type="text"
                    size="small"
                    danger
                    icon={icons.DeleteOutlined}
                  />
                </Popconfirm>
              </Space>
            )
          }
        ]}
      />
      <Modal
        open={open}
        title={intl.formatMessage({
          id: editing ? 'common.button.edit' : 'common.button.create'
        })}
        onOk={() => void handleSave()}
        onCancel={() => setOpen(false)}
        destroyOnHidden
      >
        <Form form={form} layout="vertical">
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item
                name="scope_type"
                label="Scope Type"
                rules={[{ required: true }]}
              >
                <Select
                  disabled={!!editing}
                  options={[
                    { value: 'platform', label: 'platform' },
                    { value: 'organization', label: 'organization' }
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="scope_id"
                label="Scope ID"
                rules={[{ required: true }]}
              >
                <InputNumber
                  min={0}
                  disabled={!!editing}
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item
                name="meter_type"
                label="Meter Type"
                rules={[{ required: true }]}
              >
                <Select
                  disabled={!!editing}
                  options={METER_TYPES.map((m) => ({ value: m, label: m }))}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="target_key"
                label="Target Key"
                rules={[{ required: true }]}
              >
                <Input
                  disabled={!!editing}
                  placeholder="* or model/instance name"
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col span={8}>
              <Form.Item
                name="unit_scale"
                label="Unit Scale"
                rules={[{ required: true }]}
              >
                <InputNumber min={1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="unit_price"
                label="Unit Price"
                rules={[{ required: true }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="currency"
                label="Currency"
                rules={[{ required: true }]}
              >
                <Select
                  disabled={!!editing}
                  options={[
                    { value: 'USD', label: 'USD' },
                    { value: 'CNY', label: 'CNY' },
                    { value: 'EUR', label: 'EUR' }
                  ]}
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            name="effective_from"
            label="Effective From"
            rules={[{ required: true }]}
          >
            <Input disabled={!!editing} placeholder="YYYY-MM-DD" />
          </Form.Item>
          <Form.Item name="enabled" valuePropName="checked" label="Enabled">
            <Switch />
          </Form.Item>
        </Form>
      </Modal>
    </Flex>
  );
};

const BudgetsAndCostCentersTab: React.FC = () => {
  const intl = useIntl();
  const { message } = App.useApp();
  const [budgets, setBudgets] = useState<BillingBudgetItem[]>([]);
  const [centers, setCenters] = useState<CostCenterItem[]>([]);
  const [orgs, setOrgs] = useState<OrganizationItem[]>([]);
  const [budgetOpen, setBudgetOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState<BillingBudgetItem | null>(
    null
  );
  const [budgetForm] = Form.useForm();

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
    const [b, c] = await Promise.all([
      queryBillingBudgets().catch(() => []),
      queryCostCenters().catch(() => [])
    ]);
    setBudgets(Array.isArray(b) ? b : []);
    setCenters(Array.isArray(c) ? c : []);
  }, []);

  useEffect(() => {
    void loadAll();
    void queryOrganizations({ page: 1, perPage: 100 })
      .then((res) => setOrgs(res?.items || []))
      .catch(() => setOrgs([]));
  }, [loadAll]);

  const loadAssignments = async (cc: CostCenterItem) => {
    setActiveCenter(cc);
    try {
      const list = await queryCostCenterAssignments(cc.id);
      setAssignments(Array.isArray(list) ? list : []);
    } catch {
      setAssignments([]);
    }
  };

  const handleSaveBudget = async () => {
    const values = await budgetForm.validateFields();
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
    const values = await centerForm.validateFields();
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
      <CardWrapper style={{ padding: 20 }}>
        <Flex
          justify="space-between"
          align="center"
          style={{ marginBottom: 12 }}
        >
          <Typography.Text strong style={{ fontSize: 'var(--font-size-large)' }}>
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
                owner_principal_id: orgs[0]?.id,
                currency: 'USD',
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
          pagination={{ hideOnSinglePage: true, pageSize: 100 }}
          columns={[
            {
              title: intl.formatMessage({ id: 'common.table.name' }),
              dataIndex: 'name'
            },
            {
              title: 'Spend / Limit',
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
                  <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                    {formatCurrencyAmount(r.current_spend, r.currency)} /{' '}
                    {r.monthly_limit}
                  </Typography.Text>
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
                    onClick={() => {
                      setEditingBudget(r);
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
                    />
                  </Popconfirm>
                </Space>
              )
            }
          ]}
        />
      </CardWrapper>

      <CardWrapper style={{ padding: 20 }}>
        <Flex
          justify="space-between"
          align="center"
          style={{ marginBottom: 12 }}
        >
          <Typography.Text strong style={{ fontSize: 'var(--font-size-large)' }}>
            {intl.formatMessage({ id: 'enterprise.billing.costCenters' })}
          </Typography.Text>
          <Button
            type="primary"
            size="small"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditingCenter(null);
              centerForm.resetFields();
              centerForm.setFieldsValue({ enabled: true });
              setCenterOpen(true);
            }}
          >
            {intl.formatMessage({ id: 'common.button.create' })}
          </Button>
        </Flex>
        <SealTable
          rowKey="id"
          dataSource={centers}
          pagination={{ hideOnSinglePage: true, pageSize: 100 }}
          columns={[
            {
              title: 'Code',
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
                    onClick={() => void loadAssignments(r)}
                  />
                  <Button
                    type="text"
                    size="small"
                    icon={icons.EditOutlined}
                    onClick={() => {
                      setEditingCenter(r);
                      centerForm.setFieldsValue(r);
                      setCenterOpen(true);
                    }}
                  />
                  <Popconfirm
                    title={intl.formatMessage({ id: 'common.button.delete' })}
                    onConfirm={() => void deleteCostCenter(r.id).then(loadAll)}
                  >
                    <Button
                      type="text"
                      size="small"
                      danger
                      icon={icons.DeleteOutlined}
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
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item
                name="owner_principal_id"
                label="Org Principal ID"
                rules={[{ required: true }]}
              >
                {orgs.length > 0 ? (
                  <Select
                    showSearch
                    optionFilterProp="label"
                    options={orgs.map((o) => ({
                      value: o.id,
                      label: `${o.display_name || o.name} (#${o.id})`
                    }))}
                  />
                ) : (
                  <InputNumber min={1} style={{ width: '100%' }} />
                )}
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="monthly_limit"
                label="Monthly Limit"
                rules={[{ required: true }]}
              >
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col span={8}>
              <Form.Item name="currency" label="Currency">
                <Select
                  options={[
                    { value: 'USD', label: 'USD' },
                    { value: 'CNY', label: 'CNY' },
                    { value: 'EUR', label: 'EUR' }
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="warn_threshold_pct" label="Warn %">
                <InputNumber min={1} max={100} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="critical_threshold_pct" label="Critical %">
                <InputNumber min={1} max={100} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="enabled" valuePropName="checked" label="Enabled">
            <Switch />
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
          <Form.Item name="code" label="Code" rules={[{ required: true }]}>
            <Input disabled={!!editingCenter} />
          </Form.Item>
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="description" label="Description">
            <Input.TextArea rows={2} />
          </Form.Item>
          <Form.Item name="enabled" valuePropName="checked" label="Enabled">
            <Switch />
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
        onClose={() => setActiveCenter(null)}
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
                    { value: 'organization', label: 'organization' },
                    { value: 'user', label: 'user' },
                    { value: 'api_key', label: 'api_key' },
                    { value: 'model', label: 'model' }
                  ]}
                />
              </Form.Item>
              <Form.Item name="target_ref" rules={[{ required: true }]}>
                <Input placeholder="ID or model name" style={{ width: 180 }} />
              </Form.Item>
              <Button type="primary" htmlType="submit" icon={<PlusOutlined />}>
                {intl.formatMessage({ id: 'common.button.add' })}
              </Button>
            </Form>
            <SealTable
              rowKey="id"
              dataSource={assignments}
              pagination={{ hideOnSinglePage: true, pageSize: 100 }}
              columns={[
                {
                  title: 'Scope',
                  dataIndex: 'scope_type',
                  render: (v: string) => <ThemeTag>{v}</ThemeTag>
                },
                { title: 'Target Ref', dataIndex: 'target_ref' },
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
  const intl = useIntl();
  return (
    <PageBox>
      <Tabs
        className="ais-usage-tabs"
        tabBarStyle={{ marginBottom: 'var(--ant-margin-lg)' }}
        items={[
          {
            key: 'overview',
            label: intl.formatMessage({ id: 'enterprise.billing.overview' }),
            children: <OverviewTab />
          },
          {
            key: 'breakdown',
            label: intl.formatMessage({ id: 'enterprise.billing.breakdown' }),
            children: <BreakdownTab />
          },
          {
            key: 'invoices',
            label: intl.formatMessage({ id: 'enterprise.billing.invoices' }),
            children: <InvoicesTab />
          },
          {
            key: 'rates',
            label: intl.formatMessage({ id: 'enterprise.billing.rates' }),
            children: <RatesTab />
          },
          {
            key: 'budgets',
            label: intl.formatMessage({
              id: 'enterprise.billing.budgetsCenters'
            }),
            children: <BudgetsAndCostCentersTab />
          }
        ]}
      />
    </PageBox>
  );
};

export default Billing;
