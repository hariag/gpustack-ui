import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  CloudServerOutlined,
  DatabaseOutlined,
  DeploymentUnitOutlined,
  FieldTimeOutlined,
  HddOutlined,
  LineChartOutlined,
  PartitionOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';
import { Tooltip } from 'antd';
import type { ReactNode } from 'react';
import type { ResourceDetail } from '../detail/config/types';
import type { HostAlert, Item, Kind, Snapshot, Translate } from './host';
import { bytes, linkSpeed, numberText, percent, sum, used } from './host';
import styles from './host.module.less';

type Stat = [string, string, string, ReactNode];
function stats(kind: Kind, item: Item, t: Translate): Stat[] {
  const m = item.metrics;
  const fmt = (v?: number) => numberText(v, 2);
  if (kind === 'cpu') {
    const memory = m.memory_MemTotal_bytes;
    const available = m.memory_MemAvailable_bytes;
    const memUsage =
      memory && available != null
        ? percent((1 - available / memory) * 100)
        : '—';
    return [
      [
        t('cpuUsage'),
        percent(m.usage),
        t('user') +
          ' ' +
          percent(m.user) +
          ' · ' +
          t('system') +
          ' ' +
          percent(m.system),
        <ThunderboltOutlined key="cpu" />
      ],
      [
        t('logical'),
        numberText(m.logical),
        t('physical') +
          ' ' +
          numberText(m.physical) +
          ' · ' +
          t('sockets') +
          ' ' +
          numberText(m.sockets),
        <PartitionOutlined key="cores" />
      ],
      [
        t('load1'),
        fmt(m.load1),
        '5 min  ' + fmt(m.load5) + '  ·  15 min  ' + fmt(m.load15),
        <LineChartOutlined key="load" />
      ],
      [
        t('memory'),
        memUsage,
        t('available') + ' ' + bytes(available) + ' / ' + bytes(memory),
        <DatabaseOutlined key="memory" />
      ]
    ];
  }
  if (kind === 'network')
    return [
      [
        t('networkUsage'),
        percent(m.usage),
        item.key + '  ·  ' + linkSpeed(m.network_speed_bytes),
        <DeploymentUnitOutlined key="port" />
      ],
      [
        t('rx'),
        bytes(m.rx, true),
        t('rx_packets') + '  ' + fmt(m.rx_packets) + ' /s',
        <ArrowDownOutlined key="rx" />
      ],
      [
        t('tx'),
        bytes(m.tx, true),
        t('tx_packets') + '  ' + fmt(m.tx_packets) + ' /s',
        <ArrowUpOutlined key="tx" />
      ],
      [
        t('drops'),
        fmt(sum(m.rx_drops, m.tx_drops)) + ' /s',
        t('errors') + '  ' + fmt(sum(m.rx_errors, m.tx_errors)) + ' /s',
        <LineChartOutlined key="loss" />
      ]
    ];
  return [
    [
      t('storageUsage'),
      percent(m.usage),
      item.key + '  ·  ' + item.labels.fstype,
      <HddOutlined key="storage" />
    ],
    [
      t('available'),
      bytes(m.filesystem_avail_bytes),
      t('used') + ' ' + bytes(used(m)) + ' / ' + bytes(m.filesystem_size_bytes),
      <DatabaseOutlined key="free" />
    ],
    [
      t('read'),
      bytes(m.read, true),
      t('reads') + '  ' + fmt(m.reads) + ' /s',
      <ArrowDownOutlined key="read" />
    ],
    [
      t('write'),
      bytes(m.write, true),
      t('writes') + '  ' + fmt(m.writes) + ' /s',
      <ArrowUpOutlined key="write" />
    ]
  ];
}

type Props = {
  item: Item;
  host: Snapshot;
  detail: ResourceDetail;
  t: Translate;
};
export function Metrics({ item, host, t }: Props) {
  return (
    <div className={styles.stats}>
      {stats(host.kind, item, t).map(([label, value, caption, icon], index) => (
        <section key={label} className={styles.stat}>
          <div className={styles.statTitle}>
            {label}
            <span className={styles.icon}>{icon}</span>
          </div>
          <div title={value} className={styles.value}>
            {value}
          </div>
          <div title={caption} className={styles.caption}>
            {caption}
          </div>
          {index === 0 && <div aria-hidden className={styles.rings} />}
        </section>
      ))}
    </div>
  );
}

