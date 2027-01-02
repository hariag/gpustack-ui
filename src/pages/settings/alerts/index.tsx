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
  BellOutlined,
  CheckOutlined,
  FilterOutlined,
  NotificationOutlined,
  PlusOutlined,
  ProfileOutlined,
  ReloadOutlined,
  SendOutlined
} from '@ant-design/icons';
import {
  AutoTooltip,
  NoResult,
  Table as SealTable,
  StatusDot,
  ThemeTag,
  icons
} from '@tokenflash/core-ui';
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
import css from './alerts.module.less';
import { alertLabels } from './presentation';

const EMPTY_HEIGHT = 252;
const SEVERITIES = ['info', 'warning', 'critical'];
type Pane = 'events' | 'rules' | 'channels';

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
  const labels = alertLabels(intl.locale);
  const cjk = /^(zh|ja|ko)/.test(intl.locale);
  const refresh = intl.formatMessage({ id: 'common.button.refresh' });
  const [activeKey, setActiveKey] = useState('events');
  const [failed, setFailed] = useState({
    events: false,
    rules: false,
    channels: false
  });
  const eventsRequest = React.useRef(0);

  const [events, setEvents] = useState<AlertEventItem[]>([]);
  const [eventsTotal, setEventsTotal] = useState(0);
  const [eventStatus, setEventStatus] = useState<string | undefined>();
  const [eventSeverity, setEventSeverity] = useState<string | undefined>();
  const [eventsLoading, setEventsLoading] = useState(true);

  const [rules, setRules] = useState<AlertRuleItem[]>([]);
  const [rulesLoading, setRulesLoading] = useState(true);
  const [ruleModalOpen, setRuleModalOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<AlertRuleItem | null>(null);
  const [ruleForm] = Form.useForm();

  const [channels, setChannels] = useState<AlertChannelItem[]>([]);
  const [channelsLoading, setChannelsLoading] = useState(true);
  const [channelModalOpen, setChannelModalOpen] = useState(false);
  const [editingChannel, setEditingChannel] = useState<AlertChannelItem | null>(
    null
  );
  const [channelForm] = Form.useForm();

  const loadEvents = useCallback(async () => {
    const request = ++eventsRequest.current;
    setEventsLoading(true);
    try {
      const res = await queryAlertEvents({
        page: 1,
        perPage: 50,
        ...(eventStatus ? { status: eventStatus } : {}),
        ...(eventSeverity ? { severity: eventSeverity } : {})
      });
      if (request !== eventsRequest.current) return;
      setFailed((prev) => ({ ...prev, events: false }));
      setEvents(res?.items || []);
      setEventsTotal(res?.pagination?.total || 0);
    } catch {
      if (request !== eventsRequest.current) return;
      setEvents([]);
      setEventsTotal(0);
      setFailed((prev) => ({ ...prev, events: true }));
    } finally {
      if (request === eventsRequest.current) setEventsLoading(false);
    }
  }, [eventStatus, eventSeverity]);

  const loadRules = useCallback(async () => {
    setRulesLoading(true);
    try {
      const res = await queryAlertRules({ page: 1, perPage: 100 });
      setFailed((prev) => ({ ...prev, rules: false }));
      setRules(res?.items || []);
    } catch {
      setFailed((prev) => ({ ...prev, rules: true }));
    } finally {
      setRulesLoading(false);
    }
  }, []);

  const loadChannels = useCallback(async () => {
    setChannelsLoading(true);
    try {
      const res = await queryAlertChannels({ page: 1, perPage: 100 });
      setFailed((prev) => ({ ...prev, channels: false }));
      setChannels(res?.items || []);
    } catch {
      setFailed((prev) => ({ ...prev, channels: true }));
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

  const renderSeverity = (severity: string) => (
    <StatusDot
      statusValue={{
        status:
          severity === 'critical'
            ? 'error'
            : severity === 'warning'
              ? 'warning'
              : 'transitioning',
        text: labels.value(severity)
      }}
    />
  );
  const renderName = (value: string) => (
    <AutoTooltip ghost>{value || '—'}</AutoTooltip>
  );
  const renderType = (value: string) => (
    <ThemeTag opacity={1} style={{ maxWidth: '100%' }}>
      <AutoTooltip ghost>{labels.value(value)}</AutoTooltip>
    </ThemeTag>
  );

  const emptyState = (pane: Pane) => {
    const loading = {
      events: eventsLoading,
      rules: rulesLoading,
      channels: channelsLoading
    }[pane];
    const reload = {
      events: loadEvents,
      rules: loadRules,
      channels: loadChannels
    }[pane];
    const filtered = pane === 'events' && (eventStatus || eventSeverity);
    const title = {
      events: labels.events,
      rules: labels.rules,
      channels: labels.channels
    }[pane];
    const help = {
      events: labels.eventsHelp,
      rules: labels.rulesHelp,
      channels: labels.channelsHelp
    }[pane];
    const image = {
      events: <BellOutlined />,
      rules: <ProfileOutlined />,
      channels: <NotificationOutlined />
    }[pane];
    const resetFilters = () => {
      setEventSeverity(undefined);
      setEventStatus(undefined);
    };
    const action = failed[pane]
      ? {
          buttonText: intl.formatMessage({ id: 'common.button.retry' }),
          buttonIcon: <ReloadOutlined />,
          onClick: reload
        }
      : filtered
        ? { buttonText: labels.clear, buttonIcon: null, onClick: resetFilters }
        : pane === 'events'
          ? {
              buttonText: labels.viewRules,
              buttonIcon: null,
              onClick: () => setActiveKey('rules')
            }
          : {};
    return (
      <NoResult
        minHeight={EMPTY_HEIGHT}
        loadend={!loading}
        loading={loading}
        image={
          failed[pane] ? (
            <ReloadOutlined />
          ) : filtered ? (
            <FilterOutlined />
          ) : (
            image
          )
        }
        title={
          failed[pane] ? labels.loadFailed : filtered ? labels.filtered : title
        }
        subTitle={failed[pane] || filtered ? undefined : help}
        {...action}
      />
    );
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
        className={`ais-usage-tabs ${css.tabs}`}
        activeKey={activeKey}
        onChange={setActiveKey}
        items={[
          {
            key: 'events',
            label: `${intl.formatMessage({ id: 'enterprise.alerts.events' })} (${eventsTotal})`,
            children: (
              <Flex vertical gap={12}>
                <Flex justify="space-between" wrap gap={8}>
                  <Space wrap>
                    <Select
                      allowClear
                      style={{ width: cjk ? 146 : 182 }}
                      placeholder={intl.formatMessage({
                        id: 'common.table.status'
                      })}
                      value={eventStatus}
                      onChange={setEventStatus}
                      options={labels.options([
                        'firing',
                        'acknowledged',
                        'resolved'
                      ])}
                    />
                    <Select
                      allowClear
                      style={{ width: cjk ? 138 : 158 }}
                      placeholder={intl.formatMessage({
                        id: 'enterprise.alerts.severity'
                      })}
                      value={eventSeverity}
                      onChange={setEventSeverity}
                      options={labels.options(SEVERITIES)}
                    />
                  </Space>
                  <Button
                    aria-label={refresh}
                    title={refresh}
                    loading={eventsLoading}
                    icon={<ReloadOutlined />}
                    onClick={() => void loadEvents()}
                  />
                </Flex>
                <SealTable
                  rowKey="id"
                  loading={eventsLoading}
                  dataSource={events}
                  emptyMinHeight={EMPTY_HEIGHT}
                  empty={emptyState('events')}
                  scroll={{ x: true }}
                  columns={[
                    {
                      title: intl.formatMessage({
                        id: 'enterprise.alerts.severity'
                      }),
                      dataIndex: 'severity',
                      minWidth: cjk ? 75 : 112,
                      render: renderSeverity
                    },
                    {
                      title: intl.formatMessage({ id: 'common.table.name' }),
                      dataIndex: 'title',
                      minWidth: 122,
                      render: renderName
                    },
                    {
                      title: intl.formatMessage({
                        id: 'enterprise.alerts.ruleType'
                      }),
                      dataIndex: 'rule_type',
                      minWidth: cjk ? 122 : 169,
                      render: renderType
                    },
                    {
                      title: intl.formatMessage({ id: 'common.table.status' }),
                      dataIndex: 'status',
                      minWidth: cjk ? 78 : 136,
                      render: (status: string) => labels.value(status)
                    },
                    {
                      title: intl.formatMessage({
                        id: 'usage.events.col.time'
                      }),
                      dataIndex: 'fired_at',
                      minWidth: 184,
                      render: (v: string) => (
                        <span className={css.timestamp}>
                          {v && dayjs(v).isValid()
                            ? dayjs(v).format('YYYY-MM-DD HH:mm:ss')
                            : '—'}
                        </span>
                      )
                    },
                    {
                      title: intl.formatMessage({
                        id: 'common.table.operation'
                      }),
                      dataIndex: 'operation',
                      key: 'op',
                      width: cjk ? 94 : 114,
                      render: (_: any, r: AlertEventItem) =>
                        r.status === 'firing' ? (
                          <Button
                            size="small"
                            icon={<CheckOutlined />}
                            onClick={() => void handleAck(r.id)}
                          >
                            {intl.formatMessage({
                              id: 'enterprise.alerts.ack'
                            })}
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
                    aria-label={refresh}
                    title={refresh}
                    loading={rulesLoading}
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
                  emptyMinHeight={EMPTY_HEIGHT}
                  empty={emptyState('rules')}
                  scroll={{ x: true }}
                  columns={[
                    {
                      title: intl.formatMessage({ id: 'common.table.name' }),
                      dataIndex: 'name',
                      minWidth: 140,
                      render: renderName
                    },
                    {
                      title: intl.formatMessage({
                        id: 'enterprise.alerts.ruleType'
                      }),
                      dataIndex: 'rule_type',
                      minWidth: cjk ? 136 : 169,
                      render: renderType
                    },
                    {
                      title: intl.formatMessage({
                        id: 'enterprise.alerts.severity'
                      }),
                      dataIndex: 'severity',
                      minWidth: cjk ? 88 : 112,
                      render: renderSeverity
                    },
                    {
                      title: intl.formatMessage({
                        id: 'enterprise.alerts.cooldown'
                      }),
                      dataIndex: 'cooldown_minutes',
                      minWidth: cjk ? 100 : 120,
                      render: (v: number) => v + labels.minute
                    },
                    {
                      title: intl.formatMessage({
                        id: 'common.status.enabled'
                      }),
                      dataIndex: 'enabled',
                      minWidth: cjk ? 93 : 114,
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
                            aria-label={intl.formatMessage({
                              id: 'common.button.edit'
                            })}
                            title={intl.formatMessage({
                              id: 'common.button.edit'
                            })}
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
                    aria-label={refresh}
                    title={refresh}
                    loading={channelsLoading}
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
                  emptyMinHeight={EMPTY_HEIGHT}
                  empty={emptyState('channels')}
                  scroll={{ x: true }}
                  columns={[
                    {
                      title: intl.formatMessage({ id: 'common.table.name' }),
                      dataIndex: 'name',
                      minWidth: 140,
                      render: renderName
                    },
                    {
                      title: intl.formatMessage({ id: 'common.table.type' }),
                      dataIndex: 'channel_type',
                      minWidth: cjk ? 136 : 169,
                      render: renderType
                    },
                    {
                      title: intl.formatMessage({
                        id: 'common.status.enabled'
                      }),
                      dataIndex: 'enabled',
                      minWidth: cjk ? 93 : 114,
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
                            aria-label={labels.test}
                            title={labels.test}
                            icon={<SendOutlined />}
                            onClick={() => void handleTestChannel(r.id)}
                          />
                          <Button
                            type="text"
                            size="small"
                            aria-label={intl.formatMessage({
                              id: 'common.button.edit'
                            })}
                            title={intl.formatMessage({
                              id: 'common.button.edit'
                            })}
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
            <Select options={labels.options(RULE_TYPES)} />
          </Form.Item>
          <Form.Item
            name="severity"
            label={intl.formatMessage({ id: 'enterprise.alerts.severity' })}
            rules={[{ required: true }]}
          >
            <Select options={labels.options(SEVERITIES)} />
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
            <Select options={labels.options(CHANNEL_TYPES)} />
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
