import { PaginationKey } from '@/config/settings';
import PageBox, { HeaderLeft, HeaderRight } from '@/pages/_components/page-box';
import {
  createQuota,
  createRateLimit,
  deleteQuota,
  deleteRateLimit,
  queryQuotas,
  queryRateLimitGatewaySpec,
  queryRateLimits,
  resetQuota,
  updateQuota,
  updateRateLimit,
  type QuotaPolicyItem,
  type RateLimitPolicyItem
} from '@/services/enterprise/apis';
import { getCurrentTenantScope } from '@/tenant/scope-store';
import {
  CodeOutlined,
  PlusOutlined,
  ReloadOutlined,
  UndoOutlined
} from '@ant-design/icons';
import {
  GSDrawer,
  Table as SealTable,
  StatusDot,
  ThemeTag,
  icons
} from '@tokenflash/core-ui';
import { useAccess, useIntl, useSearchParams } from '@umijs/max';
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
  Row,
  Segmented,
  Select,
  Space,
  Switch,
  Typography
} from 'antd';
import React, { useState } from 'react';
import { canWritePolicy, parseGovernanceScopeParams } from './governance-utils';
import styles from './governance.module.less';

import {
  POLICY_EMPTY_HEIGHT,
  PolicyEmpty,
  QuotaSummary,
  ScopeCell,
  UsageCell,
  usePolicyLabel,
  usePolicyLayout
} from './policy-cells';
import usePolicyPage from './use-policy-page';

