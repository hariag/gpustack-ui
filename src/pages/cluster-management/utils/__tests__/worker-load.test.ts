import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  loadFromWorkers,
  needsWorkerLoad,
  type ClusterIdentity,
  type WorkerSnapshot
} from '../worker-load';

const cluster: ClusterIdentity = {
  id: 3,
  ready_workers: 1,
  workers: 1,
  gpus: 2,
  owner_principal_id: 7
};
function makeWorker(id = 11): WorkerSnapshot {
  return {
    id,
    cluster_id: 3,
    owner_principal_id: 7,
    state: 'ready',
    status: {
      cpu: { utilization_rate: 0 },
      memory: { used: 40, total: 160 },
      gpu_devices: [
        {
          index: 0,
          uuid: 'first',
          id: 'gpu-a',
          worker_id: id,
          worker_name: 'test-worker',
          worker_ip: '127.0.0.1',
          name: 'A',
          vendor: 'N',
          core: { utilization_rate: 0 },
          memory: { used: 0, total: 10, allocated: 0 }
        },
        {
          index: 1,
          uuid: 'second',
          id: 'gpu-b',
          worker_id: id,
          worker_name: 'test-worker',
          worker_ip: '127.0.0.1',
          name: 'B',
          vendor: 'N',
          core: { utilization_rate: 62 },
          memory: { used: 8, total: 20, allocated: 12 }
        }
      ]
    }
  };
}
test('defaults to server load and respects explicit null and offline clusters', () => {
  const full = { ready_workers: 1, online_gpus: 2, gpu_utilization: 0 };
  for (const c of [
    { ...cluster, load: null },
    { ...cluster, load: full },
    { ...cluster, ready_workers: 0 }
  ]) {
    assert.equal(needsWorkerLoad(c), false);
    assert.equal(loadFromWorkers(c, [makeWorker()]), null);
  }
});
test('ready-only means, peak values and capacity totals keep zeroes distinct from missing data', () => {
  const sample = loadFromWorkers(cluster, [
    makeWorker(),
    { ...makeWorker(12), cluster_id: 4 }
  ]);
  assert.deepEqual(sample, {
    ready_workers: 1,
    online_gpus: 2,
    gpu_utilization: 31,
    gpu_utilization_max: 62,
    vram_utilization: 20,
    vram_utilization_max: 40,
    vram_used: 8,
    vram_total: 30,
    vram_allocated: 12,
    vram_allocation_rate: 40,
    cpu_utilization: 0,
    cpu_utilization_max: 0,
    ram_utilization: 25,
    ram_utilization_max: 25,
    ram_used: 40,
    ram_total: 160
  });
  const worker2 = makeWorker(12);
  worker2.status!.cpu!.utilization_rate = 80;
  const multi = loadFromWorkers(
    { ...cluster, gpus: 4, workers: 2, ready_workers: 2 },
    [makeWorker(), worker2]
  );
  assert.equal(multi?.cpu_utilization, 40);
  assert.equal(multi?.cpu_utilization_max, 80);
  assert.equal(multi?.vram_used, 16);
});
test('partial, duplicate, hidden or unrelated samples never produce an apparently complete snapshot', () => {
  const w = makeWorker();
  for (const workers of [
    [],
    [{ ...w, cluster_id: 5 }],
    [{ ...w, state: 'not_ready' }],
    [{ ...w, status: null }],
    [{ ...w, owner_principal_id: 5 }],
    [{ ...w, status: { gpu_devices: [] } }],
    [{ ...w, status: { gpu_devices: w.status!.gpu_devices!.slice(0, 1) } }]
  ]) {
    assert.equal(loadFromWorkers(cluster, workers), null);
  }
  assert.equal(
    loadFromWorkers({ ...cluster, workers: 2, ready_workers: 2, gpus: 4 }, [
      w,
      w
    ]),
    null
  );
  const inactive = { ...makeWorker(12), state: 'unreachable' };
  assert.equal(
    loadFromWorkers({ ...cluster, workers: 2, gpus: 4 }, [w, inactive])
      ?.online_gpus,
    2
  );
});
test('invalid individual readings do not fabricate zero or erase other valid metrics', () => {
  const w = makeWorker();
  const gpu = w.status!.gpu_devices![0];
  gpu.core!.utilization_rate = Number.NaN;
  gpu.memory!.allocated = null;
  gpu.memory!.utilization_rate = 90;
  w.status!.memory!.total = 0;
  const result = loadFromWorkers(cluster, [w]);
  assert.equal(result?.gpu_utilization, null);
  assert.equal(result?.vram_utilization, 65);
  assert.equal(result?.vram_allocated, null);
  assert.equal(result?.vram_allocation_rate, null);
  assert.equal(result?.vram_total, 30);
  assert.equal(result?.ram_utilization, null);
});
test('CPU-only worker does not require GPU fields', () => {
  const w = makeWorker();
  delete w.status!.gpu_devices;
  const result = loadFromWorkers({ ...cluster, gpus: 0 }, [w]);
  assert.equal(result?.cpu_utilization, 0);
  assert.equal(result?.gpu_utilization, null);
  assert.equal(result?.online_gpus, 0);
});
