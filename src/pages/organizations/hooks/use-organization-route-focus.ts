import { history } from '@umijs/max';
import { useLayoutEffect, useRef } from 'react';
import { ORGANIZATIONS_PATH } from '../config';
import type { PreviewActor } from '../config/types';

type View = PreviewActor & { pathname: string };

// Umi mounts the list and detail under different route records. Remember only
// the last rendered route in this browser document, never its response data.
let lastView: View | undefined;

export function useOrganizationRouteFocus(
  { id, isAdmin }: PreviewActor,
  pathname: string,
  busy: boolean
) {
  const workbench = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLElement>(null);
  const pending = useRef(false);

  useLayoutEffect(
    () => () => {
      const target = history.location.pathname;
      if (
        !target.endsWith(ORGANIZATIONS_PATH) &&
        !target.includes(`${ORGANIZATIONS_PATH}/`)
      ) {
        lastView = undefined;
      }
    },
    []
  );

  useLayoutEffect(() => {
    if (
      lastView?.id === id &&
      lastView.isAdmin === isAdmin &&
      lastView.pathname !== pathname
    ) {
      pending.current = true;
    }
    lastView = { id, isAdmin, pathname };
    if (busy || !pending.current) return;
    pending.current = false;

    const active = document.activeElement;
    // Don't take focus back from a user who left the workbench while loading.
    if (
      !active ||
      active === document.body ||
      workbench.current?.contains(active)
    ) {
      heading.current?.focus();
    }
  }, [busy, id, isAdmin, pathname]);

  return { workbench, heading };
}