function Cores({
  item,
  t,
  limit
}: {
  item: Item;
  t: Translate;
  limit: number;
}) {
  const entries = Object.entries(item.cores).sort(
    (a, b) => Number(a[0]) - Number(b[0])
  );
  return (
    <>
      <div className={styles.panelTitle}>
        <h2>{t('coreView')}</h2>
        <div className={styles.scale}>
          <span>0%</span>
          <i />
          <span>100%</span>
        </div>
      </div>
      <div className={styles.model} title={item.labels.model}>
        {item.labels.model || '—'}
      </div>
      <div className={styles.cores + ' ais-scroll-region'}>
        {entries.length ? (
          entries.map(([key, value]) => {
            const hot = value >= limit;
            const title = 'CPU ' + key + ' · ' + percent(value);
            return (
              <Tooltip title={title} key={key}>
                <div
                  aria-label={title}
                  style={{
                    background: hot
                      ? 'var(--ant-color-warning-bg)'
                      : 'rgba(57,119,255,' +
                        (0.08 + Math.min(value, 100) * 0.008) +
                        ')',
                    color: hot
                      ? 'var(--ant-color-warning-text)'
                      : value > 55
                        ? 'white'
                        : undefined
                  }}
                >
                  <span>{key}</span>
                  <strong>{Math.round(value)}%</strong>
                </div>
              </Tooltip>
            );
          })
        ) : (
          <span>{t('noData')}</span>
        )}
      </div>
      <div className={styles.infoFooter}>
        <span>
          {t('runningProcesses')}{' '}
          <b>{numberText(item.metrics.procs_running)}</b>
        </span>
        <span>
          {t('blockedProcesses')}{' '}
          <b>{numberText(item.metrics.procs_blocked)}</b>
        </span>
        <span>
          {t('iowait')} <b>{percent(item.metrics.iowait)}</b>
        </span>
      </div>
    </>
  );
}

export function DetailPanel({ host, item, detail, t }: Props) {
  const m = item.metrics;
  const l = item.labels;
  const net = host.kind === 'network';
  const pairs = net
    ? [
        [t('device'), item.key],
        [t('nodeIp'), detail.worker.ip],
        ['MAC', l.address],
        ['MTU', m.network_mtu_bytes?.toString()],
        [t('speed'), linkSpeed(m.network_speed_bytes)],
        [t('duplex'), l.duplex === 'full' ? t('full') : l.duplex],
        [t('rx_drops'), numberText(m.rx_drops, 2) + ' /s'],
        [t('tx_drops'), numberText(m.tx_drops, 2) + ' /s']
      ]
    : [
        [t('mount'), item.key],
        [t('filesystem'), l.fstype],
        [t('device'), l.device],
        [t('disk'), l.disk],
        [
          t('mode'),
          m.filesystem_readonly == null
            ? '—'
            : m.filesystem_readonly
              ? t('readOnly')
              : t('writable')
        ],
        [t('busy'), percent(m.busy)],
        [t('inodes'), percent(m.inodes)],
        [t('iops'), numberText(sum(m.reads, m.writes), 1)]
      ];
  return (
    <section className={styles.panel}>
      {host.kind === 'cpu' ? (
        <Cores item={item} limit={host.thresholds.cpu} t={t} />
      ) : (
        <>
          <div className={styles.panelTitle}>
            <h2>{t(net ? 'interfaceDetail' : 'mountDetail')}</h2>
            <span className={styles.subtle}>
              <CloudServerOutlined />{' '}
              {detail.worker.hostname || detail.worker.name}
            </span>
          </div>
          <dl className={styles.facts}>
            {pairs.map(([key, val]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd title={val}>{val || '—'}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.infoFooter}>
            <FieldTimeOutlined />{' '}
            {t(net ? 'netHint' : l.disk ? 'diskHint' : 'noDisk')}
          </div>
        </>
      )}
    </section>
  );
}

export const alertFor = (alerts: HostAlert[], item: Item) =>
  alerts.filter((alert) => !alert.item || alert.item === item.key);
