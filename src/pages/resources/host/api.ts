import { request } from '@umijs/max';
import { queryWorkersList } from '../apis';
import type { ListItem } from '../config/types';
import type { ResourceDetail } from '../detail/config/types';

import type { Kind, Snapshot, Thresholds, WindowKey } from './host';

export async function workers(signal: AbortSignal) {
  const rows: ListItem[] = [];
  let page = 1;
  while (!signal.aborted) {
    const data = await queryWorkersList(
      { page, perPage: 100 },
      { signal, skipErrorHandler: true }
    );
    const list = data.items ?? [];
    rows.push(...list);
    if (!list.length || page >= (data.pagination?.totalPage ?? 1)) break;
    page++;
  }
  return [...new Map(rows.map((w) => [w.id, w])).values()];
}

export const loadHost = async (
  id: number,
  kind: Kind,
  window: WindowKey,
  signal: AbortSignal
) => {
  const options = { signal, skipErrorHandler: true };
  const [host, detail] = await Promise.all([
    request<Snapshot>('/workers/' + id + '/host-metrics', {
      ...options,
      params: { kind, window }
    }),
    request<ResourceDetail>('/workers/' + id + '/detail', options)
  ]);
  if (host.worker_id !== id || host.kind !== kind || detail.worker.id !== id)
    throw new Error('Worker changed');
  return { host, detail };
};

export const saveThresholds = (id: number, limits: Thresholds) =>
  request<Thresholds>('/workers/' + id + '/host-thresholds', {
    method: 'PUT',
    data: limits,
    skipErrorHandler: true
  });
