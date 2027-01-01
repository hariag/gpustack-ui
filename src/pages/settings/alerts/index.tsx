import {
  ackAlertEvent,
  createAlertChannel,
  createAlertRule,
  deleteAlertChannel,
  deleteAlertRule,
  queryAlertChannels,
  queryAlertEvents,
  queryAlertRules,
  testAlertChannel,
  updateAlertChannel,
  updateAlertRule,
  type AlertChannelItem,
  type AlertEventItem,
  type AlertRuleItem
} from '@/services/enterprise/apis';
import {
  CheckOutlined,
  PlusOutlined,
  ReloadOutlined,
  SendOutlined
} from '@ant-design/icons';
import {
  Table as SealTable,
  StatusDot,
  ThemeTag,
  icons
} from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import {
  App,
  Button,
  Divider,
  Flex,
  Form,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Select,
  Space,
  Switch,
  Tabs
} from 'antd';
import dayjs from 'dayjs';
import React, { useCallback, useEffect, useState } from 'react';
import { EditorHeader, useEditorStyles } from '../components/editor-layout';
import { parseAlertJson } from '../enterprise-utils';

const RULE_TYPES = [
  'quota_threshold',
  'budget_threshold',
  'rate_limit_spike',
  'worker_offline',
  'gpu_unhealthy',
  'instance_crash_loop',
  'host_threshold'
];

const CHANNEL_TYPES = [
  'webhook',
  'smtp',
  'slack',
  'dingtalk',
  'feishu',
  'wecom'
];

