import {
  queryHAStatus,
  stepDownHALeader,
  type HAStatus,
  type ServerReplicaInfo
} from '@/services/enterprise/apis';
import {
  InfoCircleOutlined,
  ReloadOutlined,
  SwapOutlined
} from '@ant-design/icons';
import {
  AutoTooltip,
  Table as SealTable,
  StatusDot,
  ThemeTag
} from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { App, Button, Divider, Empty, Flex, Popconfirm } from 'antd';
import dayjs from 'dayjs';
import React, { useCallback, useEffect, useState } from 'react';
import { EditorHeader, useEditorStyles } from '../components/editor-layout';
import { formatLeaseCountdown } from '../enterprise-utils';
import css from './ha.module.less';
import { describeHA, haLabels } from './presentation';

function LeaseRemaining({ expiresAt }: { expiresAt?: string }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!expiresAt) return;
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1_000);
    return () => window.clearInterval(timer);
  }, [expiresAt]);
  return <>{formatLeaseCountdown(expiresAt, now)}</>;
}

const HASettings: React.FC = () => {
  const { styles } = useEditorStyles();
  const intl = useIntl();
  const { message } = App.useApp();
  const [status, setStatus] = useState<HAStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [steppingDown, setSteppingDown] = useState(false);
  const labels = haLabels(intl.locale);
  const summary = status && describeHA(status, labels);
  const refresh = intl.formatMessage({ id: 'common.button.refresh' });
  const cjk = /^(zh|ja|ko)/.test(intl.locale);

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
    return () => {
      window.clearInterval(poll);
    };
  }, [loadStatus]);

  const handleStepDown = async () => {
    setSteppingDown(true);
    try {
      await stepDownHALeader();
      message.success(labels.requested);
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
        description={labels.description}
      >
        <Flex gap={8}>
          <Button
            aria-label={refresh}
            title={refresh}
            icon={<ReloadOutlined />}
            loading={loading}
            onClick={() => void loadStatus()}
          />
          {status?.is_distributed && status?.leader && (
            <Popconfirm
              title={labels.confirm}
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

      <dl className={css.summary}>
        <div className={css.metric}>
          <dt>{intl.formatMessage({ id: 'enterprise.ha.mode' })}</dt>
          <dd>
            <AutoTooltip ghost>{summary?.mode || '—'}</AutoTooltip>
          </dd>
        </div>
        <div className={css.metric}>
          <dt>{intl.formatMessage({ id: 'enterprise.ha.coordinator' })}</dt>
          <dd>
            <AutoTooltip ghost>{summary?.coordinator || '—'}</AutoTooltip>
          </dd>
        </div>
        <div className={css.metric}>
          <dt>{labels.primary}</dt>
          <dd>
            <AutoTooltip ghost>{summary?.primary || '—'}</AutoTooltip>
            {status?.is_distributed && status.leader && (
              <ThemeTag>T{status.leader.term}</ThemeTag>
            )}
          </dd>
        </div>
        <div className={css.metric}>
          <dt>{intl.formatMessage({ id: 'enterprise.ha.leaseRemaining' })}</dt>
          <dd>
            {status?.is_distributed ? (
              <LeaseRemaining expiresAt={status.leader?.expires_at} />
            ) : status ? (
              labels.noLease
            ) : (
              '—'
            )}
          </dd>
        </div>
      </dl>

      <Flex vertical gap={12}>
        <Flex justify="space-between" gap={8} align="center" wrap>
          <h4 className={css.sectionTitle}>
            {intl.formatMessage({ id: 'enterprise.ha.replicas' })}
          </h4>
          {summary && summary.replicas.length > 0 && (
            <Flex gap={16} wrap>
              <StatusDot
                statusValue={{
                  status: summary.online ? 'success' : 'inactive',
                  text: labels.online + ' ' + summary.online
                }}
              />
              {summary.stale > 0 && (
                <StatusDot
                  statusValue={{
                    status: 'warning',
                    text: labels.stale + ' ' + summary.stale
                  }}
                />
              )}
            </Flex>
          )}
        </Flex>
        <SealTable
          rowKey="instance_id"
          loading={loading && !status}
          dataSource={summary?.replicas || []}
          empty={
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={labels.empty}
            />
          }
          pagination={{ hideOnSinglePage: true, pageSize: 100 }}
          scroll={{ x: true }}
          columns={[
            {
              title: intl.formatMessage({ id: 'enterprise.ha.instanceId' }),
              dataIndex: 'instance_id',
              minWidth: 182,
              render: (id: string, row: ServerReplicaInfo) => (
                <div className={css.detail}>
                  <div className={css.identifier}>
                    <AutoTooltip ghost>{id}</AutoTooltip>
                  </div>
                  <div className={css.secondary}>
                    <AutoTooltip
                      ghost
                      title={
                        intl.formatMessage({ id: 'enterprise.ha.hostname' }) +
                        ' · ' +
                        row.hostname +
                        ' / ' +
                        intl.formatMessage({ id: 'enterprise.ha.version' }) +
                        ' · ' +
                        (row.version && !/^v?0\.0\.0$/.test(row.version)
                          ? row.version
                          : '—')
                      }
                      showTitle
                    >
                      {row.hostname || '—'}
                      {row.version && !/^v?0\.0\.0$/.test(row.version)
                        ? ' · v' + row.version.replace(/^v/i, '')
                        : ''}
                    </AutoTooltip>
                  </div>
                </div>
              )
            },
            {
              title: intl.formatMessage({ id: 'enterprise.ha.role' }),
              dataIndex: 'role',
              minWidth: cjk ? 89 : 114,
              render: (role: string, row: ServerReplicaInfo) => {
                const self = row.instance_id === status?.instance_id;
                const historical = !self && row.status === 'stale';
                return (
                  <div className={css.detail}>
                    <span className={historical ? css.history : undefined}>
                      {role === 'leader'
                        ? labels.primary
                        : role === 'standby'
                          ? labels.standby
                          : role || '—'}
                    </span>
                    {self ? (
                      <span>
                        <ThemeTag
                          color="blue"
                          className={css.current}
                          opacity={1}
                        >
                          {labels.self}
                        </ThemeTag>
                      </span>
                    ) : historical ? (
                      <span className={css.secondary}>{labels.history}</span>
                    ) : null}
                  </div>
                );
              }
            },
            {
              title: intl.formatMessage({ id: 'common.table.status' }),
              dataIndex: 'status',
              minWidth: cjk ? 98 : 162,
              render: (value: string) => (
                <StatusDot
                  statusValue={{
                    status: value === 'online' ? 'success' : 'warning',
                    text:
                      value === 'online'
                        ? labels.online
                        : value === 'stale'
                          ? labels.stale
                          : value || '—'
                  }}
                />
              )
            },
            {
              title: labels.database,
              dataIndex: 'db_ready',
              minWidth: cjk ? 91 : 119,
              render: (ready: boolean, row: ServerReplicaInfo) => (
                <StatusDot
                  statusValue={{
                    status:
                      row.status === 'stale'
                        ? 'inactive'
                        : ready
                          ? 'success'
                          : 'error',
                    text: ready ? labels.ready : labels.unready
                  }}
                />
              )
            },
            {
              title: intl.formatMessage({ id: 'enterprise.ha.lastHeartbeat' }),
              dataIndex: 'last_heartbeat_at',
              minWidth: 184,
              render: (value: string) => (
                <span className={css.heartbeat}>
                  {value && dayjs(value).isValid()
                    ? dayjs(value).format('YYYY-MM-DD HH:mm:ss')
                    : '—'}
                </span>
              )
            }
          ]}
        />
      </Flex>
      {summary && summary.stale > 0 && (
        <p className={css.note}>
          <InfoCircleOutlined />
          {labels.staleInfo}
        </p>
      )}
    </div>
  );
};

export default HASettings;
