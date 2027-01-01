import ToolbarConfigProvider from '@/components/toolbar-config-provider';
import PageBox from '@/pages/_components/page-box';
import FilterBarCss from '@/pages/usage/styles/filter-bar.less';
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
  generateBillingInvoice,
  issueBillingInvoice,
  queryBillingBreakdown,
  queryBillingBudgets,
  queryBillingInvoices,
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
  HeaderLeft,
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
  Segmented,
  Select,
  Space,
  Switch,
  Tabs,
  Typography
} from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { billingLabel } from './billing-labels';
import BillingOverview, { BillingEmpty } from './billing-overview';
import { formatCurrencyAmount } from './billing-utils';
import css from './billing.module.less';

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

const BreakdownTab: React.FC<{ initialPeriod: [Dayjs, Dayjs] }> = ({
  initialPeriod
}) => {
  const intl = useIntl();
  const t = billingLabel(intl.locale);
  const { message } = App.useApp();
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
              options={METER_TYPES.map((m) => ({ value: m, label: t(m) }))}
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
          { title: t('day'), dataIndex: 'billing_date', width: 120 },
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
          { title: t('quantity'), dataIndex: 'raw_quantity', align: 'right' },
          { title: t('scale'), dataIndex: 'unit_scale', align: 'right' },
          {
            title: t('price'),
            dataIndex: 'unit_price',
            align: 'right',
            render: (v: string, r: BillingLineItem) =>
              formatCurrencyAmount(v, r.currency)
          },
          {
            title: intl.formatMessage({ id: 'enterprise.billing.amount' }),
            dataIndex: 'amount',
            align: 'right',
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
  const t = billingLabel(intl.locale);
  const { message } = App.useApp();
  const [items, setItems] = useState<BillingInvoiceItem[]>([]);
  const [orgs, setOrgs] = useState<OrganizationItem[]>([]);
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
  useEffect(() => {
    void queryOrganizations({ page: 1, perPage: 100 })
      .then((res) => setOrgs(res?.items || []))
      .catch(() => setOrgs([]));
  }, []);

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
        <Button
          title={t('refresh')}
          aria-label={t('refresh')}
          loading={loading}
          icon={<ReloadOutlined />}
          onClick={() => void loadData()}
        />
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
        empty={
          <BillingEmpty title={t('invoicesEmpty')} hint={t('invoicesHint')} />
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
          { title: t('principal'), dataIndex: 'owner_principal_id' },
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
                      title={t('recalculate')}
                      aria-label={t('recalculate')}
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
                        title={t('issue')}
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
            label={t('period') + ' (YYYY-MM)'}
            rules={[{ required: true }]}
          >
            <Input
              placeholder={dayjs().subtract(1, 'month').format('YYYY-MM')}
            />
          </Form.Item>
          <Form.Item
            name="currency"
            label={intl.formatMessage({ id: 'enterprise.billing.currency' })}
          >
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
  const t = billingLabel(intl.locale);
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
        <Button
          title={t('refresh')}
          aria-label={t('refresh')}
          loading={loading}
          icon={<ReloadOutlined />}
          onClick={() => void loadData()}
        />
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
        empty={<BillingEmpty title={t('rateEmpty')} hint={t('rateHint')} />}
        scroll={{ x: true }}
        columns={[
          {
            title: t('scope'),
            dataIndex: 'scope_type',
            render: (v: string) => <ThemeTag>{t(v)}</ThemeTag>
          },
          {
            title: t('meter_type'),
            dataIndex: 'meter_type',
            render: (v: string) => t(v)
          },
          {
            title: t('target'),
            dataIndex: 'target_key',
            render: (v: string) => (v === '*' ? t('wildcard') : v)
          },
          { title: t('scale'), dataIndex: 'unit_scale' },
          {
            title: t('price'),
            dataIndex: 'unit_price',
            render: (v: string, r: PricingRateItem) =>
              formatCurrencyAmount(v, r.currency)
          },
          { title: t('effective'), dataIndex: 'effective_from' },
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
                  aria-label={intl.formatMessage({ id: 'common.button.edit' })}
                  title={intl.formatMessage({ id: 'common.button.edit' })}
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
                label={t('scope')}
                rules={[{ required: true }]}
              >
                <Select
                  disabled={!!editing}
                  options={[
                    { value: 'platform', label: t('platform') },
                    { value: 'organization', label: t('organization') }
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="scope_id"
                label={t('scopeId')}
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
                label={t('meter_type')}
                rules={[{ required: true }]}
              >
                <Select
                  disabled={!!editing}
                  options={METER_TYPES.map((m) => ({ value: m, label: t(m) }))}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="target_key"
                label={t('target')}
                rules={[{ required: true }]}
              >
                <Input disabled={!!editing} placeholder={t('targetHint')} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col span={8}>
              <Form.Item
                name="unit_scale"
                label={t('scale')}
                rules={[{ required: true }]}
              >
                <InputNumber min={1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="unit_price"
                label={t('price')}
                rules={[{ required: true }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="currency"
                label={intl.formatMessage({
                  id: 'enterprise.billing.currency'
                })}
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
            label={t('effective')}
            rules={[{ required: true }]}
          >
            <Input disabled={!!editing} placeholder="YYYY-MM-DD" />
          </Form.Item>
          <Form.Item
            name="enabled"
            valuePropName="checked"
            label={t('enabled')}
          >
            <Switch />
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
          stickyPagination={false}
          scroll={{ x: true }}
          pagination={{ hideOnSinglePage: true, pageSize: 100 }}
          columns={[
            {
              title: intl.formatMessage({ id: 'common.table.name' }),
              dataIndex: 'name'
            },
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
                    aria-label={intl.formatMessage({
                      id: 'common.button.edit'
                    })}
                    title={intl.formatMessage({ id: 'common.button.edit' })}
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
                    onConfirm={() => void deleteCostCenter(r.id).then(loadAll)}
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
          <Form.Item name="name" label={t('name')} rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item
                name="owner_principal_id"
                label={t('principal')}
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
                label={t('limit')}
                rules={[{ required: true }]}
              >
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col span={8}>
              <Form.Item
                name="currency"
                label={intl.formatMessage({
                  id: 'enterprise.billing.currency'
                })}
              >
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
              <Form.Item name="warn_threshold_pct" label={t('warn')}>
                <InputNumber min={1} max={100} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="critical_threshold_pct" label={t('critical')}>
                <InputNumber min={1} max={100} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            name="enabled"
            valuePropName="checked"
            label={t('enabled')}
          >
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
          <Form.Item name="code" label={t('code')} rules={[{ required: true }]}>
            <Input disabled={!!editingCenter} />
          </Form.Item>
          <Form.Item name="name" label={t('name')} rules={[{ required: true }]}>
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
                    { value: 'organization', label: t('organization') },
                    { value: 'user', label: t('user') },
                    { value: 'api_key', label: t('api_key') },
                    { value: 'model', label: t('model') }
                  ]}
                />
              </Form.Item>
              <Form.Item name="target_ref" rules={[{ required: true }]}>
                <Input placeholder={t('refHint')} style={{ width: 180 }} />
              </Form.Item>
              <Button type="primary" htmlType="submit" icon={<PlusOutlined />}>
                {intl.formatMessage({ id: 'common.button.add' })}
              </Button>
            </Form>
            <SealTable
              rowKey="id"
              dataSource={assignments}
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
  const intl = useIntl();
  const [active, setActive] = useState('overview');
  const [period, setPeriod] = useState<[Dayjs, Dayjs]>(() => [
    dayjs().startOf('month'),
    dayjs()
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
    { key: 'rates', title: 'rates', children: <RatesTab /> },
    {
      key: 'budgets',
      title: 'budgetsCenters',
      children: <BudgetsAndCostCentersTab />
    }
  ];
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
      <div className={css.billing}>
        <Tabs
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