const QuotasTab: React.FC<{
  initialScopeType?: string;
  initialScopeId?: number;
}> = ({ initialScopeType, initialScopeId }) => {
  const intl = useIntl();
  const { message } = App.useApp();
  const label = usePolicyLabel();
  const { panelRef, compact } = usePolicyLayout();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<QuotaPolicyItem | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm();

  const { canSeeAdmin } = useAccess();
  const scope = getCurrentTenantScope();
  const orgId = scope.kind === 'organization' ? scope.id : undefined;
  const editableOrg = canSeeAdmin && scope.kind !== 'personal';
  const selectedType = Form.useWatch('scope_type', form);
  const resource = Form.useWatch('resource_type', form);
  const liveResource = resource && resource !== 'tokens';
  const memoryGauge = resource === 'gpu_memory_mib';
  const {
    items,
    statuses,
    loading,
    failed,
    paging,
    loadData,
    refreshAfterCreate
  } = usePolicyPage({
    query: queryQuotas,
    tableName: PaginationKey.QuotaPolicies,
    initialScopeType,
    initialScopeId
  });
  const defaultType =
    initialScopeType && canWritePolicy(editableOrg, initialScopeType)
      ? initialScopeType
      : editableOrg
        ? 'organization'
        : 'user';

  const openCreate = () => {
    setEditing(null);
    form.resetFields();
    form.setFieldsValue({
      scope_type: defaultType,
      scope_id:
        defaultType === 'organization'
          ? (orgId ?? initialScopeId)
          : defaultType === initialScopeType
            ? initialScopeId
            : undefined,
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
      if (editing) await loadData();
      else await refreshAfterCreate();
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
      {statuses.length > 0 && <QuotaSummary items={statuses} />}

      <HeaderRight>
        <Flex align="center" gap={8}>
          <Button
            aria-label={intl.formatMessage({ id: 'common.button.refresh' })}
            loading={loading}
            icon={<ReloadOutlined />}
            onClick={() => void loadData()}
          />
          <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
            {label('newQuota')}
          </Button>
        </Flex>
      </HeaderRight>
      <section ref={panelRef} className={`${styles.panel} ais-pinned-actions`}>
        <SealTable
          tableName={PaginationKey.QuotaPolicies}
          rowKey="id"
          pagination={paging}
          loadend={!loading}
          emptyMinHeight={POLICY_EMPTY_HEIGHT}
          empty={
            loading ? null : (
              <PolicyEmpty
                isRate={false}
                failed={failed}
                onRetry={loadData}
                onCreate={openCreate}
              />
            )
          }
          loading={loading}
          dataSource={items}
          scroll={{ x: true }}
          columns={[
            {
              title: intl.formatMessage({ id: 'enterprise.governance.scope' }),
              dataIndex: 'scope_type',
              key: 'scope_type',
              hideable: false,
              minWidth: 166,
              span: 1.6,
              render: (_: unknown, r: QuotaPolicyItem) => (
                <ScopeCell row={r} compact={compact} />
              )
            },
            {
              title: label('route'),
              dataIndex: 'model_route_id',
              key: 'model_route_id',
              hidden: compact,
              minWidth: 88,
              span: 0.95,
              render: (id: number) => (id ? '#' + id : label('allRoutes'))
            },
            {
              title: intl.formatMessage({
                id: 'enterprise.governance.resource'
              }),
              dataIndex: 'resource_type',
              key: 'resource_type',
              minWidth: 104,
              span: compact ? 1.12 : 1.08,
              render: (v: string, row: QuotaPolicyItem) =>
                compact ? (
                  <div className={styles.subject}>
                    <span>{label(v)}</span>
                    <span className={styles.caption}>{label(row.period)}</span>
                  </div>
                ) : (
                  label(v)
                )
            },
            {
              title: intl.formatMessage({ id: 'enterprise.governance.period' }),
              dataIndex: 'period',
              key: 'period',
              hidden: compact,
              minWidth: 69,
              span: 0.75,
              render: label
            },
            {
              title: intl.formatMessage({ id: 'enterprise.governance.usage' }),
              dataIndex: 'utilization_pct',
              key: 'utilization_pct',
              minWidth: 162,
              span: compact ? 1.69 : 1.9,
              render: (_: unknown, r: QuotaPolicyItem) => <UsageCell row={r} />
            },
            {
              title: intl.formatMessage({
                id: 'enterprise.policyLabel.exceed'
              }),
              dataIndex: 'action',
              key: 'action',
              minWidth: 94,
              span: 1.02,
              render: (v: string, row: QuotaPolicyItem) =>
                row.enforcement_mode === 'unavailable' ||
                row.enforcement_mode === 'monitor_only' ? (
                  <ThemeTag color="blue">
                    {label(row.enforcement_mode)}
                  </ThemeTag>
                ) : (
                  <ThemeTag color={v === 'block' ? 'error' : 'warning'}>
                    {label(v)}
                  </ThemeTag>
                )
            },
            {
              title: intl.formatMessage({ id: 'common.table.status' }),
              dataIndex: 'enabled',
              key: 'enabled',
              minWidth: 88,
              span: 0.92,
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
              key: 'operation',
              hideable: false,
              resizable: false,
              width: 121,
              render: (_: any, r: QuotaPolicyItem) =>
                !canWritePolicy(canSeeAdmin, r.scope_type) ? (
                  <Typography.Text type="secondary">
                    {label('readOnly')}
                  </Typography.Text>
                ) : (
                  <Space className={styles.actions} size={4}>
                    {r.resource_type === 'tokens' && (
                      <Popconfirm
                        title={intl.formatMessage({
                          id: 'enterprise.governance.resetCounter'
                        })}
                        onConfirm={() => void handleReset(r.id)}
                      >
                        <Button
                          type="text"
                          size="small"
                          aria-label={intl.formatMessage({
                            id: 'common.button.reset'
                          })}
                          title={intl.formatMessage({
                            id: 'common.button.reset'
                          })}
                          icon={<UndoOutlined />}
                        />
                      </Popconfirm>
                    )}
                    <Button
                      type="text"
                      size="small"
                      aria-label={intl.formatMessage({
                        id: 'common.button.edit'
                      })}
                      title={intl.formatMessage({ id: 'common.button.edit' })}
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
                        aria-label={intl.formatMessage({
                          id: 'common.button.delete'
                        })}
                        title={intl.formatMessage({
                          id: 'common.button.delete'
                        })}
                        icon={icons.DeleteOutlined}
                      />
                    </Popconfirm>
                  </Space>
                )
            }
          ]}
        />
      </section>

      <Modal
        open={modalOpen}
        title={intl.formatMessage({
          id: editing ? 'common.button.edit' : 'enterprise.policyLabel.newQuota'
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
                label={intl.formatMessage({
                  id: 'enterprise.governance.scope'
                })}
                rules={[{ required: true }]}
              >
                <Select
                  disabled={!!editing}
                  onChange={(type) => {
                    form.setFieldValue(
                      'scope_id',
                      type === 'organization' ? orgId : undefined
                    );
                    if (type !== 'organization' && liveResource) {
                      form.setFieldsValue({
                        resource_type: 'tokens',
                        period: 'monthly',
                        action: 'block',
                        model_route_id: 0
                      });
                    }
                  }}
                  options={[
                    ...(editableOrg
                      ? [
                          {
                            value: 'organization',
                            label: label('organization')
                          }
                        ]
                      : []),
                    { value: 'user', label: label('user') },
                    { value: 'api_key', label: label('api_key') },
                    { value: 'model_route', label: label('model_route') }
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="scope_id"
                label={label('scopeId')}
                rules={[{ required: true }]}
              >
                <InputNumber
                  min={1}
                  precision={0}
                  disabled={
                    !!editing ||
                    (selectedType === 'organization' && orgId != null)
                  }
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
                  onChange={(value) => {
                    form.setFieldsValue({
                      period: value === 'tokens' ? 'monthly' : 'concurrent',
                      model_route_id: 0,
                      ...(value === 'gpu_memory_mib' && {
                        action: 'alert_only'
                      })
                    });
                  }}
                  options={[
                    'tokens',
                    'gpu_count',
                    'gpu_memory_mib',
                    'gpu_instances'
                  ].map((value) => ({
                    value,
                    label: label(value),
                    disabled:
                      value !== 'tokens' && selectedType !== 'organization'
                  }))}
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
                  disabled={!!editing || !!liveResource}
                  options={[
                    { value: 'daily', label: label('daily') },
                    { value: 'monthly', label: label('monthly') },
                    { value: 'total', label: label('total') },
                    {
                      value: 'concurrent',
                      label: label('concurrent'),
                      disabled: true
                    }
                  ]}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item
                name="limit_value"
                label={intl.formatMessage({
                  id: 'enterprise.governance.limit'
                })}
                rules={[{ required: true }]}
              >
                <InputNumber min={1} precision={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="action"
                label={intl.formatMessage({
                  id: 'enterprise.policyLabel.exceed'
                })}
                rules={[{ required: true }]}
              >
                <Select
                  disabled={memoryGauge}
                  options={[
                    {
                      value: 'block',
                      label: memoryGauge
                        ? label('monitor_only')
                        : label('block')
                    },
                    {
                      value: 'alert_only',
                      label: memoryGauge
                        ? label('monitor_only')
                        : label('alert_only')
                    }
                  ]}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col span={8}>
              <Form.Item name="warn_threshold_pct" label={label('warning')}>
                <InputNumber min={1} max={100} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="critical_threshold_pct"
                label={label('critical')}
              >
                <InputNumber min={1} max={100} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="model_route_id" label={label('routeId')}>
                <InputNumber
                  min={0}
                  precision={0}
                  disabled={!!editing || !!liveResource}
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
          </Row>
          {memoryGauge && (
            <Typography.Paragraph type="secondary">
              {label('monitorNote')}
            </Typography.Paragraph>
          )}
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
  const label = usePolicyLabel();
  const { panelRef, compact } = usePolicyLayout();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<RateLimitPolicyItem | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [specOpen, setSpecOpen] = useState(false);
  const [specData, setSpecData] = useState<Record<string, any> | null>(null);
  const [form] = Form.useForm();

  const { canSeeAdmin } = useAccess();
  const scope = getCurrentTenantScope();
  const orgId = scope.kind === 'organization' ? scope.id : undefined;
  const editableOrg = canSeeAdmin && scope.kind !== 'personal';
  const selectedType = Form.useWatch('scope_type', form);
  const { items, loading, failed, paging, loadData, refreshAfterCreate } =
    usePolicyPage({
      query: queryRateLimits,
      tableName: PaginationKey.RateLimits,
      initialScopeType,
      initialScopeId
    });
  const defaultType =
    initialScopeType && canWritePolicy(editableOrg, initialScopeType)
      ? initialScopeType
      : editableOrg
        ? 'organization'
        : 'user';

  const openCreate = () => {
    setEditing(null);
    form.resetFields();
    form.setFieldsValue({
      scope_type: defaultType,
      scope_id:
        defaultType === 'organization'
          ? (orgId ?? initialScopeId)
          : defaultType === initialScopeType
            ? initialScopeId
            : undefined,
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
      if (editing) await loadData();
      else await refreshAfterCreate();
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
      <HeaderRight>
        <Flex align="center" gap={8}>
          {canSeeAdmin && scope.kind === 'platform_all' && (
            <Button
              icon={<CodeOutlined />}
              onClick={() => void handleOpenSpec()}
            >
              {intl.formatMessage({ id: 'enterprise.governance.gatewaySpec' })}
            </Button>
          )}
          <Button
            aria-label={intl.formatMessage({ id: 'common.button.refresh' })}
            loading={loading}
            icon={<ReloadOutlined />}
            onClick={() => void loadData()}
          />
          <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
            {label('newRate')}
          </Button>
        </Flex>
      </HeaderRight>
      <section ref={panelRef} className={`${styles.panel} ais-pinned-actions`}>
        <SealTable
          tableName={PaginationKey.RateLimits}
          rowKey="id"
          pagination={paging}
          loadend={!loading}
          emptyMinHeight={POLICY_EMPTY_HEIGHT}
          empty={
            loading ? null : (
              <PolicyEmpty
                isRate
                failed={failed}
                onRetry={loadData}
                onCreate={openCreate}
              />
            )
          }
          loading={loading}
          dataSource={items}
          scroll={{ x: true }}
          columns={[
            {
              title: intl.formatMessage({ id: 'enterprise.governance.scope' }),
              dataIndex: 'scope_type',
              key: 'scope_type',
              hideable: false,
              minWidth: compact ? 156 : 166,
              span: compact ? 1.58 : 1.7,
              render: (_: unknown, r: RateLimitPolicyItem) => (
                <ScopeCell row={r} compact={compact} />
              )
            },
            {
              title: label('route'),
              dataIndex: 'model_route_id',
              key: 'model_route_id',
              hidden: compact,
              minWidth: 88,
              span: 0.92,
              render: (id: number) => (id ? '#' + id : label('allRoutes'))
            },
            {
              title: 'RPM',
              dataIndex: 'rpm',
              key: 'rpm',
              minWidth: 74,
              span: 0.84,
              align: 'right',
              render: (v?: number | null) => (
                <span className={styles.number}>
                  {v == null ? '—' : v.toLocaleString()}
                </span>
              )
            },
            {
              title: 'TPM',
              dataIndex: 'tpm',
              key: 'tpm',
              minWidth: 86,
              span: 1.07,
              align: 'right',
              render: (v?: number | null) => (
                <span className={styles.number}>
                  {v == null ? '—' : v.toLocaleString()}
                </span>
              )
            },
            {
              title: intl.formatMessage({
                id: 'enterprise.governance.maxConcurrent'
              }),
              dataIndex: 'max_concurrent_requests',
              key: 'max_concurrent_requests',
              minWidth: 89,
              span: compact ? 1 : 0.92,
              align: 'right',
              render: (v?: number | null) => (
                <span className={styles.number}>
                  {v == null ? '—' : v.toLocaleString()}
                </span>
              )
            },
            {
              title: intl.formatMessage({
                id: 'enterprise.governance.windowSeconds'
              }),
              dataIndex: 'window_seconds',
              key: 'window_seconds',
              minWidth: 101,
              span: compact ? 1.11 : 0.95,
              align: 'right',
              render: (v: number) => (
                <span className={styles.number}>{v.toLocaleString()}</span>
              )
            },
            {
              title: intl.formatMessage({
                id: 'enterprise.governance.distributed'
              }),
              dataIndex: 'distributed',
              key: 'distributed',
              hidden: compact,
              minWidth: 91,
              span: 0.95,
              render: (v: boolean) => (
                <ThemeTag color={v ? 'blue' : 'default'}>
                  {v ? 'Redis' : label('local')}
                </ThemeTag>
              )
            },
            {
              title: intl.formatMessage({ id: 'common.table.status' }),
              dataIndex: 'enabled',
              key: 'enabled',
              minWidth: compact ? 94 : 90,
              span: compact ? 1 : 0.96,
              render: (enabled: boolean, row: RateLimitPolicyItem) => {
                const status = (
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
                );
                if (!compact) return status;
                return (
                  <div className={styles.subject}>
                    {status}
                    <span
                      className={styles.caption}
                      title={intl.formatMessage({
                        id: 'enterprise.governance.distributed'
                      })}
                    >
                      {row.distributed ? 'Redis' : label('local')}
                    </span>
                  </div>
                );
              }
            },
            {
              title: intl.formatMessage({ id: 'common.table.operation' }),
              dataIndex: 'operation',
              key: 'operation',
              hideable: false,
              resizable: false,
              width: 100,
              render: (_: any, r: RateLimitPolicyItem) =>
                !canWritePolicy(canSeeAdmin, r.scope_type) ? (
                  <Typography.Text type="secondary">
                    {label('readOnly')}
                  </Typography.Text>
                ) : (
                  <Space className={styles.actions} size={4}>
                    <Button
                      type="text"
                      size="small"
                      aria-label={intl.formatMessage({
                        id: 'common.button.edit'
                      })}
                      title={intl.formatMessage({ id: 'common.button.edit' })}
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
                        aria-label={intl.formatMessage({
                          id: 'common.button.delete'
                        })}
                        title={intl.formatMessage({
                          id: 'common.button.delete'
                        })}
                        icon={icons.DeleteOutlined}
                      />
                    </Popconfirm>
                  </Space>
                )
            }
          ]}
        />
      </section>

      <Modal
        open={modalOpen}
        title={intl.formatMessage({
          id: editing ? 'common.button.edit' : 'enterprise.policyLabel.newRate'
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
                label={intl.formatMessage({
                  id: 'enterprise.governance.scope'
                })}
                rules={[{ required: true }]}
              >
                <Select
                  disabled={!!editing}
                  onChange={(type) =>
                    form.setFieldValue(
                      'scope_id',
                      type === 'organization' ? orgId : undefined
                    )
                  }
                  options={[
                    ...(editableOrg
                      ? [
                          {
                            value: 'organization',
                            label: label('organization')
                          }
                        ]
                      : []),
                    { value: 'user', label: label('user') },
                    { value: 'api_key', label: label('api_key') },
                    { value: 'model_route', label: label('model_route') }
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="scope_id"
                label={label('scopeId')}
                rules={[{ required: true }]}
              >
                <InputNumber
                  min={1}
                  precision={0}
                  disabled={
                    !!editing ||
                    (selectedType === 'organization' && orgId != null)
                  }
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
          <Form.Item name="model_route_id" label={label('routeId')}>
            <InputNumber
              min={0}
              precision={0}
              disabled={!!editing}
              style={{ width: '100%' }}
            />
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
        destroyOnHidden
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

  const [tab, setTab] = useState('quotas');
  const Tab = tab === 'quotas' ? QuotasTab : RateLimitsTab;
  const title = intl.formatMessage({ id: 'menu.gateway.governance' });
  return (
    <PageBox>
      <HeaderLeft>
        <Flex gap={16} align="center" className={styles.header}>
          <h1 className="ais-page-title">{title}</h1>
          <Segmented
            aria-label={title}
            value={tab}
            onChange={setTab}
            options={[
              {
                value: 'quotas',
                label: intl.formatMessage({
                  id: 'enterprise.governance.quotas'
                })
              },
              {
                value: 'rates',
                label: intl.formatMessage({
                  id: 'enterprise.governance.rateLimits'
                })
              }
            ]}
          />
        </Flex>
      </HeaderLeft>
      <Tab
        key={[tab, scopeType, scopeId].join('-')}
        initialScopeType={scopeType}
        initialScopeId={scopeId}
      />
    </PageBox>
  );
};

export default GovernancePage;
