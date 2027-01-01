import ToolbarConfigProvider from '@/components/toolbar-config-provider';
import PageBox from '@/pages/_components/page-box';
import {
  tenantKey,
  useMonitoringTenant
} from '@/pages/llmodels/detail/hooks/use-monitoring-data';
import {
  BellOutlined,
  CloudServerOutlined,
  DownloadOutlined,
  LinkOutlined,
  ReloadOutlined,
  TagsOutlined
} from '@ant-design/icons';
import { HeaderLeft, HeaderRight } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import {
  Alert,
  Badge,
  Button,
  Empty,
  Flex,
  Segmented,
  Select,
  Skeleton,
  Switch,
  Tooltip,
  message
} from 'antd';
import { useEffect, useState } from 'react';
import { updateWorker } from '../apis';
import UpdateLabels from '../components/update-labels';
import type { WorkerLabelsFormPayload } from '../config/types';
import AlertSettings from './alerts';
import { HistoryChart } from './history-chart';
import type { Kind } from './host';
import { exportSeries, primary, routes, timestamp, windows } from './host';
import styles from './host.module.less';
import Inventory, { workerLink } from './inventory';
import { DetailPanel, Metrics } from './metrics';
import { useHost, useHostText } from './use-host';

function HostView({ kind }: { kind: Kind }) {
  const intl = useIntl();
  const t = useHostText();
  const {
    data,
    scope,
    worker,
    workers,
    range,
    loading,
    failed,
    select,
    refresh,
    tenant,
    auto,
    setAuto
  } = useHost(kind);
  const [active, setActive] = useState<string>();
  const [modal, setModal] = useState<'thresholds' | 'labels'>();
  const host = data?.host;
  const detail = data?.detail;
  const item = host && primary(kind, host.items, active);
  const id = worker?.id;
  const title = intl.formatMessage({ id: 'menu.resources.' + routes[kind] });
  const status = host?.status;
  const alertCount = host?.alerts.length ?? 0;
  const enabled = !!id && !!host && status === 'online';
  useEffect(() => {
    setActive(undefined);
    setModal(undefined);
  }, [id, kind]);
  useEffect(() => {
    if (item?.key) setActive(item.key);
  }, [item?.key]);
  const editLabels = async (values: WorkerLabelsFormPayload) => {
    if (!host?.can_edit || !id || tenant !== tenantKey()) return;
    try {
      await updateWorker(id, values);
      if (tenant !== tenantKey()) return;
      message.success(t('savedLabels'));
      setModal(undefined);
      refresh(true);
    } catch {
      /* Preserve the form. Errors are shown by the request handler. */
    }
  };
  const label = t('auto');
  const reload = (
    <Button type="primary" onClick={() => refresh(true)}>
      {t('retry')}
    </Button>
  );
  return (
    <PageBox style={{ height: '100%' }}>
      <HeaderLeft>
        <Flex gap={14} align="center">
          <h1 className={styles.heading}>{title}</h1>
          {host && (
            <span className={styles.status} data-ok={enabled}>
              <i />
              {t('status.' + host.status)}
            </span>
          )}
        </Flex>
      </HeaderLeft>
      <HeaderRight>
        <ToolbarConfigProvider>
          <div className={styles.toolbar}>
            <span className={styles.time}>
              {t('updated')} {timestamp(host?.sampled_at)}
            </span>
            <Select
              value={id}
              showSearch
              optionFilterProp="label"
              className={styles.worker}
              loading={loading && !worker}
              placeholder={t('worker')}
              aria-label={t('worker')}
              onChange={(v) => select(Number(v), range)}
              options={workers.map((w) => ({
                value: w.id,
                label: w.name,
                title: w.name + ' · ' + w.ip
              }))}
            />
            <Segmented
              aria-label={t('range')}
              value={range}
              options={windows.map((w) => ({
                value: w,
                label: t('window.' + w)
              }))}
              onChange={(w) => id && select(id, w)}
            />
            <label className={styles.auto}>
              <Switch
                checked={auto}
                size="small"
                aria-label={label}
                onChange={setAuto}
              />
              {label}
            </label>
            <Tooltip title={t('refresh')}>
              <Button
                icon={<ReloadOutlined spin={loading} />}
                aria-label={t('refresh')}
                onClick={() => refresh(true)}
              />
            </Tooltip>
          </div>
        </ToolbarConfigProvider>
      </HeaderRight>
      <main className={styles.root} data-alert={alertCount > 0}>
        {failed ? (
          <section className={styles.panel}>
            <Alert showIcon type="error" title={t('failed')} action={reload} />
          </section>
        ) : !data || !worker || !host || !detail ? (
          loading ? (
            <Skeleton active paragraph={{ rows: 8 }} />
          ) : (
            <Empty description={t('empty')}>{reload}</Empty>
          )
        ) : (
          <>
            <section className={styles.bar}>
              <div className={styles.meta}>
                <CloudServerOutlined className={styles.nodeIcon} />
                <a href={workerLink(worker.id, 'overview')} title={worker.name}>
                  {worker.ip || worker.name}
                </a>
                {detail.cluster_name && <span>{detail.cluster_name}</span>}
                {kind !== 'cpu' && (
                  <Select
                    value={item?.key}
                    onChange={setActive}
                    showSearch
                    optionFilterProp="label"
                    aria-label={t(kind === 'network' ? 'device' : 'mount')}
                    className={styles.device}
                    disabled={!item}
                    options={host.items.map((row) => ({
                      label: row.key,
                      value: row.key
                    }))}
                  />
                )}
                {!host.threshold_synced && (
                  <Tooltip title={t('pendingHint')}>
                    <span className={styles.pending}>{t('unsynced')}</span>
                  </Tooltip>
                )}
              </div>
              <div className={styles.tools}>
                <Badge count={alertCount} size="small" offset={[-2, 2]}>
                  <Button
                    aria-label={t('alerts')}
                    icon={<BellOutlined />}
                    onClick={() => setModal('thresholds')}
                  >
                    {t('alerts')}
                  </Button>
                </Badge>
                {host.can_edit && (
                  <Button
                    icon={<TagsOutlined />}
                    onClick={() => setModal('labels')}
                  >
                    {intl.formatMessage({ id: 'resources.button.edit' })}
                  </Button>
                )}
                <Button
                  href={workerLink(worker.id, 'configuration')}
                  icon={<LinkOutlined />}
                >
                  {t('configuration')}
                </Button>
                <Tooltip title={t('export')}>
                  <Button
                    aria-label={t('export')}
                    icon={<DownloadOutlined />}
                    disabled={
                      !host.items.some((r) => Object.keys(r.series).length)
                    }
                    onClick={() => exportSeries(worker.name, host)}
                  />
                </Tooltip>
              </div>
            </section>
            {host.status !== 'online' && (
              <Alert
                type="warning"
                showIcon
                title={t('hint.' + host.status)}
                action={reload}
              />
            )}
            {alertCount > 0 && (
              <button
                type="button"
                className={styles.warning}
                onClick={() => setModal('thresholds')}
              >
                <BellOutlined />
                {t(host.alerts[0].name)}
                {host.alerts[0].item ? ' · ' + host.alerts[0].item : ''}
                <span>{t(host.alerts[0].state)}</span>
                <b>{t('seeAlerts', { n: alertCount })}</b>
              </button>
            )}
            {item && (
              <>
                <Metrics item={item} host={host} detail={detail} t={t} />
                <div className={styles.charts}>
                  <HistoryChart
                    key={kind + item.key}
                    item={item}
                    host={host}
                    t={t}
                  />
                  <DetailPanel item={item} host={host} detail={detail} t={t} />
                </div>
                <Inventory
                  key={scope}
                  item={item}
                  host={host}
                  select={setActive}
                  detail={detail}
                  t={t}
                />
              </>
            )}
            {modal === 'thresholds' && (
              <AlertSettings
                key={worker.id}
                tenant={tenant}
                t={t}
                host={host}
                worker={worker.name}
                close={() => setModal(undefined)}
                refresh={() => refresh()}
              />
            )}
            {modal === 'labels' && host.can_edit && (
              <UpdateLabels
                open
                data={worker}
                gpuDevices={worker.status?.gpu_devices}
                onOk={editLabels}
                onCancel={() => setModal(undefined)}
              />
            )}
          </>
        )}
      </main>
    </PageBox>
  );
}

export default function HostPage({ kind }: { kind: Kind }) {
  const tenant = useMonitoringTenant();
  return <HostView key={tenant + ':' + kind} kind={kind} />;
}
