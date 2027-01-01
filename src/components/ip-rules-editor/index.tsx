import {
  createIPAccessRule,
  deleteIPAccessRule,
  queryIPAccessRules,
  testIPAccessRule,
  updateIPAccessRule,
  type IPAccessRuleItem
} from '@/services/enterprise/apis';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  PlusOutlined
} from '@ant-design/icons';
import {
  Table as SealTable,
  StatusDot,
  ThemeTag,
  icons
} from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Flex,
  Form,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Select,
  Space,
  Switch,
  Typography
} from 'antd';
import React, { useCallback, useEffect, useState } from 'react';
import { buildIpTestPayload } from '@/pages/settings/enterprise-utils';

export interface IPRulesEditorProps {
  scopeType: 'platform' | 'organization' | 'model_route' | 'api_key';
  scopeId?: number;
  readOnly?: boolean;
}

const IPRulesEditor: React.FC<IPRulesEditorProps> = ({
  scopeType,
  scopeId,
  readOnly = false
}) => {
  const intl = useIntl();
  const { message } = App.useApp();
  const [items, setItems] = useState<IPAccessRuleItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<IPAccessRuleItem | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm();

  const [testIp, setTestIp] = useState('');
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    allowed: boolean;
    matched_rule_id?: number | null;
    matched_scope?: string | null;
    reason: string;
  } | null>(null);

  const loadRules = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await queryIPAccessRules({
        scope_type: scopeType,
        ...(scopeId != null ? { scope_id: scopeId } : {})
      });
      setItems(Array.isArray(res?.items) ? res.items : []);
    } catch (err: any) {
      setError(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setLoading(false);
    }
  }, [scopeType, scopeId, intl]);

  useEffect(() => {
    void loadRules();
  }, [loadRules]);

  const openCreate = () => {
    setEditing(null);
    form.resetFields();
    form.setFieldsValue({
      rule_type: 'allow',
      priority: 100,
      enabled: true
    });
    setModalOpen(true);
  };

  const openEdit = (record: IPAccessRuleItem) => {
    setEditing(record);
    form.setFieldsValue({
      rule_type: record.rule_type,
      cidr: record.cidr,
      priority: record.priority,
      description: record.description || '',
      enabled: record.enabled
    });
    setModalOpen(true);
  };

  const handleSave = async () => {
    const values = await form.validateFields();
    setSubmitting(true);
    setError(null);
    try {
      if (editing) {
        await updateIPAccessRule(editing.id, values);
      } else {
        await createIPAccessRule({
          ...values,
          scope_type: scopeType,
          ...(scopeId != null ? { scope_id: scopeId } : {})
        });
      }
      message.success(intl.formatMessage({ id: 'common.message.success' }));
      setModalOpen(false);
      await loadRules();
    } catch (err: any) {
      const detail =
        err?.response?.data?.message ||
        err?.data?.message ||
        err?.message ||
        intl.formatMessage({ id: 'common.message.failed' });
      setError(detail);
      message.error(detail);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    setError(null);
    try {
      await deleteIPAccessRule(id);
      message.success(intl.formatMessage({ id: 'common.message.success' }));
      await loadRules();
    } catch (err: any) {
      const detail =
        err?.response?.data?.message ||
        err?.data?.message ||
        err?.message ||
        intl.formatMessage({ id: 'common.message.failed' });
      setError(detail);
      message.error(detail);
    }
  };

  const handleToggleEnabled = async (
    record: IPAccessRuleItem,
    enabled: boolean
  ) => {
    setError(null);
    try {
      await updateIPAccessRule(record.id, { enabled });
      message.success(intl.formatMessage({ id: 'common.message.success' }));
      await loadRules();
    } catch (err: any) {
      const detail =
        err?.response?.data?.message ||
        err?.data?.message ||
        err?.message ||
        intl.formatMessage({ id: 'common.message.failed' });
      setError(detail);
      message.error(detail);
    }
  };

  const handleTest = async () => {
    const ip = testIp.trim();
    if (!ip) return;
    setTesting(true);
    setTestResult(null);
    try {
      const res = await testIPAccessRule(
        buildIpTestPayload(ip, scopeType, scopeId)
      );
      setTestResult(res);
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setTesting(false);
    }
  };

  return (
    <Flex vertical gap={16}>
      {error && (
        <Alert
          type="error"
          showIcon
          closable
          onClose={() => setError(null)}
          title={error}
        />
      )}
      <Flex justify="space-between" align="center" wrap gap={8}>
        <Space>
          <Input
            placeholder={intl.formatMessage({
              id: 'enterprise.ip.testPlaceholder'
            })}
            value={testIp}
            onChange={(e) => setTestIp(e.target.value)}
            onPressEnter={() => void handleTest()}
            style={{ width: 240 }}
            allowClear
          />
          <Button loading={testing} onClick={() => void handleTest()}>
            {intl.formatMessage({ id: 'enterprise.ip.testAction' })}
          </Button>
        </Space>
        {!readOnly && (
          <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
            {intl.formatMessage({ id: 'common.button.create' })}
          </Button>
        )}
      </Flex>

      {testResult && (
        <Alert
          type={testResult.allowed ? 'success' : 'error'}
          showIcon
          icon={
            testResult.allowed ? (
              <CheckCircleOutlined />
            ) : (
              <CloseCircleOutlined />
            )
          }
          title={
            testResult.allowed
              ? intl.formatMessage({ id: 'enterprise.ip.allowed' })
              : intl.formatMessage({ id: 'enterprise.ip.denied' })
          }
          description={
            <Typography.Text type="secondary">
              {testResult.reason}
              {testResult.matched_scope ? ` · ${testResult.matched_scope}` : ''}
              {testResult.matched_rule_id
                ? ` (#${testResult.matched_rule_id})`
                : ''}
            </Typography.Text>
          }
        />
      )}

      <SealTable
        rowKey="id"
        loading={loading}
        dataSource={items}
        pagination={{ hideOnSinglePage: true, pageSize: 100 }}
        scroll={{ x: true }}
        columns={[
          {
            title: intl.formatMessage({ id: 'enterprise.ip.ruleType' }),
            dataIndex: 'rule_type',
            width: 110,
            render: (v: string) => (
              <ThemeTag color={v === 'allow' ? 'success' : 'error'}>
                {v === 'allow'
                  ? intl.formatMessage({ id: 'enterprise.ip.allow' })
                  : intl.formatMessage({ id: 'enterprise.ip.deny' })}
              </ThemeTag>
            )
          },
          {
            title: intl.formatMessage({ id: 'enterprise.ip.cidr' }),
            dataIndex: 'cidr',
            render: (v: string) => <Typography.Text code>{v}</Typography.Text>
          },
          {
            title: intl.formatMessage({ id: 'enterprise.ip.priority' }),
            dataIndex: 'priority',
            width: 90
          },
          {
            title: intl.formatMessage({ id: 'common.table.description' }),
            dataIndex: 'description',
            render: (v?: string | null) => v || '-'
          },
          {
            title: intl.formatMessage({ id: 'common.status.enabled' }),
            dataIndex: 'enabled',
            width: 140,
            render: (enabled: boolean, record: IPAccessRuleItem) => (
              <Space size={8}>
                <Switch
                  size="small"
                  checked={enabled}
                  disabled={readOnly}
                  onChange={(checked) => void handleToggleEnabled(record, checked)}
                />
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
              </Space>
            )
          },
          ...(!readOnly
            ? [
                {
                  title: intl.formatMessage({ id: 'common.table.operation' }),
                  dataIndex: 'operation',
                  key: 'op',
                  width: 100,
                  render: (_: any, record: IPAccessRuleItem) => (
                    <Space size={4}>
                      <Button
                        type="text"
                        size="small"
                        icon={icons.EditOutlined}
                        onClick={() => openEdit(record)}
                      />
                      <Popconfirm
                        title={intl.formatMessage({
                          id: 'common.button.delete'
                        })}
                        onConfirm={() => void handleDelete(record.id)}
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
              ]
            : [])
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
          <Form.Item
            name="rule_type"
            label={intl.formatMessage({ id: 'enterprise.ip.ruleType' })}
            rules={[{ required: true }]}
          >
            <Select
              options={[
                {
                  value: 'allow',
                  label: intl.formatMessage({ id: 'enterprise.ip.allow' })
                },
                {
                  value: 'deny',
                  label: intl.formatMessage({ id: 'enterprise.ip.deny' })
                }
              ]}
            />
          </Form.Item>
          <Form.Item
            name="cidr"
            label={intl.formatMessage({ id: 'enterprise.ip.cidr' })}
            rules={[{ required: true }]}
          >
            <Input placeholder="10.0.0.0/8 or 203.0.113.5/32" />
          </Form.Item>
          <Form.Item
            name="priority"
            label={intl.formatMessage({ id: 'enterprise.ip.priority' })}
            rules={[{ required: true }]}
          >
            <InputNumber min={0} max={10000} style={{ width: '100%' }} />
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
    </Flex>
  );
};

export default IPRulesEditor;
