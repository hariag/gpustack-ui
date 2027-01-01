import { capabilitiesAtom } from '@/atoms/capabilities';
import { routes, type HostAlert, type Kind } from '@/pages/resources/host/host';
import {
  ackAlertEvent,
  queryAlertEvents,
  type AlertEventItem
} from '@/services/enterprise/apis';
import { tenantScopeAtom } from '@/tenant/atoms';
import { CheckOutlined } from '@ant-design/icons';
import { IconFont, StatusDot } from '@tokenflash/core-ui';
import { history, request, useAccess, useIntl } from '@umijs/max';
import {
  App,
  Badge,
  Button,
  Empty,
  Flex,
  List,
  Popover,
  Typography
} from 'antd';
import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

const POLL_INTERVAL_MS = 60_000;

const BellButton = styled.button`
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background-color: var(--ant-color-bg-container);
  color: var(--ant-color-text-secondary);
  transition: background-color 0.2s;

  &:hover {
    background-color: var(--ant-control-item-bg-hover);
  }

  &:focus-visible {
    outline: 2px solid var(--ant-color-primary);
    outline-offset: 2px;
  }
`;

const severityStatus = (severity: string) =>
  severity === 'critical'
    ? 'error'
    : severity === 'warning'
      ? 'warning'
      : 'transitioning';

type HostIncident = HostAlert & {
  worker_id: number;
  worker_name: string;
  resource: Kind | 'host';
};
interface HostSummary {
  status: 'online' | 'empty' | 'unconfigured' | 'partial' | 'unavailable';
  items: HostIncident[];
  total: number;
}
const loadHostAlerts = () =>
  request<HostSummary>('/host-alerts', {
    method: 'GET',
    skipErrorHandler: true
  });

const AlertBell: React.FC = () => {
  const scope = useAtomValue(tenantScopeAtom);
  return <ScopedAlertBell key={JSON.stringify(scope)} />;
};

