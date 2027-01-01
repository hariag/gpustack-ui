// Keep transcripts in React memory. Cross-window invalidations never include content.
import {
  TENANT_CHANGE_EVENT,
  TENANT_SCOPE_STORAGE_KEY
} from '@/tenant/scope-store';
import { nsKey } from '@tokenflash/core-ui/utils';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from 'react';
import {
  belongsTo,
  checkWorkspace,
  currentMemory,
  readMemory,
  removeMemory,
  writeMemory,
  type PersonalMemory,
  type Preferences,
  type Workspace
} from './workspace';

export const idleLimit = 30 * 60_000;
const recheckInterval = 30_000;
const signalKey = nsKey('assistant:invalidate');
type EventType = 'clear' | 'memory';
type Status = 'checking' | 'ready' | 'offline' | 'changed';
export type HubTab = 'skills' | 'sessions' | 'memory' | 'permissions';

function notify(scope: string, kind: EventType) {
  try {
    // A storage event reaches other tabs, including plain-HTTP deployments.
    window.localStorage.setItem(signalKey, JSON.stringify({ scope, kind }));
    window.localStorage.removeItem(signalKey);
  } catch {
    // Memory is still checked on each turn and during workspace revalidation.
  }
}

export function useWorkspace(
  identity: string,
  open: boolean,
  onClear: (forget?: boolean) => void
) {
  const [workspace, setWorkspace] = useState<Workspace>();
  const active = useRef<Workspace>();
  const [status, setStatus] = useState<Status>('checking');
  const [hub, setHub] = useState<HubTab>();
  const [memory, setMemory] = useState<PersonalMemory>();
  const [temporary, setTemporary] = useState(false);
  const [memoryError, setMemoryError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [conflict, setConflict] = useState(false);
  const request = useRef<AbortController>();
  const lock = useRef(false);
  const sequence = useRef(0);
  const clearRef = useRef(onClear);
  clearRef.current = onClear;
  const binding = active.current?.scope;
  const invalidate = useCallback(() => {
    request.current?.abort();
    sequence.current++;
    active.current = undefined;
    lock.current = true;
    setSaving(false);
    setWorkspace(undefined);
    setHub(undefined);
    setMemory(undefined);
    setStatus('changed');
    // Never try to discard a previous login's routing hints with new credentials.
    clearRef.current(false);
  }, []);
  const refreshMemory = useCallback(
    async (current: Workspace, signal?: AbortSignal) => {
      const turn = ++sequence.current;
      try {
        const data = await readMemory(current.scope, signal);
        if (
          signal?.aborted ||
          active.current !== current ||
          turn !== sequence.current
        )
          return;
        setMemory(data);
        setMemoryError(false);
      } catch (error: any) {
        if (
          signal?.aborted ||
          active.current !== current ||
          turn !== sequence.current
        )
          return;
        if ([401, 403, 404, 409].includes(error?.response?.status))
          return invalidate();
        setMemory(undefined);
        setMemoryError(true);
      }
    },
    [invalidate]
  );

  const verify = useCallback(
    async (shield = true) => {
      if (!open || lock.current) return;
      // A focus event often follows visibilitychange. Let the first request
      // complete both the scope check and the preference read.
      if (!shield && request.current && !request.current.signal.aborted) return;
      request.current?.abort();
      const controller = new AbortController();
      request.current = controller;
      if (shield) setStatus('checking');
      try {
        const current = await checkWorkspace(
          controller.signal,
          active.current?.scope
        );
        if (controller.signal.aborted) return;
        if (
          !belongsTo(identity, current) ||
          (active.current && active.current.scope !== current.scope)
        ) {
          invalidate();
          return;
        }
        const initial = !active.current;
        active.current ??= current;
        setWorkspace(active.current);
        setStatus('ready');
        if (!temporary && (shield || initial))
          await refreshMemory(active.current, controller.signal);
      } catch (error: any) {
        if (controller.signal.aborted) return;
        if ([401, 403, 404, 409].includes(error?.response?.status))
          return invalidate();
        setHub(undefined);
        setStatus('offline');
      } finally {
        if (request.current === controller) request.current = undefined;
      }
    },
    [identity, open, temporary, refreshMemory, invalidate]
  );

  useLayoutEffect(() => {
    if (!open) {
      if (!lock.current) setStatus('checking');
      return;
    }
    void verify();
    const focus = () => {
      if (!document.hidden) void verify(false);
    };
    const visible = () => {
      if (document.hidden) {
        setStatus('checking');
        request.current?.abort();
      } else void verify();
    };
    const timer = window.setInterval(focus, recheckInterval);
    window.addEventListener('focus', focus);
    window.addEventListener('pageshow', focus);
    document.addEventListener('visibilitychange', visible);
    return () => {
      request.current?.abort();
      window.clearInterval(timer);
      window.removeEventListener('focus', focus);
      window.removeEventListener('pageshow', focus);
      document.removeEventListener('visibilitychange', visible);
    };
  }, [open, verify]);

  useEffect(() => {
    const clear = () => invalidate();
    const receive = (event: StorageEvent) => {
      if (event.key === signalKey && event.newValue) {
        let data;
        try {
          data = JSON.parse(event.newValue);
        } catch {
          return;
        }
        const current = active.current;
        if (!current || current.scope !== data?.scope) return;
        if (data.kind === 'clear') {
          setHub(undefined);
          clearRef.current();
        } else if (data.kind === 'memory') {
          setMemory(undefined);
          if (!temporary && open) void refreshMemory(current);
        }
        return;
      }
      if (event.key === nsKey('userInfo') || event.key === 'userInfo') {
        try {
          const next = JSON.parse(event.newValue || 'null');
          if (
            next?.id === JSON.parse(identity)[0] &&
            next?.is_admin === JSON.parse(event.oldValue || 'null')?.is_admin
          )
            return;
        } catch {
          /* Incomplete identity must invalidate the panel. */
        }
        clear();
      } else if (
        event.key === null ||
        event.key === TENANT_SCOPE_STORAGE_KEY ||
        event.key === nsKey('currentOrganizationId')
      )
        clear();
    };
    window.addEventListener('storage', receive);
    window.addEventListener(TENANT_CHANGE_EVENT, clear);
    return () => {
      window.removeEventListener('storage', receive);
      window.removeEventListener(TENANT_CHANGE_EVENT, clear);
    };
  }, [identity, open, refreshMemory, invalidate, temporary]);

  const updateMemory = async (preferences?: Preferences, days?: number) => {
    const current = active.current;
    if (
      !current ||
      temporary ||
      status !== 'ready' ||
      saving ||
      (!preferences && !memory?.revision)
    )
      return false;
    const turn = ++sequence.current;
    setSaving(true);
    setConflict(false);
    try {
      const value = preferences
        ? await writeMemory(current.scope, memory?.revision, preferences, days)
        : await removeMemory(current.scope, memory!.revision!);
      if (active.current !== current || sequence.current !== turn) return false;
      setMemory(value);
      setMemoryError(false);
      notify(current.scope, 'memory');
      return true;
    } catch (error: any) {
      if (active.current !== current || sequence.current !== turn) return false;
      if ([401, 403, 404].includes(error?.response?.status)) invalidate();
      else if (error?.response?.status === 409) {
        setConflict(true);
        await refreshMemory(current);
      } else setMemoryError(true);
      return false;
    } finally {
      setSaving(false);
    }
  };

  const expires = memory?.expires_at ? Date.parse(memory.expires_at) : 0;
  useEffect(() => {
    if (!expires) return;
    let timer: number;
    const expire = () => {
      const remaining = expires - Date.now();
      if (remaining <= 0) setMemory(undefined);
      else
        timer = window.setTimeout(
          expire,
          Math.min(2_147_000_000, remaining + 50)
        );
    };
    expire();
    return () => window.clearTimeout(timer);
  }, [expires]);

  const clearAll = () => {
    if (binding) notify(binding, 'clear');
    clearRef.current();
    setHub(undefined);
  };
  const switchPrivacy = () => {
    if (saving) return;
    clearRef.current();
    setHub(undefined);
    setMemory(undefined);
    setTemporary(!temporary);
  };
  const preferences =
    temporary || memoryError ? undefined : currentMemory(memory);
  const ready = status === 'ready' && !!workspace && open;
  const turn = ready
    ? {
        scope: workspace.scope,
        temporary,
        canInspect: workspace.can_propose,
        revision: preferences?.revision ?? undefined
      }
    : undefined;
  return {
    workspace,
    status,
    ready,
    turn,
    temporary,
    preferences,
    memory,
    hub,
    setHub,
    saving,
    conflict,
    memoryError,
    updateMemory,
    switchPrivacy,
    clearAll,
    invalidate,
    refresh: () => void verify()
  };
}

export function useSessionTimeout(enabled: boolean, onTimeout: () => void) {
  const activity = useRef(0);
  const callback = useRef(onTimeout);
  callback.current = onTimeout;
  useEffect(() => {
    if (!enabled) return;
    let timer: number;
    const expire = () => {
      const remaining = activity.current + idleLimit - Date.now();
      if (remaining <= 0) callback.current();
      else timer = window.setTimeout(expire, remaining);
    };
    const check = () => {
      if (Date.now() - activity.current >= idleLimit) callback.current();
    };
    activity.current = Date.now();
    expire();
    window.addEventListener('focus', check);
    document.addEventListener('visibilitychange', check);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('focus', check);
      document.removeEventListener('visibilitychange', check);
    };
  }, [enabled]);
  return useCallback(() => {
    activity.current = Date.now();
  }, []);
}
