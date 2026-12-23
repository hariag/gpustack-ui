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
    useIntl: () => ({ formatMessage: ({ id }: { id: string }) => id })
  }
});
mock.module('@/utils/install-fetch', {
  namedExports: { getNativeManagementFetch: () => transport }
});
mock.module('antd', {
  namedExports: {
    Alert: 'aside',
    Button: 'button',
    Typography: { Title: 'h2', Paragraph: 'p', Text: 'span' }
  }
});

test('scope-keyed cluster view announces loading, suppresses late rows and exposes no operational actions', async () => {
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
  const { default: View } = await import('../visible-clusters');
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
    assert.equal(status(), 'workspace.loadingClusters');
    assert.equal(requested.length, 1, 'only one GET on StrictMode mount');
    await act(async () =>
      requested[0].finish(
        Response.json({ items: [{ id: 1, name: 'Old visible' }] })
      )
    );
    assert.match(target.textContent!, /Old visible/);
    await render(2);
    assert.doesNotMatch(target.textContent!, /Old visible/);
    assert.equal(status(), 'workspace.loadingClusters');
    assert.equal(document.activeElement, scope, 'do not steal selector focus');
    await render(3);
    assert.deepEqual(
      requested.map((request) => request.scope),
      ['1', '2', '3']
    );
    assert.equal(requested[1].signal?.aborted, true);
    await act(async () =>
      requested[2].finish(
        Response.json({ items: [{ id: 3, name: 'Shared new' }] })
      )
    );
    await act(async () =>
      requested[1].finish(
        Response.json({ items: [{ id: 2, name: 'Slow old' }] })
      )
    );
    assert.match(target.textContent!, /Shared new/);
    assert.doesNotMatch(target.textContent!, /Slow old|Old visible/);
    assert.equal(
      target.querySelectorAll('a, button').length,
      0,
      'cluster rows have no operational action'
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
