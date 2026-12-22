import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import test, { mock } from 'node:test';
import { act, createElement, StrictMode } from 'react';

const requested: {
  scope: string | null;
  signal?: AbortSignal | null;
  finish: (r: Response) => void;
}[] = [];
const transport: typeof fetch = (_path, init) =>
  new Promise((finish) => {
    requested.push({
      scope: new Headers(init?.headers).get('X-Organization-Id'),
      signal: init?.signal,
      finish
    });
  });
mock.module('@umijs/max', {
  namedExports: {
    useIntl: () => ({
      formatMessage: ({ id }: { id: string }) => id,
      formatNumber: (value: number) => String(value)
    })
  }
});
mock.module('@/utils/install-fetch', {
  namedExports: { getNativeManagementFetch: () => transport }
});
mock.module('antd', {
  namedExports: {
    Alert: 'aside',
    Button: 'button',
    Typography: { Title: 'h2', Paragraph: 'p' }
  }
});

const readout = (total: number) =>
  Response.json({
    group_by: ['date'],
    granularity: 'day',
    summary: { input_tokens: total - 1, output_tokens: 1, total_tokens: total }
  });
test('scope-keyed usage totals announce loading, never show old totals and have no export or write interaction', async () => {
  const dom = new JSDOM(
    '<!doctype html><button id="scope">Scope</button><div id="app"></div>',
    {
      url: 'http://localhost/',
      pretendToBeVisual: true
    }
  );
  const globals = {
    document: dom.window.document,
    window: dom.window,
    IS_REACT_ACT_ENVIRONMENT: true
  };
  const descriptors = new Map(
    Object.keys(globals).map((key) => [
      key,
      Object.getOwnPropertyDescriptor(globalThis, key)
    ])
  );
  for (const [key, value] of Object.entries(globals))
    Object.defineProperty(globalThis, key, { value, configurable: true });
  const { document } = dom.window;
  const { createRoot } = await import('react-dom/client');
  const { default: View } = await import('../self-usage');
  const target = document.getElementById('app')!;
  const scope = document.getElementById('scope')!;
  const root = createRoot(target);
  const render = (principalId: number) =>
    act(async () => {
      root.render(
        createElement(
          StrictMode,
          {},
          createElement(View, { principalId, key: principalId })
        )
      );
    });
  const status = () => target.querySelector('[role=status]')?.textContent;
  try {
    scope.focus();
    await render(1);
    assert.equal(status(), 'workspace.loadingUsage');
    assert.equal(requested.length, 1, 'only one GET on StrictMode mount');
    await act(async () => requested[0].finish(readout(157)));
    assert.match(target.textContent!, /157/);
    await render(2);
    assert.doesNotMatch(target.textContent!, /157/);
    assert.equal(status(), 'workspace.loadingUsage');
    assert.equal(document.activeElement, scope, 'do not steal selector focus');
    await render(3);
    assert.deepEqual(
      requested.map((request) => request.scope),
      ['1', '2', '3']
    );
    assert.equal(requested[1].signal?.aborted, true);
    await act(async () => requested[2].finish(readout(956)));
    await act(async () => requested[1].finish(readout(214)));
    assert.match(target.textContent!, /956/);
    assert.doesNotMatch(target.textContent!, /214|157/);
    assert.equal(
      target.querySelectorAll('a, button').length,
      0,
      'usage has no operational action'
    );
  } finally {
    await act(async () => root.unmount());
    dom.window.close();
    for (const [key, desc] of descriptors) {
      if (desc) Object.defineProperty(globalThis, key, desc);
      else Reflect.deleteProperty(globalThis, key);
    }
  }
});
