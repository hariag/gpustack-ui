import { Chart, type ECOption } from '@tokenflash/core-ui/charts';
import { Empty, Segmented, theme } from 'antd';
import { useState } from 'react';
import type { Item, Kind, Snapshot, Translate } from './host';
import { bytes, numberText, percent, timestamp } from './host';
import styles from './host.module.less';

type Plot = {
  label: string;
  keys: string[];
  unit?: 'bytes' | 'percent' | 'rate';
};
const plots: Record<Kind, Plot[]> = {
  cpu: [
    {
      label: 'usage',
      keys: ['usage', 'user', 'system', 'iowait'],
      unit: 'percent'
    }
  ],
  network: [
    { label: 'throughput', keys: ['rx', 'tx'], unit: 'bytes' },
    { label: 'packets', keys: ['rx_packets', 'tx_packets'], unit: 'rate' },
    {
      label: 'anomalies',
      keys: ['rx_drops', 'tx_drops', 'rx_errors', 'tx_errors'],
      unit: 'rate'
    },
    { label: 'usage', keys: ['usage'], unit: 'percent' }
  ],
  storage: [
    { label: 'throughput', keys: ['read', 'write'], unit: 'bytes' },
    { label: 'iops', keys: ['reads', 'writes'], unit: 'rate' },
    { label: 'usage', keys: ['usage', 'inodes'], unit: 'percent' },
    { label: 'busy', keys: ['busy'], unit: 'percent' }
  ]
};
const palette = ['#3977ff', '#00b39d', '#8769ee', '#e79032'];
const format = (unit: Plot['unit'], n?: number) => {
  if (n == null || !Number.isFinite(n)) return '—';
  if (unit === 'percent') return percent(n);
  if (unit === 'bytes') return bytes(n, true);
  return numberText(n, 2) + (unit === 'rate' ? ' /s' : '');
};
export function HistoryChart({
  item,
  host,
  t
}: {
  item: Item;
  host: Snapshot;
  t: Translate;
}) {
  const { token } = theme.useToken();
  const [tab, setTab] = useState('');
  const choices = plots[host.kind];
  const fallback =
    choices.find((p) => p.keys.some((k) => item.series[k]?.length)) ??
    choices[0];
  const plot = choices.find((p) => p.label === tab) ?? fallback;
  const lines = plot.keys.filter((k) => item.series[k]?.length);
  const times = Array.from(
    { length: Math.round((host.end - host.start) / host.step) + 1 },
    (_, i) => host.start + i * host.step
  );
  const manyDays = host.end - host.start >= 86400;
  const maximum = plot.unit === 'percent' ? 100 : undefined;
  const options: ECOption = {
    animation: false,
    grid: { left: 8, right: 20, top: 12, bottom: 2, containLabel: true },
    tooltip: {
      trigger: 'axis',
      renderMode: 'richText',
      confine: true,
      valueFormatter: (v) => format(plot.unit, Number(v)),
      axisPointer: {
        type: 'line',
        lineStyle: { type: 'dashed', color: token.colorPrimary }
      }
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: times.map((x) => timestamp(x, manyDays)),
      axisTick: { show: false },
      axisLabel: {
        color: token.colorTextSecondary,
        hideOverlap: true,
        interval: Math.max(
          1,
          Math.round(times.length / (manyDays ? 6 : 9)) - 1
        ),
        formatter: (text: string) => text.slice(0, -3)
      },
      axisLine: { lineStyle: { color: token.colorBorderSecondary } }
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: maximum,
      interval: maximum ? 25 : undefined,
      splitNumber: 4,
      axisLabel: {
        color: token.colorTextSecondary,
        formatter: (value: number) => format(plot.unit, value)
      },
      splitLine: {
        lineStyle: { color: token.colorBorderSecondary, type: 'dashed' }
      }
    },
    series: lines.map((key, index) => {
      const byTime = new Map(item.series[key]);
      return {
        name: t(key),
        type: 'line' as const,
        connectNulls: false,
        showSymbol: item.series[key].length < 2,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: { width: 2.2, color: palette[index] },
        itemStyle: { color: palette[index] },
        data: times.map((v) => byTime.get(v) ?? null),
        areaStyle:
          index === 0 ? { color: palette[0], opacity: 0.075 } : undefined
      };
    })
  };
  return (
    <section className={styles.panel}>
      <div className={styles.panelTitle}>
        <h2>{t('trends')}</h2>
        {choices.length > 1 && (
          <Segmented
            size="small"
            value={plot.label}
            options={choices.map((p) => ({
              label: t(p.label),
              value: p.label
            }))}
            onChange={(v) => setTab(String(v))}
          />
        )}
      </div>
      {lines.length > 0 ? (
        <>
          <div className={styles.legend}>
            {lines.map((key, i) => (
              <span key={key}>
                <i style={{ background: palette[i] }} />
                {t(key)}
                <b>{format(plot.unit, item.metrics[key])}</b>
              </span>
            ))}
          </div>
          <div className={styles.plot}>
            <Chart
              key={plot.label}
              options={options}
              height="100%"
              width="100%"
            />
          </div>
        </>
      ) : (
        <Empty
          className={styles.chartEmpty}
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={t(
            host.kind === 'storage' &&
              !item.labels.disk &&
              plot.label !== 'usage'
              ? 'noDisk'
              : 'noData'
          )}
        />
      )}
    </section>
  );
}
