import { capabilitiesAtom } from '@/atoms/capabilities';
import {
  ackAlertEvent,
  queryAlertEvents,
  type AlertEventItem
} from '@/services/enterprise/apis';
import { CheckOutlined } from '@ant-design/icons';
import { IconFont, StatusDot, ThemeTag } from '@gpustack/core-ui';
import { history, useAccess, useIntl } from '@umijs/max';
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
import React, { useCallback, useEffect, useState } from 'react';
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

const AlertBell: React.FC = () => {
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

  const loadFiring = useCallback(async () => {
    if (!canReadAlerts) return;
    try {
      const res = await queryAlertEvents(
        {
          page: 1,
          perPage: 10,
          status: 'firing'
        },
        { skipErrorHandler: true }
      );
      setEvents(res?.items || []);
      setTotal(res?.pagination?.total || 0);
    } catch {
      // Non-critical background poll.
    }
  }, [canReadAlerts]);

  useEffect(() => {
    if (!canReadAlerts) return;
    void loadFiring();
    const timer = window.setInterval(() => void loadFiring(), POLL_INTERVAL_MS);
    return () => window.clearInterval(timer);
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
      onOpenChange={setOpen}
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
            {intl.formatMessage({ id: 'enterprise.alerts.viewAll' })}
          </Button>
        </Flex>
      }
      content={
        <div style={{ width: 340, maxHeight: 360, overflowY: 'auto' }}>
          {events.length === 0 ? (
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
                      <Typography.Text type="secondary" style={{ fontSize: 12 }}>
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
      <Badge count={total} size="small" overflowCount={99} offset={[-4, 4]}>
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