const AlertsSettings: React.FC = () => {
  const { styles } = useEditorStyles();
  const intl = useIntl();
  const { message } = App.useApp();

  const [events, setEvents] = useState<AlertEventItem[]>([]);
  const [eventsTotal, setEventsTotal] = useState(0);
  const [eventStatus, setEventStatus] = useState<string | undefined>();
  const [eventSeverity, setEventSeverity] = useState<string | undefined>();
  const [eventsLoading, setEventsLoading] = useState(false);

  const [rules, setRules] = useState<AlertRuleItem[]>([]);
  const [rulesLoading, setRulesLoading] = useState(false);
  const [ruleModalOpen, setRuleModalOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<AlertRuleItem | null>(null);
  const [ruleForm] = Form.useForm();

  const [channels, setChannels] = useState<AlertChannelItem[]>([]);
  const [channelsLoading, setChannelsLoading] = useState(false);
  const [channelModalOpen, setChannelModalOpen] = useState(false);
  const [editingChannel, setEditingChannel] = useState<AlertChannelItem | null>(
    null
  );
  const [channelForm] = Form.useForm();

  const loadEvents = useCallback(async () => {
    setEventsLoading(true);
    try {
      const res = await queryAlertEvents({
        page: 1,
        perPage: 50,
        ...(eventStatus ? { status: eventStatus } : {}),
        ...(eventSeverity ? { severity: eventSeverity } : {})
      });
      setEvents(res?.items || []);
      setEventsTotal(res?.pagination?.total || 0);
    } catch {
      // handled
    } finally {
      setEventsLoading(false);
    }
  }, [eventStatus, eventSeverity]);

  const loadRules = useCallback(async () => {
    setRulesLoading(true);
    try {
      const res = await queryAlertRules({ page: 1, perPage: 100 });
      setRules(res?.items || []);
    } catch {
      // handled
    } finally {
      setRulesLoading(false);
    }
  }, []);

  const loadChannels = useCallback(async () => {
    setChannelsLoading(true);
    try {
      const res = await queryAlertChannels({ page: 1, perPage: 100 });
      setChannels(res?.items || []);
    } catch {
      // handled
    } finally {
      setChannelsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadEvents();
  }, [loadEvents]);

  useEffect(() => {
    void loadRules();
    void loadChannels();
  }, [loadRules, loadChannels]);

  const handleAck = async (id: number) => {
    try {
      await ackAlertEvent(id);
      message.success(intl.formatMessage({ id: 'common.message.success' }));
      await loadEvents();
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    }
  };

  const openCreateRule = () => {
    setEditingRule(null);
    ruleForm.resetFields();
    ruleForm.setFieldsValue({
      rule_type: 'quota_threshold',
      severity: 'warning',
      cooldown_minutes: 30,
      condition_json: '{}',
      channel_ids: [],
      enabled: true
    });
    setRuleModalOpen(true);
  };

  const openEditRule = (record: AlertRuleItem) => {
    setEditingRule(record);
    ruleForm.setFieldsValue({
      ...record,
      condition_json: JSON.stringify(record.condition || {}, null, 2)
    });
    setRuleModalOpen(true);
  };

  const saveRule = async () => {
    const values = await ruleForm.validateFields();
    const parsedCondition = parseAlertJson(values.condition_json);
    if (!parsedCondition.ok) {
      message.error(
        intl.formatMessage({ id: 'enterprise.alerts.invalidJson' })
      );
      return;
    }
    const payload = {
      name: values.name,
      rule_type: values.rule_type,
      severity: values.severity,
      condition: parsedCondition.value || {},
      channel_ids: values.channel_ids || [],
      cooldown_minutes: values.cooldown_minutes,
      enabled: values.enabled
    };
    try {
      if (editingRule) {
        await updateAlertRule(editingRule.id, payload);
      } else {
        await createAlertRule(payload);
      }
      message.success(intl.formatMessage({ id: 'common.message.success' }));
      setRuleModalOpen(false);
      await loadRules();
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    }
  };

  const openCreateChannel = () => {
    setEditingChannel(null);
    channelForm.resetFields();
    channelForm.setFieldsValue({
      channel_type: 'webhook',
      config_json: '{}',
      secrets_json: '',
      enabled: true
    });
    setChannelModalOpen(true);
  };

  const openEditChannel = (record: AlertChannelItem) => {
    setEditingChannel(record);
    channelForm.setFieldsValue({
      name: record.name,
      channel_type: record.channel_type,
      config_json: JSON.stringify(record.config || {}, null, 2),
      secrets_json: '',
      enabled: record.enabled
    });
    setChannelModalOpen(true);
  };

  const saveChannel = async () => {
    const values = await channelForm.validateFields();
    const parsedConfig = parseAlertJson(values.config_json);
    const parsedSecrets = parseAlertJson(values.secrets_json, {
      allowEmpty: true
    });
    if (!parsedConfig.ok || !parsedSecrets.ok) {
      message.error(
        intl.formatMessage({ id: 'enterprise.alerts.invalidJson' })
      );
      return;
    }
    const payload = {
      name: values.name,
      channel_type: values.channel_type,
      config: parsedConfig.value || {},
      enabled: values.enabled,
      ...(parsedSecrets.value ? { secrets: parsedSecrets.value } : {})
    };
    try {
      if (editingChannel) {
        await updateAlertChannel(editingChannel.id, payload);
      } else {
        await createAlertChannel(payload);
      }
      message.success(intl.formatMessage({ id: 'common.message.success' }));
      setChannelModalOpen(false);
      await loadChannels();
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    }
  };

  const handleTestChannel = async (id: number) => {
    try {
      const res = await testAlertChannel(id);
      if (res?.ok) {
        message.success(
          res.detail || intl.formatMessage({ id: 'common.message.success' })
        );
      } else {
        message.error(
          res?.detail || intl.formatMessage({ id: 'common.message.failed' })
        );
      }
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    }
  };

  return (
    <div>
      <EditorHeader
        title={intl.formatMessage({ id: 'enterprise.settings.alerts' })}
        description={intl.formatMessage({
          id: 'enterprise.alerts.description'
        })}
      />
      <Divider className={styles.priorityDivider} />
      <Tabs
        className="ais-usage-tabs"
        items={[
          {
            key: 'events',
            label: `${intl.formatMessage({ id: 'enterprise.alerts.events' })} (${eventsTotal})`,
            children: (
              <Flex vertical gap={12}>
                <Flex justify="space-between" wrap gap={8}>
                  <Space>
                    <Select
                      allowClear
                      style={{ width: 150 }}
                      placeholder={intl.formatMessage({
                        id: 'common.table.status'
                      })}
                      value={eventStatus}
                      onChange={setEventStatus}
                      options={[
                        { value: 'firing', label: 'firing' },
                        { value: 'acknowledged', label: 'acknowledged' },
                        { value: 'resolved', label: 'resolved' }
                      ]}
                    />
                    <Select
                      allowClear
                      style={{ width: 140 }}
                      placeholder={intl.formatMessage({
                        id: 'enterprise.alerts.severity'
                      })}
                      value={eventSeverity}
                      onChange={setEventSeverity}
                      options={[
                        { value: 'info', label: 'info' },
                        { value: 'warning', label: 'warning' },
                        { value: 'critical', label: 'critical' }
                      ]}
                    />
                  </Space>
                  <Button
                    icon={<ReloadOutlined />}
                    onClick={() => void loadEvents()}
                  />
                </Flex>
                <SealTable
                  rowKey="id"
                  loading={eventsLoading}
                  dataSource={events}
                  scroll={{ x: true }}
                  columns={[
                    {
                      title: intl.formatMessage({
                        id: 'enterprise.alerts.severity'
                      }),
                      dataIndex: 'severity',
                      width: 110,
                      render: (v: string) => (
                        <StatusDot
                          statusValue={{
                            status:
                              v === 'critical'
                                ? 'error'
                                : v === 'warning'
                                  ? 'warning'
                                  : 'transitioning',
                            text: v
                          }}
                        />
                      )
                    },
                    {
                      title: intl.formatMessage({ id: 'common.table.name' }),
                      dataIndex: 'title'
                    },
                    {
                      title: intl.formatMessage({
                        id: 'enterprise.alerts.ruleType'
                      }),
                      dataIndex: 'rule_type',
                      render: (v: string) => <ThemeTag>{v}</ThemeTag>
                    },
                    {
                      title: intl.formatMessage({ id: 'common.table.status' }),
                      dataIndex: 'status',
                      width: 120
                    },
                    {
                      title: intl.formatMessage({ id: 'usage.events.col.time' }),
                      dataIndex: 'fired_at',
                      width: 170,
                      render: (v: string) =>
                        v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '-'
                    },
                    {
                      title: intl.formatMessage({
                        id: 'common.table.operation'
                      }),
                      dataIndex: 'operation',
                      key: 'op',
                      width: 100,
                      render: (_: any, r: AlertEventItem) =>
                        r.status === 'firing' ? (
                          <Button
                            size="small"
                            icon={<CheckOutlined />}
                            onClick={() => void handleAck(r.id)}
                          >
                            {intl.formatMessage({ id: 'enterprise.alerts.ack' })}
                          </Button>
                        ) : null
                    }
                  ]}
                />
              </Flex>
            )
          },
          {
            key: 'rules',
            label: intl.formatMessage({ id: 'enterprise.alerts.rules' }),
            children: (
              <Flex vertical gap={12}>
                <Flex justify="end" gap={8}>
                  <Button
                    icon={<ReloadOutlined />}
                    onClick={() => void loadRules()}
                  />
                  <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={openCreateRule}
                  >
                    {intl.formatMessage({ id: 'common.button.create' })}
                  </Button>
                </Flex>
                <SealTable
                  rowKey="id"
                  loading={rulesLoading}
                  dataSource={rules}
                  scroll={{ x: true }}
                  columns={[
                    {
                      title: intl.formatMessage({ id: 'common.table.name' }),
                      dataIndex: 'name'
                    },
                    {
                      title: intl.formatMessage({
                        id: 'enterprise.alerts.ruleType'
                      }),
                      dataIndex: 'rule_type',
                      render: (v: string) => <ThemeTag>{v}</ThemeTag>
                    },
                    {
                      title: intl.formatMessage({
                        id: 'enterprise.alerts.severity'
                      }),
                      dataIndex: 'severity'
                    },
                    {
                      title: intl.formatMessage({
                        id: 'enterprise.alerts.cooldown'
                      }),
                      dataIndex: 'cooldown_minutes',
                      render: (v: number) => `${v}m`
                    },
                    {
                      title: intl.formatMessage({
                        id: 'common.status.enabled'
                      }),
                      dataIndex: 'enabled',
                      render: (v: boolean) => (
                        <StatusDot
                          statusValue={{
                            status: v ? 'success' : 'inactive',
                            text: intl.formatMessage({
                              id: v
                                ? 'common.status.enabled'
                                : 'common.status.disabled'
                            })
                          }}
                        />
                      )
                    },
                    {
                      title: intl.formatMessage({
                        id: 'common.table.operation'
                      }),
                      dataIndex: 'operation',
                      key: 'op',
                      width: 100,
                      render: (_: any, r: AlertRuleItem) => (
                        <Space size={4}>
                          <Button
                            type="text"
                            size="small"
                            icon={icons.EditOutlined}
                            onClick={() => openEditRule(r)}
                          />
                          <Popconfirm
                            title={intl.formatMessage({
                              id: 'common.button.delete'
                            })}
                            onConfirm={() =>
                              void deleteAlertRule(r.id).then(loadRules)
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
              </Flex>
            )
          },
          {
            key: 'channels',
            label: intl.formatMessage({ id: 'enterprise.alerts.channels' }),
            children: (
              <Flex vertical gap={12}>
                <Flex justify="end" gap={8}>
                  <Button
                    icon={<ReloadOutlined />}
                    onClick={() => void loadChannels()}
                  />
                  <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={openCreateChannel}
                  >
                    {intl.formatMessage({ id: 'common.button.create' })}
                  </Button>
                </Flex>
                <SealTable
                  rowKey="id"
                  loading={channelsLoading}
                  dataSource={channels}
                  scroll={{ x: true }}
                  columns={[
                    {
                      title: intl.formatMessage({ id: 'common.table.name' }),
                      dataIndex: 'name'
                    },
                    {
                      title: intl.formatMessage({ id: 'common.table.type' }),
                      dataIndex: 'channel_type',
                      render: (v: string) => <ThemeTag>{v}</ThemeTag>
                    },
                    {
                      title: intl.formatMessage({
                        id: 'common.status.enabled'
                      }),
                      dataIndex: 'enabled',
                      render: (v: boolean) => (
                        <StatusDot
                          statusValue={{
                            status: v ? 'success' : 'inactive',
                            text: intl.formatMessage({
                              id: v
                                ? 'common.status.enabled'
                                : 'common.status.disabled'
                            })
                          }}
                        />
                      )
                    },
                    {
                      title: intl.formatMessage({
                        id: 'common.table.operation'
                      }),
                      dataIndex: 'operation',
                      key: 'op',
                      width: 150,
                      render: (_: any, r: AlertChannelItem) => (
                        <Space size={4}>
                          <Button
                            type="text"
                            size="small"
                            icon={<SendOutlined />}
                            onClick={() => void handleTestChannel(r.id)}
                          />
                          <Button
                            type="text"
                            size="small"
                            icon={icons.EditOutlined}
                            onClick={() => openEditChannel(r)}
                          />
                          <Popconfirm
                            title={intl.formatMessage({
                              id: 'common.button.delete'
                            })}
                            onConfirm={() =>
                              void deleteAlertChannel(r.id).then(loadChannels)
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
              </Flex>
            )
          }
        ]}
      />

      <Modal
        open={ruleModalOpen}
        title={intl.formatMessage({
          id: editingRule ? 'common.button.edit' : 'common.button.create'
        })}
        onOk={() => void saveRule()}
        onCancel={() => setRuleModalOpen(false)}
        destroyOnHidden
      >
        <Form form={ruleForm} layout="vertical">
          <Form.Item
            name="name"
            label={intl.formatMessage({ id: 'common.table.name' })}
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="rule_type"
            label={intl.formatMessage({ id: 'enterprise.alerts.ruleType' })}
            rules={[{ required: true }]}
          >
            <Select options={RULE_TYPES.map((t) => ({ value: t, label: t }))} />
          </Form.Item>
          <Form.Item
            name="severity"
            label={intl.formatMessage({ id: 'enterprise.alerts.severity' })}
            rules={[{ required: true }]}
          >
            <Select
              options={[
                { value: 'info', label: 'info' },
                { value: 'warning', label: 'warning' },
                { value: 'critical', label: 'critical' }
              ]}
            />
          </Form.Item>
          <Form.Item
            name="channel_ids"
            label={intl.formatMessage({ id: 'enterprise.alerts.channels' })}
          >
            <Select
              mode="multiple"
              options={channels.map((c) => ({ value: c.id, label: c.name }))}
            />
          </Form.Item>
          <Form.Item
            name="cooldown_minutes"
            label={intl.formatMessage({ id: 'enterprise.alerts.cooldown' })}
          >
            <InputNumber min={1} max={1440} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="condition_json"
            label={intl.formatMessage({ id: 'enterprise.alerts.condition' })}
          >
            <Input.TextArea rows={3} style={{ fontFamily: 'monospace' }} />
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

      <Modal
        open={channelModalOpen}
        title={intl.formatMessage({
          id: editingChannel ? 'common.button.edit' : 'common.button.create'
        })}
        onOk={() => void saveChannel()}
        onCancel={() => setChannelModalOpen(false)}
        destroyOnHidden
      >
        <Form form={channelForm} layout="vertical">
          <Form.Item
            name="name"
            label={intl.formatMessage({ id: 'common.table.name' })}
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="channel_type"
            label={intl.formatMessage({ id: 'common.table.type' })}
            rules={[{ required: true }]}
          >
            <Select
              options={CHANNEL_TYPES.map((t) => ({ value: t, label: t }))}
            />
          </Form.Item>
          <Form.Item
            name="config_json"
            label={intl.formatMessage({ id: 'enterprise.alerts.config' })}
          >
            <Input.TextArea rows={4} style={{ fontFamily: 'monospace' }} />
          </Form.Item>
          <Form.Item
            name="secrets_json"
            label={intl.formatMessage({ id: 'enterprise.alerts.secrets' })}
          >
            <Input.TextArea
              rows={2}
              placeholder='{"token": "..."}'
              style={{ fontFamily: 'monospace' }}
            />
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
    </div>
  );
};

export default AlertsSettings;
