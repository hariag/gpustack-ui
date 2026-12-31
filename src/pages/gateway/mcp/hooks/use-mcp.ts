import { useIntl } from '@umijs/max';
import { useEffect, useRef, useState } from 'react';
import { loadWorkspace } from '../apis';
import { categories, failureKey } from '../config/access';
import type { McpWorkspace } from '../config/types';

export function useMcpText() {
  const intl = useIntl();
  const t = (key: string, values?: Record<string, number | string>) =>
    intl.formatMessage({ id: 'gateway.mcp.' + key }, values);
  const category = (name: string) =>
    categories[name] ? t('category.' + categories[name]) : name;
  const time = (at?: string | null) =>
    at && Number.isFinite(Date.parse(at))
      ? new Date(at).toLocaleString(intl.locale, { hour12: false })
      : '—';
  return { t, category, time };
}

type State = { data?: McpWorkspace; loading: boolean; error?: string };

export function useWorkspace() {
  const controller = useRef<AbortController>();
  const [state, setState] = useState<State>({ loading: true });
  const refresh = async () => {
    controller.current?.abort();
    const current = new AbortController();
    controller.current = current;
    setState((old) => ({ data: old.data, loading: true }));
    try {
      const data = await loadWorkspace(current.signal);
      if (!current.signal.aborted) setState({ data, loading: false });
    } catch (e) {
      if (!current.signal.aborted)
        setState({ loading: false, error: failureKey(e, 'loadFailed') });
    }
  };
  useEffect(() => {
    void refresh();
    return () => controller.current?.abort();
  }, []);
  return { ...state, refresh };
}
