import { flushSync } from 'react-dom';

export function bindWorkspacePageCacheLifecycle(
  browser: Window,
  beforeFreeze: () => void,
  afterRestore: () => void
) {
  const hide = (event: PageTransitionEvent) => {
    if (!event.persisted) return;
    // Back/Forward Cache can preserve the DOM before React's next render.
    // Remove the old projection before the browser freezes the document.
    flushSync(beforeFreeze);
  };
  const show = (event: PageTransitionEvent) => {
    if (event.persisted) afterRestore();
  };

  browser.addEventListener('pagehide', hide, true);
  browser.addEventListener('pageshow', show);
  return () => {
    browser.removeEventListener('pagehide', hide, true);
    browser.removeEventListener('pageshow', show);
  };
}
