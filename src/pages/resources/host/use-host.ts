import {
  tenantKey,
  useMonitoringTenant
} from '@/pages/llmodels/detail/hooks/use-monitoring-data';
import { useIntl, useSearchParams } from '@umijs/max';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ListItem } from '../config/types';
import { loadHost, workers } from './api';
import type { Kind, Translate, WindowKey } from './host';
import { isWindow } from './host';

type Data = Awaited<ReturnType<typeof loadHost>>;
type Selection = { id: number; window: WindowKey };

export function useHostText(): Translate {
  const intl = useIntl();
  return useCallback(
    (name, params) => intl.formatMessage({ id: 'host.' + name }, params),
    [intl]
  );
}

function stored(key: string): Partial<Selection> {
  try {
    const v = JSON.parse(sessionStorage.getItem(key) ?? '{}');
    return {
      id: Number(v.id),
      window: isWindow(v.window) ? v.window : undefined
    };
  } catch {
    return {};
  }
}

export function useHost(kind: Kind) {
  const tenant = useMonitoringTenant();
  const [params, setParams] = useSearchParams();
  const storeKey = 'tf.resource.host.' + tenant;
  const saved = useMemo(() => stored(storeKey), [storeKey]);
  const [list, setList] = useState<ListItem[]>([]);
  const [loadingWorkers, setLoadingWorkers] = useState(true);
  const [errorWorkers, setErrorWorkers] = useState(false);
  const [state, setState] = useState<{
    scope: string;
    data?: Data;
    loading: boolean;
    error?: boolean;
  }>();
  const [auto, setAuto] = useState(true);
  const [revision, setRevision] = useState(0);
  const [epoch, setEpoch] = useState(0);
  const [shown, setShown] = useState(!document.hidden);
  const seq = useRef(0);
  useEffect(() => {
    const visible = () => setShown(!document.hidden);
    document.addEventListener('visibilitychange', visible);
    return () => document.removeEventListener('visibilitychange', visible);
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    setLoadingWorkers(true);
    setErrorWorkers(false);
    workers(controller.signal)
      .then((rows) => {
        if (!controller.signal.aborted && tenant === tenantKey()) setList(rows);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setErrorWorkers(true);
          setList([]);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingWorkers(false);
      });
    return () => controller.abort();
  }, [tenant, epoch]);
  const requestId = Number(params.get('worker_id')) || saved.id;
  const worker =
    list.find((w) => w.id === requestId) ??
    list.find((w) => w.state === 'ready') ??
    list[0];
  const id = worker?.id;
  const time = params.get('window');
  const range: WindowKey = isWindow(time) ? time : (saved.window ?? '15m');
  const scope = JSON.stringify([tenant, kind, id, range]);
  const active = state?.scope === scope ? state : undefined;
  const select = (nextId: number, nextRange: WindowKey) => {
    setParams(
      { worker_id: String(nextId), window: nextRange },
      { replace: true }
    );
  };
  useEffect(() => {
    if (!id) return;
    try {
      sessionStorage.setItem(storeKey, JSON.stringify({ id, window: range }));
    } catch {
      /* storage disabled */
    }
  }, [storeKey, id, range]);
  useEffect(() => {
    if (!id || !shown) return;
    const controller = new AbortController();
    const current = ++seq.current;
    let timer: number | undefined;
    const valid = () =>
      !controller.signal.aborted &&
      seq.current === current &&
      tenant === tenantKey();
    const read = async () => {
      setState((previous) => ({
        scope,
        data: previous?.scope === scope ? previous.data : undefined,
        loading: true
      }));
      try {
        const data = await loadHost(id, kind, range, controller.signal);
        if (valid()) setState({ scope, data, loading: false });
      } catch {
        if (valid()) setState({ scope, loading: false, error: true });
      } finally {
        if (auto && valid()) timer = window.setTimeout(read, 15000);
      }
    };
    void read();
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [id, kind, range, revision, scope, tenant, auto, shown]);
  const refresh = useCallback((inventory = false) => {
    setRevision((v) => v + 1);
    if (inventory) setEpoch((v) => v + 1);
  }, []);
  return {
    tenant,
    scope,
    workers: list,
    worker: active?.data?.detail.worker ?? worker,
    data: active?.data,
    auto,
    setAuto,
    range,
    select,
    refresh,
    loading: loadingWorkers || !!(id && (!active || active.loading)),
    failed: errorWorkers || active?.error
  };
}
