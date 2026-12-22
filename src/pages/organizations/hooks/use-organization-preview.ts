import { getNativeManagementFetch } from '@/utils/install-fetch';
import { useEffect, useState } from 'react';
import type { PreviewActor, PreviewData } from '../config/types';
import {
  createOrganizationClient,
  OrganizationRequestError
} from '../services/organization-client';
import {
  loadOrganizationPreview,
  parsePreviewScope
} from '../services/preview-state';

type PreviewState =
  | { kind: 'loading'; key: string }
  | {
      kind: 'ready';
      key: string;
      view: string;
      page: number;
      data: PreviewData;
    }
  | { kind: 'error'; key: string; status: number };

export function useOrganizationPreview(
  actor: PreviewActor,
  pathname: string,
  page: number,
  query: string
) {
  const { id, isAdmin } = actor;
  const [attempt, setAttempt] = useState(0);
  const view = JSON.stringify([id, isAdmin, pathname]);
  const key = JSON.stringify([view, page, query, attempt]);
  const [state, setState] = useState<PreviewState>({ kind: 'loading', key });

  // Route entry and explicit refresh are the only triggers. A render with a
  // different key cannot display the prior scope even before cleanup runs.
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const run = async () => {
      try {
        const client = createOrganizationClient(getNativeManagementFetch());
        const data = await loadOrganizationPreview(
          client,
          { id, isAdmin },
          parsePreviewScope(pathname),
          page,
          query,
          controller.signal
        );
        if (active) setState({ kind: 'ready', key, view, page, data });
      } catch (error) {
        if (active && !controller.signal.aborted) {
          const status =
            error instanceof OrganizationRequestError ? error.status : 0;
          setState({ kind: 'error', key, status });
        }
      }
    };
    void run();
    return () => {
      active = false;
      controller.abort();
    };
  }, [id, isAdmin, pathname, page, query, view, key]);

  const current: PreviewState =
    state.key === key ? state : { kind: 'loading', key };
  // Only the same landing route may reuse the pagination geometry while
  // loading. Never pass old rows, names, memberships or detail in this path.
  const lastPagination =
    state.kind === 'ready' && state.view === view && state.data.page
      ? { page: state.page, total: state.data.page.total }
      : undefined;
  return {
    state: current,
    lastPagination,
    refresh: () => setAttempt((value) => value + 1)
  };
}
