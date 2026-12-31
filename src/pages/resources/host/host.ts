export const windows = ['15m', '1h', '6h', '24h', '7d'] as const;
export type WindowKey = (typeof windows)[number];
export type Kind = 'cpu' | 'network' | 'storage';
export type Thresholds = Record<Kind, number> & { revision: number };
export type Point = [number, number];
export type Item = {
  key: string;
  labels: Record<string, string>;
  metrics: Record<string, number>;
  series: Record<string, Point[]>;
  cores: Record<string, number>;
};
export type HostAlert = {
  name: string;
  state: 'pending' | 'firing';
  severity: 'warning' | 'critical';
  item?: string | null;
};
export type Snapshot = {
  status:
    | 'unconfigured'
    | 'unavailable'
    | 'offline'
    | 'ambiguous'
    | 'partial'
    | 'online';
  worker_id: number;
  start: number;
  end: number;
  step: number;
  sampled_at: number | null;
  can_edit: boolean;
  threshold_synced: boolean;
  thresholds: Thresholds;
  kind: Kind;
  items: Item[];
  alerts: HostAlert[];
};
export type Translate = (
  key: string,
  params?: Record<string, string | number>
) => string;
export const routes = {
  cpu: 'cpus',
  network: 'networks',
  storage: 'storage'
} as const;
export const isWindow = (value?: string | null): value is WindowKey =>
  windows.some((w) => w === value);

export const numberText = (v?: number | null, digits = 1) => {
  if (v == null || !Number.isFinite(v)) return '—';
  if (v > 0 && v < 10 ** -digits) return '<' + (10 ** -digits).toFixed(digits);
  return v.toLocaleString(undefined, { maximumFractionDigits: digits });
};
export const percent = (v?: number | null) =>
  v == null || !Number.isFinite(v) ? '—' : numberText(v) + '%';
export const bytes = (v?: number | null, rate = false) => {
  if (v == null || !Number.isFinite(v) || v < 0) return '—';
  const units = ['B', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB'];
  const index = Math.min(
    units.length - 1,
    Math.floor(Math.log(Math.max(1, v)) / Math.log(1024))
  );
  return (
    numberText(v / 1024 ** index, 2) + ' ' + units[index] + (rate ? '/s' : '')
  );
};
export const linkSpeed = (v?: number) =>
  v == null || !Number.isFinite(v) || v <= 0
    ? '—'
    : v >= 125000000
      ? numberText((v * 8) / 1e9, 2) + ' Gbps'
      : numberText((v * 8) / 1e6, 2) + ' Mbps';
export const sum = (a?: number, b?: number) =>
  a == null || b == null ? undefined : a + b;
export const used = (m: Item['metrics']) =>
  m.filesystem_size_bytes != null && m.filesystem_free_bytes != null
    ? Math.max(0, m.filesystem_size_bytes - m.filesystem_free_bytes)
    : undefined;
export function primary(kind: Kind, rows: Item[], key?: string) {
  const pick = rows.find((r) => r.key === key);
  if (pick) return pick;
  if (kind === 'network')
    return rows.find((r) => r.metrics.network_up === 1) ?? rows[0];
  if (kind === 'storage')
    return [...rows].sort(
      (a, b) => (b.metrics.usage ?? -1) - (a.metrics.usage ?? -1)
    )[0];
  return rows[0];
}

export const timestamp = (time?: number | null, date = false) => {
  if (!time) return '—';
  const d = new Date(time * 1000);
  const two = (n: number) => String(n).padStart(2, '0');
  return (
    (date ? two(d.getMonth() + 1) + '/' + two(d.getDate()) + ' ' : '') +
    two(d.getHours()) +
    ':' +
    two(d.getMinutes()) +
    ':' +
    two(d.getSeconds())
  );
};

const csvCell = (v: unknown) => {
  const raw = String(v ?? '');
  return (
    '"' + (/^[\s]*[=+@-]/.test(raw) ? "'" : '') + raw.replace(/"/g, '""') + '"'
  );
};
export function csvText(worker: string, host: Snapshot) {
  const rows: Array<(number | string)[]> = [
    ['worker', 'kind', 'device', 'metric', 'timestamp_utc', 'value']
  ];
  for (const item of host.items) {
    for (const [metric, series] of Object.entries(item.series)) {
      for (const [time, v] of series) {
        rows.push([
          worker,
          host.kind,
          item.key,
          metric,
          new Date(time * 1000).toISOString(),
          v
        ]);
      }
    }
  }
  return '\uFEFF' + rows.map((row) => row.map(csvCell).join(',')).join('\r\n');
}

export function exportSeries(worker: string, host: Snapshot) {
  const blob = new Blob([csvText(worker, host)], {
    type: 'text/csv;charset=utf-8'
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download =
    'TokenFlash-' + host.kind + '-' + host.worker_id + '-' + host.end + '.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
