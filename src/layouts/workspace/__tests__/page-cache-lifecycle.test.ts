import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { act, createElement, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { bindWorkspacePageCacheLifecycle } from '../page-cache-lifecycle';
import { createWorkspaceQualification } from '../qualification';

test('a cached page is frozen without an old workspace projection', async () => {
  const dom = new JSDOM('<div id="fixture"></div>', {
    pretendToBeVisual: true
  });
  const globals = ['window', 'document', 'IS_REACT_ACT_ENVIRONMENT'];
  const previous = globals.map(
    (key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)] as const
  );
  Object.defineProperties(globalThis, {
    window: { value: dom.window, configurable: true },
    document: { value: dom.window.document, configurable: true },
    IS_REACT_ACT_ENVIRONMENT: { value: true, configurable: true }
  });
  const fixture = window.document.getElementById('fixture')!;
  const root = createRoot(fixture);
  let restored = 0;

  function Pane() {
    const [ready, setReady] = useState(true);
    useEffect(
      () =>
        bindWorkspacePageCacheLifecycle(
          window,
          () => setReady(false),
          () => {
            restored++;
          }
        ),
      []
    );
    return createElement('section', null, ready ? 'Synthetic old reply' : '');
  }

  try {
    await act(async () => root.render(createElement(Pane)));
    assert.match(fixture.textContent ?? '', /Synthetic old reply/);
    await act(async () => {
      window.dispatchEvent(
        new dom.window.PageTransitionEvent('pagehide', { persisted: false })
      );
      assert.match(fixture.textContent ?? '', /Synthetic old reply/);
      window.dispatchEvent(
        new dom.window.PageTransitionEvent('pagehide', { persisted: true })
      );
      // Check before returning to the event loop, not after act flushes React.
      assert.doesNotMatch(fixture.textContent ?? '', /Synthetic old reply/);
    });
    window.dispatchEvent(
      new dom.window.PageTransitionEvent('pageshow', { persisted: false })
    );
    assert.equal(restored, 0);
    window.dispatchEvent(
      new dom.window.PageTransitionEvent('pageshow', { persisted: true })
    );
    assert.equal(restored, 1);
    assert.doesNotMatch(fixture.textContent ?? '', /Synthetic old reply/);
  } finally {
    await act(async () => root.unmount());
    window.dispatchEvent(
      new dom.window.PageTransitionEvent('pageshow', { persisted: true })
    );
    assert.equal(restored, 1);
    dom.window.close();
    for (const [key, descriptor] of previous) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
  }
});

test('persisted restore coalesces the fresh read and cannot reuse a pre-freeze result', async () => {
  const dom = new JSDOM();
  const browser = dom.window as unknown as Window;
  const reads: {
    signal: AbortSignal;
    complete: (items: { payload: unknown; isAdmin: boolean }) => void;
  }[] = [];
  let visible: unknown;
  const controller = createWorkspaceQualification(
    (signal) =>
      new Promise((complete) => {
        reads.push({ signal, complete });
      }),
    (next) => {
      visible = next.kind === 'ready' ? next.catalog.payload : undefined;
    }
  );
  const settle = () => new Promise<void>((resolve) => setImmediate(resolve));
  const unbind = bindWorkspacePageCacheLifecycle(
    browser,
    controller.hide,
    controller.refresh
  );
  try {
    controller.refresh();
    await settle();
    assert.equal(reads.length, 1);
    browser.dispatchEvent(
      new dom.window.PageTransitionEvent('pagehide', { persisted: true })
    );
    assert.equal(reads[0].signal.aborted, true);
    browser.dispatchEvent(
      new dom.window.PageTransitionEvent('pageshow', { persisted: true })
    );
    controller.refresh();
    await settle();
    assert.equal(reads.length, 2);
    reads[0].complete({ payload: ['expired model'], isAdmin: true });
    await settle();
    assert.equal(visible, undefined);
    reads[1].complete({ payload: [], isAdmin: false });
    await settle();
    assert.deepEqual(visible, []);
  } finally {
    unbind();
    controller.dispose();
    dom.window.close();
  }
});
