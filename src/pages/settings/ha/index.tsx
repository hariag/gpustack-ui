import {
  queryHAStatus,
  stepDownHALeader,
  type HAStatus,
  type ServerReplicaInfo
} from '@/services/enterprise/apis';
import { ReloadOutlined, SwapOutlined } from '@ant-design/icons';
import {
  CardWrapper,
  Table as SealTable,
  StatusDot,
  ThemeTag
} from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import {
  App,
  Button,
  Col,
  Divider,
  Flex,
  Popconfirm,
  Row,
  Statistic,
  Typography
} from 'antd';
import dayjs from 'dayjs';
import React, { useCallback, useEffect, useState } from 'react';
import { EditorHeader, useEditorStyles } from '../components/editor-layout';
import { formatLeaseCountdown } from '../enterprise-utils';

const HASettings: React.FC = () => {
  const { styles } = useEditorStyles();
  const intl = useIntl();
  const { message } = App.useApp();
  const [status, setStatus] = useState<HAStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [steppingDown, setSteppingDown] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  const loadStatus = useCallback(async () => {
    setLoading(true);
    try {
      const res = await queryHAStatus();
      setStatus(res);
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setLoading(false);
    }
  }, [intl, message]);

  useEffect(() => {
    void loadStatus();
    const poll = window.setInterval(() => void loadStatus(), 15_000);
    const tick = window.setInterval(() => setNow(Date.now()), 1_000);
    return () => {
      window.clearInterval(poll);
      window.clearInterval(tick);
    };
  }, [loadStatus]);

  const handleStepDown = async () => {
    setSteppingDown(true);
    try {
      await stepDownHALeader();
      message.success(intl.formatMessage({ id: 'enterprise.ha.steppedDown' }));
      await loadStatus();
    } catch (err: any) {
      message.error(
        err?.message || intl.formatMessage({ id: 'common.message.failed' })
      );
    } finally {
      setSteppingDown(false);
    }
  };

  return (
    <div>
      <EditorHeader
        title={intl.formatMessage({ id: 'enterprise.settings.ha' })}
        description={intl.formatMessage({ id: 'enterprise.ha.description' })}
      >
        <Flex gap={8}>
          <Button
            icon={<ReloadOutlined />}
            loading={loading}
            onClick={() => void loadStatus()}
          />
          {status?.is_distributed && status?.leader && (
            <Popconfirm
              title={intl.formatMessage({ id: 'enterprise.ha.stepDownConfirm' })}
              onConfirm={() => void handleStepDown()}
            >
              <Button danger icon={<SwapOutlined />} loading={steppingDown}>
                {intl.formatMessage({ id: 'enterprise.ha.stepDown' })}
              </Button>
            </Popconfirm>
          )}
        </Flex>
      </EditorHeader>
      <Divider className={styles.priorityDivider} />

      <Flex vertical gap={16}>
        <Row gutter={[12, 12]}>
          <Col xs={24} sm={12} lg={6}>
            <CardWrapper style={{ padding: 16 }}>
              <Statistic
                title={intl.formatMessage({ id: 'enterprise.ha.mode' })}
                value={status?.mode || '-'}
              />
            </CardWrapper>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <CardWrapper style={{ padding: 16 }}>
              <Statistic
                title={intl.formatMessage({ id: 'enterprise.ha.coordinator' })}
                value={status?.coordinator || '-'}
              />
            </CardWrapper>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <CardWrapper style={{ padding: 16 }}>
              <Statistic
                title={intl.formatMessage({ id: 'enterprise.ha.leader' })}
                value={status?.leader?.hostname || '-'}
                suffix={
                  status?.leader ? (
                    <ThemeTag style={{ marginInlineStart: 8 }}>
                      T{status.leader.term}
                    </ThemeTag>
                  ) : undefined
                }
              />
            </CardWrapper>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <CardWrapper style={{ padding: 16 }}>
              <Statistic
                title={intl.formatMessage({
                  id: 'enterprise.ha.leaseRemaining'
                })}
                value={formatLeaseCountdown(status?.leader?.expires_at, now)}
              />
            </CardWrapper>
          </Col>
        </Row>

        <CardWrapper style={{ padding: 20 }}>
          <Typography.Text
            strong
            style={{ display: 'block', marginBottom: 12 }}
          >
            {intl.formatMessage({ id: 'enterprise.ha.replicas' })}
          </Typography.Text>
          <SealTable
            rowKey="instance_id"
            loading={loading}
            dataSource={status?.replicas || []}
            pagination={{ hideOnSinglePage: true, pageSize: 100 }}
            scroll={{ x: true }}
            columns={[
              {
                title: intl.formatMessage({ id: 'enterprise.ha.instanceId' }),
                dataIndex: 'instance_id',
                render: (v: string) => (
                  <Typography.Text code>
                    {v}
                    {v === status?.instance_id ? ' (self)' : ''}
                  </Typography.Text>
                )
              },
              {
                title: intl.formatMessage({ id: 'enterprise.ha.hostname' }),
                dataIndex: 'hostname'
              },
              {
                title: intl.formatMessage({ id: 'enterprise.ha.role' }),
                dataIndex: 'role',
                render: (v: string) => (
                  <ThemeTag color={v === 'leader' ? 'blue' : 'default'}>
                    {v}
                  </ThemeTag>
                )
              },
              {
                title: intl.formatMessage({ id: 'common.table.status' }),
                dataIndex: 'status',
                render: (v: string) => (
                  <StatusDot
                    statusValue={{
                      status: v === 'online' ? 'success' : 'warning',
                      text: v
                    }}
                  />
                )
              },
              {
                title: 'DB Ready',
                dataIndex: 'db_ready',
                render: (v: boolean) => (
                  <StatusDot
                    statusValue={{
                      status: v ? 'success' : 'error',
                      text: v ? 'Yes' : 'No'
                    }}
                  />
                )
              },
              {
                title: intl.formatMessage({ id: 'enterprise.ha.version' }),
                dataIndex: 'version'
              },
              {
                title: intl.formatMessage({ id: 'enterprise.ha.lastHeartbeat' }),
                dataIndex: 'last_heartbeat_at',
                render: (v: string) =>
                  v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '-'
              }
            ]}
          />
        </CardWrapper>
      </Flex>
    </div>
  );
};

export default HASettings;
