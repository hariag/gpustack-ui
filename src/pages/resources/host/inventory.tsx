import { ArrowRightOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Empty, Input, Tag } from 'antd';
import type { ReactNode } from 'react';
import { useState } from 'react';
import type { ResourceDetail } from '../detail/config/types';
import { resourceHref } from '../detail/utils/navigation';
import type { Item, Snapshot, Translate } from './host';
import { bytes, linkSpeed, numberText, percent, sum, used } from './host';
import styles from './host.module.less';
import { alertFor } from './metrics';

export const workerLink = (
  id: number,
  tab: 'overview' | 'instances' | 'configuration' | 'topology'
) => resourceHref({ kind: 'worker', id: String(id) }, undefined, tab);
type Props = {
  host: Snapshot;
  item: Item;
  detail: ResourceDetail;
  select: (key: string) => void;
  t: Translate;
};
const fmt = (v?: number) => numberText(v, 2);
function meter(v: number | undefined, limit: number) {
  return (
    <span className={styles.meter}>
      <i>
        <b
          style={{
            width: Math.min(100, Math.max(0, v ?? 0)) + '%',
            background:
              v != null && v >= limit ? 'var(--ant-color-warning)' : undefined
          }}
        />
      </i>
      {percent(v)}
    </span>
  );
}
function rowStatus(v: Item, host: Snapshot, t: Translate) {
  const a = alertFor(host.alerts, v);
  const down = v.metrics.network_up === 0;
  const high =
    v.metrics.usage >= host.thresholds[host.kind] ||
    v.metrics.filesystem_readonly === 1;
  const warn = a.length > 0 || high;
  if (down) return <Tag color="error">{t('down')}</Tag>;
  if (warn)
    return (
      <Tag
        color={a.some((x) => x.severity === 'critical') ? 'error' : 'warning'}
      >
        {t('warning')}
      </Tag>
    );
  if (v.metrics.usage == null && v.metrics.network_up == null) return '—';
  return <Tag color="success">{t('normal')}</Tag>;
}
export default function Inventory({ host, item, detail, select, t }: Props) {
  const [filter, setFilter] = useState('');
  const cpu = host.kind === 'cpu';
  const net = host.kind === 'network';
  const cols = cpu
    ? ['workload', 'backend', 'instance', 'gpuCount', 'state']
    : net
      ? [
          'device',
          'state',
          'speed',
          'usage',
          'rx',
          'tx',
          'dropsRate',
          'errorsRate'
        ]
      : [
          'mount',
          'state',
          'device',
          'storageUsage',
          'used',
          'available',
          'total',
          'read',
          'write'
        ];
  const match = (...fields: string[]) =>
    fields.join(' ').toLowerCase().includes(filter.trim().toLowerCase());
  type Row = { key: string; cols: ReactNode[] };
  const rows: Row[] = cpu
    ? detail.instances
        .filter((r) => match(r.name, r.model_name, r.backend ?? ''))
        .map((r) => ({
          key: String(r.id),
          cols: [
            <a key="name" href={'#/models/deployments/detail?id=' + r.model_id}>
              {r.model_name}
            </a>,
            r.backend ?? '—',
            r.name,
            r.gpu_device_ids?.length ?? '—',
            <Tag
              key="state"
              color={
                r.state === 'running'
                  ? 'success'
                  : r.state === 'error'
                    ? 'error'
                    : 'default'
              }
            >
              {['running', 'starting', 'pending', 'error'].includes(r.state)
                ? t('state.' + r.state)
                : r.state}
            </Tag>
          ]
        }))
    : host.items
        .filter((r) =>
          match(r.key, r.labels.device ?? '', r.labels.fstype ?? '')
        )
        .map((r) => {
          const m = r.metrics;
          const name = (
            <button
              key="select"
              type="button"
              aria-pressed={r.key === item.key}
              className={styles.cellButton}
              onClick={() => select(r.key)}
            >
              {r.key}
            </button>
          );
          return {
            key: r.key,
            cols: [
              name,
              <span key="badge">{rowStatus(r, host, t)}</span>,
              ...(net
                ? [
                    linkSpeed(m.network_speed_bytes),
                    <span key="usage">
                      {meter(m.usage, host.thresholds.network)}
                    </span>,
                    bytes(m.rx, true),
                    bytes(m.tx, true),
                    fmt(sum(m.rx_drops, m.tx_drops)),
                    fmt(sum(m.rx_errors, m.tx_errors))
                  ]
                : [
                    r.labels.device,
                    <span key="usage">
                      {meter(m.usage, host.thresholds.storage)}
                    </span>,
                    bytes(used(m)),
                    bytes(m.filesystem_avail_bytes),
                    bytes(m.filesystem_size_bytes),
                    bytes(m.read, true),
                    bytes(m.write, true)
                  ])
            ]
          };
        });
  const title = cpu ? 'workloads' : net ? 'interfaces' : 'mounts';
  return (
    <section className={styles.panel + ' ' + styles.inventory}>
      <div className={styles.panelTitle}>
        <h2>
          {t(title)}{' '}
          <span className={styles.count}>
            {cpu ? detail.instances.length : host.items.length}
          </span>
        </h2>
        <div className={styles.tools}>
          <Input
            prefix={<SearchOutlined />}
            allowClear
            placeholder={t('search')}
            aria-label={t('search')}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
          <Button
            type="link"
            href={
              cpu
                ? workerLink(host.worker_id, 'instances')
                : net
                  ? workerLink(host.worker_id, 'topology')
                  : '#/models/modelfiles?worker_id=' + host.worker_id
            }
          >
            {t(cpu ? 'instances' : net ? 'topology' : 'files')}
            <ArrowRightOutlined />
          </Button>
        </div>
      </div>
      <div className={styles.tableBox + ' ais-scroll-region'}>
        <table aria-label={t(title)}>
          <thead>
            <tr>
              {cols.map((c) => (
                <th key={c}>{t(c)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr
                key={r.key}
                data-selectable={!cpu}
                data-selected={!cpu && item.key === r.key}
                onClick={cpu ? undefined : () => select(r.key)}
              >
                {r.cols.map((value, i) => (
                  <td
                    key={cols[i]}
                    title={typeof value === 'string' ? value : undefined}
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={t(filter ? 'noMatch' : 'noRecords')}
          />
        )}
      </div>
    </section>
  );
}
