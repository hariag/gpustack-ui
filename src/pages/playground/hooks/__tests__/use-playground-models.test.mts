import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import test, { mock } from 'node:test';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';

const query = mock.fn(async (_params: unknown): Promise<any> => ({ data: [] }));
mock.module(new URL('../../apis/index.ts', import.meta.url).href, {
  namedExports: { queryModelsList: query }
});
const { usePlaygroundModels } = await import('../use-playground-models');

test('preserves the last usable model list, ignores stale refreshes and recovers on retry', async (t) => {
  const dom = new JSDOM('<div id="app"></div>');
  Object.defineProperties(globalThis, {
    window: { configurable: true, value: dom.window },
    document: { configurable: true, value: dom.window.document },
    navigator: { configurable: true, value: dom.window.navigator },
    IS_REACT_ACT_ENVIRONMENT: { configurable: true, value: true }
  });
  const root = createRoot(document.getElementById('app')!);
  t.after(async () => {
    await act(async () => root.unmount());
    dom.window.close();
  });
  let current!: ReturnType<typeof usePlaygroundModels>;
  function Harness() {
    current = usePlaygroundModels('embedding');
    return null;
  }
  await act(async () => root.render(createElement(Harness)));
  assert.deepEqual(query.mock.calls[0].arguments[0], {
    categories: 'embedding',
    with_meta: true
  });
  assert.equal(current.loading, false);
  assert.equal(current.failed, false);
  assert.equal(current.items.length, 0);
  let resolveOlder!: (data: unknown) => void;
  query.mock.mockImplementationOnce(
    () =>
      new Promise((resolve) => {
        resolveOlder = resolve;
      })
  );
  let older!: Promise<void>;
  await act(async () => {
    older = current.refresh();
  });
  assert.equal(current.loading, true);
  query.mock.mockImplementationOnce(async () => ({
    data: [{ id: 'new', meta: { version: 2 } }]
  }));
  await act(async () => current.refresh());
  await act(async () => {
    resolveOlder({ data: [{ id: 'old' }] });
    await older;
  });
  assert.deepEqual(current.items, [
    { label: 'new', value: 'new', meta: { version: 2 } }
  ]);
  query.mock.mockImplementationOnce(async () => {
    throw new Error('unavailable');
  });
  await act(async () => current.refresh());
  assert.equal(current.failed, true);
  assert.equal(current.items[0].value, 'new');
  await act(async () => current.refresh());
  assert.equal(current.failed, false);
  assert.equal(current.items.length, 0);
});
