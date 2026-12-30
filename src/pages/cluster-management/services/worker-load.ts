import { queryWorkersList } from '@/pages/resources/apis';
import { queryClusterList } from '../apis';
import type { ClusterListItem } from '../config/types';
import { loadFromWorkers, needsWorkerLoad } from '../utils/worker-load';

type RequestOptions = NonNullable<Parameters<typeof queryWorkersList>[1]>;

export async function withWorkerLoad(
  clusters: ClusterListItem[],
  options?: RequestOptions,
  includeDevices = false
) {
  const missing = clusters.filter(needsWorkerLoad);
  if (!missing.length || options?.signal?.aborted) return clusters;
  try {
    // Read the managed inventory once, even with multiple clusters on the page.
    const response = await queryWorkersList(
      {
        page: -1,
        mine: true,
        ...(missing.length === 1 ? { cluster_id: missing[0].id } : {})
      },
      { signal: options?.signal, token: options?.token, skipErrorHandler: true }
    );
    if (options?.signal?.aborted) return clusters;
    return clusters.map((cluster) => {
      const load = loadFromWorkers(cluster, response.items || []);
      if (!load) return cluster;
      const snapshotWorkers = includeDevices
        ? response.items
            .filter(
              (worker) =>
                worker.cluster_id === cluster.id && worker.state === 'ready'
            )
            .map(({ id, name, state, status }) => ({
              id,
              name,
              state,
              status: { cpu: status?.cpu, gpu_devices: status?.gpu_devices }
            }))
        : undefined;
      return { ...cluster, load, loadFromWorkers: true, snapshotWorkers };
    });
  } catch {
    // A missing secondary snapshot must not prevent access to the cluster.
    return clusters;
  }
}

export async function queryClusterInventory(
  ...args: Parameters<typeof queryClusterList>
) {
  const response = await queryClusterList(...args);
  return {
    ...response,
    items: await withWorkerLoad(response.items || [], args[1])
  };
}