const ScopedAlertBell: React.FC = () => {
  const intl = useIntl();
  const access = useAccess();
  const { message } = App.useApp();
  const capabilities = useAtomValue(capabilitiesAtom);
  const canReadAlerts = !!(
    capabilities?.alerts &&
    (access.canSeeAdmin || access.canSeeOrgAdmin || access.canManageCurrentOrg)
  );
  const [events, setEvents] = useState<AlertEventItem[]>([]);
  const [total, setTotal] = useState(0);
  const [open, setOpen] = useState(false);
  const [host, setHost] = useState<HostSummary>();
  const [unavailable, setUnavailable] = useState(false);
  const requestId = useRef(0);
  const word = (cn: string, en: string) =>
    intl.locale.startsWith('zh') ? cn : en;
  const hostMessage = () => {
    switch (host?.status) {
      case 'online':
        return host.total
          ? ''
          : word('当前没有节点告警', 'No active node alerts');
      case 'partial':
        return word('部分节点缺少采集数据', 'Some nodes lack telemetry');
      case 'unconfigured':
        return word('暂未接入主机采集', 'No host data source configured');
      case 'empty':
        return word('当前范围没有纳管节点', 'No managed nodes in this scope');
      case 'unavailable':
        return word('节点告警暂不可用', 'Node alerts unavailable');
      default:
        return word('正在获取节点告警…', 'Loading node alerts…');
    }
  };

  const loadFiring = useCallback(async () => {
    if (!canReadAlerts) return;
    const revision = ++requestId.current;
    const [central, nodes] = await Promise.allSettled([
      queryAlertEvents(
        { page: 1, perPage: 10, status: 'firing' },
        { skipErrorHandler: true }
      ),
      loadHostAlerts()
    ]);
    if (requestId.current !== revision) return;
    const res = central.status === 'fulfilled' ? central.value : undefined;
    setUnavailable(!res);
    setEvents(res?.items || []);
    setTotal(res?.pagination?.total || 0);
    setHost(
      nodes.status === 'fulfilled' && nodes.value
        ? nodes.value
        : { status: 'unavailable', total: 0, items: [] }
    );
  }, [canReadAlerts]);

  useEffect(() => {
    if (!canReadAlerts) return;
    void loadFiring();
    const timer = window.setInterval(() => void loadFiring(), POLL_INTERVAL_MS);
    return () => {
      ++requestId.current;
      window.clearInterval(timer);
    };
  }, [canReadAlerts, loadFiring]);

  if (!canReadAlerts) {
    return null;
  }

  const handleAck = async (id: number) => {
    try {
      await ackAlertEvent(id);
      message.success(intl.formatMessage({ id: 'common.message.success' }));
      await loadFiring();
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    }
  };

  return (
    <Popover
      trigger="click"
      placement="bottomRight"
      open={open}
      onOpenChange={(visible) => {
        setOpen(visible);
        if (visible) void loadFiring();
      }}
      title={
        <Flex justify="space-between" align="center" gap={12}>
          <span>{intl.formatMessage({ id: 'enterprise.alerts.firing' })}</span>
          <Button
            type="link"
            size="small"
            onClick={() => {
              setOpen(false);
              history.push('/settings?active_tab=alerts');
            }}
          >
            {word('通知设置', 'Alert settings')}
          </Button>
        </Flex>
      }
      content={
        <div
          style={{
            width: 392,
            maxWidth: '78vw',
            maxHeight: '60vh',
            overflowY: 'auto',
            paddingRight: 4
          }}
        >
          <Flex
            vertical
            gap={6}
            style={{
              paddingBlock: '8px 14px',
              borderBottom: '1px solid var(--ant-color-split)',
              marginBottom: 12
            }}
          >
            <Typography.Text strong>
              {word('节点告警', 'Node alerts')}
              {host?.total ? ' · ' + host.total : ''}
            </Typography.Text>
            {hostMessage() && (
              <Typography.Text type="secondary">
                {hostMessage()}
              </Typography.Text>
            )}
            {host?.items.map((item) => {
              const dest =
                routes[item.resource === 'host' ? 'cpu' : item.resource];
              return (
                <Flex
                  align="center"
                  key={JSON.stringify([item.worker_id, item.name, item.item])}
                  justify="space-between"
                  gap={12}
                  style={{ paddingBlock: 5 }}
                >
                  <div style={{ minWidth: 0 }}>
                    <StatusDot
                      statusValue={{
                        status: severityStatus(item.severity),
                        text: intl.formatMessage({ id: 'host.' + item.name })
                      }}
                    />
                    <Typography.Text
                      ellipsis={{ tooltip: true }}
                      type="secondary"
                      style={{ display: 'block', fontSize: 12, maxWidth: 276 }}
                    >
                      {item.worker_name}
                      {item.item ? ' · ' + item.item : ''}
                    </Typography.Text>
                  </div>
                  <Button
                    type="link"
                    size="small"
                    onClick={() => {
                      setOpen(false);
                      history.push(
                        '/resources/' + dest + '?worker_id=' + item.worker_id
                      );
                    }}
                  >
                    {word('查看节点', 'View node')}
                  </Button>
                </Flex>
              );
            })}
            {Boolean(host?.items.length) && (
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                {word(
                  '节点告警来自实时监控，集中通知由下方规则单独配置。',
                  'Node alerts are live. Notification rules are configured separately.'
                )}
              </Typography.Text>
            )}
            {(host?.total || 0) > 100 && (
              <Typography.Text type="secondary">
                {word('仅显示前 100 条', 'Showing the first 100')}
              </Typography.Text>
            )}
          </Flex>
          <Typography.Text strong>
            {word('集中告警', 'Notification rules')}
            {total ? ' · ' + total : ''}
          </Typography.Text>
          {unavailable ? (
            <div>{word('集中告警暂不可用', 'Alert service unavailable')}</div>
          ) : events.length === 0 ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={intl.formatMessage({
                id: 'enterprise.alerts.noFiring'
              })}
            />
          ) : (
            <List
              size="small"
              dataSource={events}
              renderItem={(item) => (
                <List.Item
                  actions={[
                    <Button
                      key="ack"
                      type="text"
                      size="small"
                      icon={<CheckOutlined />}
                      onClick={() => void handleAck(item.id)}
                    >
                      {intl.formatMessage({ id: 'enterprise.alerts.ack' })}
                    </Button>
                  ]}
                >
                  <List.Item.Meta
                    title={
                      <Flex gap={6} align="center">
                        <StatusDot
                          statusValue={{
                            status: severityStatus(item.severity),
                            text: item.severity
                          }}
                        />
                        <Typography.Text ellipsis>{item.title}</Typography.Text>
                      </Flex>
                    }
                    description={
                      <Typography.Text
                        type="secondary"
                        style={{ fontSize: 12 }}
                      >
                        {dayjs(item.fired_at).format('MM-DD HH:mm')} ·{' '}
                        {item.message}
                      </Typography.Text>
                    }
                  />
                </List.Item>
              )}
            />
          )}
        </div>
      }
    >
      <Badge
        count={total + (host?.total || 0)}
        size="small"
        overflowCount={99}
        offset={[-4, 4]}
      >
        <BellButton
          type="button"
          title={intl.formatMessage({ id: 'enterprise.settings.alerts' })}
          aria-label={intl.formatMessage({ id: 'enterprise.settings.alerts' })}
        >
          <IconFont type="icon-monitor-02" className="font-size-16" />
        </BellButton>
      </Badge>
    </Popover>
  );
};

export default AlertBell;
