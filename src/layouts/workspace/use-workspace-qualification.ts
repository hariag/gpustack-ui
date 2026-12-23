import { USER_INFO_KEY } from '@/atoms/user';
import { getNativeManagementFetch } from '@/utils/install-fetch';
import { nsKey } from '@gpustack/core-ui/utils';
import { useEffect, useRef, useState } from 'react';
import { bindWorkspacePageCacheLifecycle } from './page-cache-lifecycle';
import {
  createWorkspaceQualification,
  qualifyWorkspace,
  type WorkspaceQualification
} from './qualification';

export function useWorkspaceQualification(
  actorId: number,
  beforeInvalidate: () => void
) {
  const [state, setState] = useState<WorkspaceQualification>({
    kind: 'loading',
    generation: 0
  });
  const refreshRef = useRef<() => void>(() => {});

  useEffect(() => {
    const controller = createWorkspaceQualification(
      (signal) => qualifyWorkspace(getNativeManagementFetch(), actorId, signal),
      (next) => {
        if (next.kind === 'loading') beforeInvalidate();
        setState(next);
      }
    );
    const refresh = () => {
      if (document.visibilityState !== 'hidden') controller.refresh();
    };
    const visibility = () => {
      if (document.visibilityState === 'hidden') controller.hide();
      else refresh();
    };
    const identityChanged = (event: StorageEvent) => {
      if (event.key !== nsKey(USER_INFO_KEY) && event.key !== null) return;
      // The app's auth marker is shared in localStorage, unlike the
      // per-tab workspace intent. Never read or trust event.newValue.
      try {
        if (event.storageArea && event.storageArea !== window.localStorage)
          return;
      } catch {
        // If storage is blocked, still invalidate rather than keep old data.
      }
      if (document.visibilityState === 'hidden') controller.hide();
      else controller.refresh(true);
    };
    const unbindPageCache = bindWorkspacePageCacheLifecycle(
      window,
      controller.hide,
      refresh
    );
    refreshRef.current = refresh;
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', visibility);
    window.addEventListener('storage', identityChanged);
    refresh();
    return () => {
      unbindPageCache();
      controller.dispose();
      refreshRef.current = () => {};
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', visibility);
      window.removeEventListener('storage', identityChanged);
    };
  }, [actorId, beforeInvalidate]);
  return { state, refresh: () => refreshRef.current() };
}
