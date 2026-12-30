import type { ListItem as Worker } from '../../resources/config/types';
import type { ClusterListItem, ClusterLoadSummary } from '../config/types';

export type ClusterIdentity = Pick<
  ClusterListItem,
  'id' | 'ready_workers' | 'owner_principal_id' | 'load' | 'gpus' | 'workers'
>;
export type WorkerSnapshot = Pick<
  Worker,
  'id' | 'cluster_id' | 'owner_principal_id' | 'state' | 'status'
>;
type Sample = number | null | undefined;

function valid(value: Sample): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}
function sum(samples: Sample[]) {
  if (!samples.length || !samples.every(valid)) return null;
  return samples.reduce((total, value) => total + value, 0);
}
function percent(used: Sample, total: Sample) {
  return valid(used) && valid(total) && total > 0 ? (100 * used) / total : null;
}
function stats(values: Sample[]) {
  const total = sum(values);
  return total == null
    ? { avg: null, peak: null }
    : { avg: total / values.length, peak: Math.max(...(values as number[])) };
}
export const needsWorkerLoad = (cluster: ClusterIdentity) =>
  cluster.load === undefined && cluster.ready_workers > 0;

/** Legacy servers omit cluster.load. Use only a complete set of ready workers belonging
 * to the same cluster. Explicit nulls and missing readings must never become zeros. */
export function loadFromWorkers(
  cluster: ClusterIdentity,
  workers: WorkerSnapshot[]
): ClusterLoadSummary | null {
  if (!needsWorkerLoad(cluster)) return null;
  const online = workers.filter(
    (w) => w.cluster_id === cluster.id && w.state === 'ready'
  );
  if (
    online.length !== cluster.ready_workers ||
    new Set(online.map((w) => w.id)).size !== online.length ||
    online.some(
      (w) =>
        !w.status ||
        (w.owner_principal_id != null &&
          cluster.owner_principal_id != null &&
          w.owner_principal_id !== cluster.owner_principal_id)
    )
  )
    return null;
  const devices = online.flatMap((w) => w.status?.gpu_devices ?? []);
  if (devices.some((d) => !d)) return null;
  if (
    cluster.gpus > 0 &&
    (online.some((w) => w.status?.gpu_devices == null) || !devices.length)
  )
    return null;
  if (
    devices.length > cluster.gpus ||
    (cluster.ready_workers === cluster.workers &&
      devices.length !== cluster.gpus)
  )
    return null;
  const gpu = stats(devices.map((d) => d.core?.utilization_rate));
  const vram = stats(
    devices.map(
      (d) =>
        d.memory?.utilization_rate ?? percent(d.memory?.used, d.memory?.total)
    )
  );
  const cpu = stats(online.map((w) => w.status?.cpu?.utilization_rate));
  const ram = stats(
    online.map((w) => percent(w.status?.memory?.used, w.status?.memory?.total))
  );
  const allocated = sum(devices.map((d) => d.memory?.allocated));
  const capacity = sum(devices.map((d) => d.memory?.total));
  return {
    ready_workers: online.length,
    online_gpus: devices.length,
    gpu_utilization: gpu.avg,
    gpu_utilization_max: gpu.peak,
    vram_utilization: vram.avg,
    vram_utilization_max: vram.peak,
    vram_used: sum(devices.map((d) => d.memory?.used)),
    vram_total: capacity,
    vram_allocated: allocated,
    vram_allocation_rate: percent(allocated, capacity),
    cpu_utilization: cpu.avg,
    cpu_utilization_max: cpu.peak,
    ram_utilization: ram.avg,
    ram_utilization_max: ram.peak,
    ram_used: sum(online.map((w) => w.status?.memory?.used)),
    ram_total: sum(online.map((w) => w.status?.memory?.total))
  };
}
