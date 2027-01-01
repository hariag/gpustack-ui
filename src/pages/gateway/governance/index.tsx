import PageBox from '@/pages/_components/page-box';
import {
  createQuota,
  createRateLimit,
  deleteQuota,
  deleteRateLimit,
  queryQuotaStatus,
  queryQuotas,
  queryRateLimitGatewaySpec,
  queryRateLimits,
  resetQuota,
  updateQuota,
  updateRateLimit,
  type QuotaPolicyItem,
  type QuotaStatusItem,
  type RateLimitPolicyItem
} from '@/services/enterprise/apis';
import {
  CodeOutlined,
  PlusOutlined,
  ReloadOutlined,
  UndoOutlined
} from '@ant-design/icons';
import {
  CardWrapper,
  GSDrawer,
  Table as SealTable,
  StatusDot,
  ThemeTag,
  icons
} from '@gpustack/core-ui';
import { useIntl, useSearchParams } from '@umijs/max';
import {
  App,
  Button,
  Col,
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
import React, { useCallback, useEffect, useState } from 'react';
import {
  parseGovernanceScopeParams,
  resolveQuotaHealth
} from './governance-utils';

const QuotasTab: React.FC<{
  initialScopeType?: string;
  initialScopeId?: number;
}> = ({ initialScopeType, initialScopeId }) => {
  const intl = useIntl();
  const { message } = App.useApp();
  const [items, setItems] = useState<QuotaPolicyItem[]>([]);
  const [statuses, setStatuses] = useState<QuotaStatusItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<QuotaPolicyItem | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm();

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const filterParams = {
        ...(initialScopeType ? { scope_type: initialScopeType } : {}),
        ...(initialScopeId != null ? { scope_id: initialScopeId } : {})
      };
      const [listRes, statusRes] = await Promise.all([
        queryQuotas({ page: 1, perPage: 100, ...filterParams }),
        queryQuotaStatus(filterParams)
      ]);
      setItems(listRes?.items || []);
      setStatuses(statusRes?.items || []);
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setLoading(false);
    }
  }, [initialScopeType, initialScopeId, intl, message]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const openCreate = () => {
    setEditing(null);
    form.resetFields();
    form.setFieldsValue({
      scope_type: initialScopeType || 'organization',
      scope_id: initialScopeId ?? 1,
      resource_type: 'tokens',
      period: 'monthly',
      model_route_id: 0,
      action: 'block',
      warn_threshold_pct: 80,
      critical_threshold_pct: 95,
      enabled: true
    });
    setModalOpen(true);
  };

  const openEdit = (record: QuotaPolicyItem) => {
    setEditing(record);
    form.setFieldsValue({
      scope_type: record.scope_type,
      scope_id: record.scope_id,
      resource_type: record.resource_type,
      period: record.period,
      model_route_id: record.model_route_id,
      limit_value: record.limit_value,
      action: record.action,
      warn_threshold_pct: record.warn_threshold_pct,
      critical_threshold_pct: record.critical_threshold_pct,
      description: record.description || '',
      enabled: record.enabled
    });
    setModalOpen(true);
  };

  const handleSave = async () => {
    const values = await form.validateFields();
    setSubmitting(true);
    try {
      if (editing) {
        await updateQuota(editing.id, values);
      } else {
        await createQuota(values);
      }
      message.success(intl.formatMessage({ id: 'common.message.success' }));
      setModalOpen(false);
      await loadData();
    } catch (err: any) {
      message.error(
        err?.response?.data?.message ||
          err?.message ||
          intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteQuota(id);
      message.success(intl.formatMessage({ id: 'common.message.success' }));
      await loadData();
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    }
  };

  const handleReset = async (id: number) => {
    try {
      await resetQuota(id);
      message.success(intl.formatMessage({ id: 'common.message.success' }));
      await loadData();
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    }
  };

  return (
    <Flex vertical gap={16}>
      {statuses.length > 0 && (
        <Row gutter={[12, 12]}>
          {statuses.slice(0, 4).map((st) => {
            const health = resolveQuotaHealth(st.utilization_pct);
            return (
              <Col xs={24} sm={12} lg={6} key={st.policy_id}>
                <CardWrapper style={{ padding: 16 }}>
                  <Flex vertical gap={6}>
                    <Flex justify="space-between" align="center">
                      <Typography.Text strong>
                        {st.resource_type} ({st.period})
                      </Typography.Text>
                      <ThemeTag>{st.scope_type}</ThemeTag>
                    </Flex>
                    <Progress
                      percent={Math.min(100, Math.round(st.utilization_pct || 0))}
                      status={
                        health === 'critical'
                          ? 'exception'
                          : health === 'warning'
                            ? 'active'
                            : 'normal'
                      }
                    />
                    <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                      {st.used_value} / {st.limit_value} ({st.scope_type} #
                      {st.scope_id})
                    </Typography.Text>
                  </Flex>
                </CardWrapper>
              </Col>
            );
          })}
        </Row>
      )}

      <Flex justify="end" gap={8}>
        <Button icon={<ReloadOutlined />} onClick={() => void loadData()} />
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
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
            title: intl.formatMessage({ id: 'enterprise.governance.scope' }),
            dataIndex: 'scope_type',
            key: 'scope',
            render: (_: any, r: QuotaPolicyItem) => (
              <Space size={4}>
                <ThemeTag>{r.scope_type}</ThemeTag>
                <span>#{r.scope_id}</span>
              </Space>
            )
          },
          {
            title: intl.formatMessage({ id: 'enterprise.governance.resource' }),
            dataIndex: 'resource_type'
          },
          {
            title: intl.formatMessage({ id: 'enterprise.governance.period' }),
            dataIndex: 'period'
          },
          {
            title: intl.formatMessage({ id: 'enterprise.governance.usage' }),
            dataIndex: 'utilization_pct',
            key: 'usage',
            width: 220,
            render: (_: any, r: QuotaPolicyItem) => {
              const health = resolveQuotaHealth(
                r.utilization_pct,
                r.warn_threshold_pct,
                r.critical_threshold_pct
              );
              return (
                <Flex vertical gap={2}>
                  <Progress
                    size="small"
                    percent={Math.min(100, Math.round(r.utilization_pct || 0))}
                    status={health === 'critical' ? 'exception' : 'normal'}
                  />
                  <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                    {r.used_value} / {r.limit_value}
                  </Typography.Text>
                </Flex>
              );
            }
          },
          {
            title: intl.formatMessage({ id: 'enterprise.governance.action' }),
            dataIndex: 'action',
            render: (v: string) => (
              <ThemeTag color={v === 'block' ? 'error' : 'warning'}>
                {v}
              </ThemeTag>
            )
          },
          {
            title: intl.formatMessage({ id: 'common.status.enabled' }),
            dataIndex: 'enabled',
            render: (enabled: boolean) => (
              <StatusDot
                statusValue={{
                  status: enabled ? 'success' : 'inactive',
                  text: intl.formatMessage({
                    id: enabled
                      ? 'common.status.enabled'
                      : 'common.status.disabled'
                  })
                }}
              />
            )
          },
          {
            title: intl.formatMessage({ id: 'common.table.operation' }),
            dataIndex: 'operation',
            key: 'op',
            width: 140,
            render: (_: any, r: QuotaPolicyItem) => (
              <Space size={4}>
                <Popconfirm
                  title={intl.formatMessage({
                    id: 'enterprise.governance.resetCounter'
                  })}
                  onConfirm={() => void handleReset(r.id)}
                >
                  <Button type="text" size="small" icon={<UndoOutlined />} />
                </Popconfirm>
                <Button
                  type="text"
                  size="small"
                  icon={icons.EditOutlined}
                  onClick={() => openEdit(r)}
                />
                <Popconfirm
                  title={intl.formatMessage({ id: 'common.button.delete' })}
                  onConfirm={() => void handleDelete(r.id)}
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
        open={modalOpen}
        title={intl.formatMessage({
          id: editing ? 'common.button.edit' : 'common.button.create'
        })}
        confirmLoading={submitting}
        onOk={() => void handleSave()}
        onCancel={() => setModalOpen(false)}
        destroyOnHidden
      >
        <Form form={form} layout="vertical">
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item
                name="scope_type"
                label={intl.formatMessage({ id: 'enterprise.governance.scope' })}
                rules={[{ required: true }]}
              >
                <Select
                  disabled={!!editing}
                  options={[
                    { value: 'organization', label: 'organization' },
                    { value: 'user', label: 'user' },
                    { value: 'api_key', label: 'api_key' },
                    { value: 'model_route', label: 'model_route' }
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
                name="resource_type"
                label={intl.formatMessage({
                  id: 'enterprise.governance.resource'
                })}
                rules={[{ required: true }]}
              >
                <Select
                  disabled={!!editing}
                  options={[
                    { value: 'tokens', label: 'tokens' },
                    { value: 'gpu_count', label: 'gpu_count' },
                    { value: 'gpu_memory_mib', label: 'gpu_memory_mib' },
                    { value: 'gpu_instances', label: 'gpu_instances' }
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="period"
                label={intl.formatMessage({
                  id: 'enterprise.governance.period'
                })}
                rules={[{ required: true }]}
              >
                <Select
                  disabled={!!editing}
                  options={[
                    { value: 'daily', label: 'daily' },
                    { value: 'monthly', label: 'monthly' },
                    { value: 'total', label: 'total' },
                    { value: 'concurrent', label: 'concurrent' }
                  ]}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item
                name="limit_value"
                label={intl.formatMessage({ id: 'enterprise.governance.limit' })}
                rules={[{ required: true }]}
              >
                <InputNumber min={1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="action"
                label={intl.formatMessage({
                  id: 'enterprise.governance.action'
                })}
                rules={[{ required: true }]}
              >
                <Select
                  options={[
                    { value: 'block', label: 'block' },
                    { value: 'alert_only', label: 'alert_only' }
                  ]}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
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
            <Col span={8}>
              <Form.Item name="model_route_id" label="Route ID">
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            name="description"
            label={intl.formatMessage({ id: 'common.table.description' })}
          >
            <Input.TextArea rows={2} />
          </Form.Item>
          <Form.Item
            name="enabled"
            valuePropName="checked"
            label={intl.formatMessage({ id: 'common.status.enabled' })}
          >
            <Switch />
          </Form.Item>
        </Form>
      </Modal>
    </Flex>
  );
};

const RateLimitsTab: React.FC<{
  initialScopeType?: string;
  initialScopeId?: number;
}> = ({ initialScopeType, initialScopeId }) => {
  const intl = useIntl();
  const { message } = App.useApp();
  const [items, setItems] = useState<RateLimitPolicyItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<RateLimitPolicyItem | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [specOpen, setSpecOpen] = useState(false);
  const [specData, setSpecData] = useState<Record<string, any> | null>(null);
  const [form] = Form.useForm();

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await queryRateLimits({
        page: 1,
        perPage: 100,
        ...(initialScopeType ? { scope_type: initialScopeType } : {}),
        ...(initialScopeId != null ? { scope_id: initialScopeId } : {})
      });
      setItems(res?.items || []);
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setLoading(false);
    }
  }, [initialScopeType, initialScopeId, intl, message]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const openCreate = () => {
    setEditing(null);
    form.resetFields();
    form.setFieldsValue({
      scope_type: initialScopeType || 'organization',
      scope_id: initialScopeId ?? 1,
      model_route_id: 0,
      window_seconds: 60,
      enabled: true
    });
    setModalOpen(true);
  };

  const openEdit = (record: RateLimitPolicyItem) => {
    setEditing(record);
    form.setFieldsValue({
      scope_type: record.scope_type,
      scope_id: record.scope_id,
      model_route_id: record.model_route_id,
      rpm: record.rpm,
      tpm: record.tpm,
      max_concurrent_requests: record.max_concurrent_requests,
      window_seconds: record.window_seconds,
      description: record.description || '',
      enabled: record.enabled
    });
    setModalOpen(true);
  };

  const handleSave = async () => {
    const values = await form.validateFields();
    setSubmitting(true);
    try {
      if (editing) {
        await updateRateLimit(editing.id, values);
      } else {
        await createRateLimit(values);
      }
      message.success(intl.formatMessage({ id: 'common.message.success' }));
      setModalOpen(false);
      await loadData();
    } catch (err: any) {
      message.error(
        err?.response?.data?.message ||
          err?.message ||
          intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteRateLimit(id);
      message.success(intl.formatMessage({ id: 'common.message.success' }));
      await loadData();
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    }
  };

  const handleOpenSpec = async () => {
    try {
      const res = await queryRateLimitGatewaySpec();
      setSpecData(res);
      setSpecOpen(true);
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    }
  };

  return (
    <Flex vertical gap={16}>
      <Flex justify="end" gap={8}>
        <Button icon={<CodeOutlined />} onClick={() => void handleOpenSpec()}>
          {intl.formatMessage({ id: 'enterprise.governance.gatewaySpec' })}
        </Button>
        <Button icon={<ReloadOutlined />} onClick={() => void loadData()} />
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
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
            title: intl.formatMessage({ id: 'enterprise.governance.scope' }),
            dataIndex: 'scope_type',
            key: 'scope',
            render: (_: any, r: RateLimitPolicyItem) => (
              <Space size={4}>
                <ThemeTag>{r.scope_type}</ThemeTag>
                <span>#{r.scope_id}</span>
              </Space>
            )
          },
          {
            title: 'RPM',
            dataIndex: 'rpm',
            render: (v?: number | null) => v ?? '-'
          },
          {
            title: 'TPM',
            dataIndex: 'tpm',
            render: (v?: number | null) => v ?? '-'
          },
          {
            title: intl.formatMessage({
              id: 'enterprise.governance.maxConcurrent'
            }),
            dataIndex: 'max_concurrent_requests',
            render: (v?: number | null) => v ?? '-'
          },
          {
            title: intl.formatMessage({
              id: 'enterprise.governance.windowSeconds'
            }),
            dataIndex: 'window_seconds',
            render: (v: number) => `${v}s`
          },
          {
            title: intl.formatMessage({
              id: 'enterprise.governance.distributed'
            }),
            dataIndex: 'distributed',
            render: (v: boolean) => (
              <ThemeTag color={v ? 'blue' : 'default'}>
                {v ? 'Redis' : 'Local'}
              </ThemeTag>
            )
          },
          {
            title: intl.formatMessage({ id: 'common.status.enabled' }),
            dataIndex: 'enabled',
            render: (enabled: boolean) => (
              <StatusDot
                statusValue={{
                  status: enabled ? 'success' : 'inactive',
                  text: intl.formatMessage({
                    id: enabled
                      ? 'common.status.enabled'
                      : 'common.status.disabled'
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
            render: (_: any, r: RateLimitPolicyItem) => (
              <Space size={4}>
                <Button
                  type="text"
                  size="small"
                  icon={icons.EditOutlined}
                  onClick={() => openEdit(r)}
                />
                <Popconfirm
                  title={intl.formatMessage({ id: 'common.button.delete' })}
                  onConfirm={() => void handleDelete(r.id)}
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
        open={modalOpen}
        title={intl.formatMessage({
          id: editing ? 'common.button.edit' : 'common.button.create'
        })}
        confirmLoading={submitting}
        onOk={() => void handleSave()}
        onCancel={() => setModalOpen(false)}
        destroyOnHidden
      >
        <Form form={form} layout="vertical">
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item
                name="scope_type"
                label={intl.formatMessage({ id: 'enterprise.governance.scope' })}
                rules={[{ required: true }]}
              >
                <Select
                  disabled={!!editing}
                  options={[
                    { value: 'organization', label: 'organization' },
                    { value: 'user', label: 'user' },
                    { value: 'api_key', label: 'api_key' },
                    { value: 'model_route', label: 'model_route' }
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
              <Form.Item name="rpm" label="RPM">
                <InputNumber min={1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="tpm" label="TPM">
                <InputNumber min={1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item
                name="max_concurrent_requests"
                label={intl.formatMessage({
                  id: 'enterprise.governance.maxConcurrent'
                })}
              >
                <InputNumber min={1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="window_seconds"
                label={intl.formatMessage({
                  id: 'enterprise.governance.windowSeconds'
                })}
                rules={[{ required: true }]}
              >
                <InputNumber min={1} max={86400} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="model_route_id" label="Route ID">
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="description"
            label={intl.formatMessage({ id: 'common.table.description' })}
          >
            <Input.TextArea rows={2} />
          </Form.Item>
          <Form.Item
            name="enabled"
            valuePropName="checked"
            label={intl.formatMessage({ id: 'common.status.enabled' })}
          >
            <Switch />
          </Form.Item>
        </Form>
      </Modal>

      <GSDrawer
        open={specOpen}
        width={680}
        title={intl.formatMessage({ id: 'enterprise.governance.gatewaySpec' })}
        onClose={() => setSpecOpen(false)}
      >
        <div style={{ paddingInline: 24 }}>
          <pre
            style={{
              background: 'var(--ant-color-fill-alter)',
              padding: 12,
              borderRadius: 'var(--border-radius-base)',
              maxHeight: 560,
              overflow: 'auto',
              fontSize: 'var(--font-size-code)'
            }}
          >
            {JSON.stringify(specData, null, 2)}
          </pre>
        </div>
      </GSDrawer>
    </Flex>
  );
};

const GovernancePage: React.FC = () => {
  const intl = useIntl();
  const [search] = useSearchParams();
  const { scopeType, scopeId } = parseGovernanceScopeParams(
    search.get('scope_type'),
    search.get('scope_id')
  );

  return (
    <PageBox>
      <Tabs
        className="ais-usage-tabs"
        tabBarStyle={{ marginBottom: 'var(--ant-margin-lg)' }}
        items={[
          {
            key: 'quotas',
            label: intl.formatMessage({ id: 'enterprise.governance.quotas' }),
            children: (
              <QuotasTab
                initialScopeType={scopeType}
                initialScopeId={scopeId}
              />
            )
          },
          {
            key: 'rate-limits',
            label: intl.formatMessage({
              id: 'enterprise.governance.rateLimits'
            }),
            children: (
              <RateLimitsTab
                initialScopeType={scopeType}
                initialScopeId={scopeId}
              />
            )
          }
        ]}
      />
    </PageBox>
  );
};

export default GovernancePage;
