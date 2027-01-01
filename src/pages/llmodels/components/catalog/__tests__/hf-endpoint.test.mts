import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { after, mock, test } from 'node:test';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';

const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost/' });
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  IS_REACT_ACT_ENVIRONMENT: true
});
const { getPublicHFEndpoint, setPublicHFEndpoint, usePublicHFEndpoint } =
  await import('../hf-endpoint.ts');
after(() => dom.window.close());
const storage = dom.window.localStorage;
const user = (id: number) =>
  storage.setItem('tokenflash:userInfo', JSON.stringify({ id }));
const scope = (id: number, kind = 'organization') =>
  storage.setItem(
    'tokenflash:tenant_scope',
    JSON.stringify({ id, kind, role: 'member' })
  );
const mirror = 'https://hf-mirror.com';

test('opt-in stays with one user in one scope, including same numeric personal and org ids', () => {
  assert.equal(setPublicHFEndpoint(true), false);
  user(19);
  assert.equal(getPublicHFEndpoint(), '');
  assert.equal(setPublicHFEndpoint(true), true);
  assert.equal(getPublicHFEndpoint(), mirror);
  scope(4);
  assert.equal(getPublicHFEndpoint(), '');
  assert.equal(setPublicHFEndpoint(true), true);
  scope(8);
  assert.equal(getPublicHFEndpoint(), '');
  scope(4, 'personal');
  assert.equal(getPublicHFEndpoint(), '');
  scope(4);
  assert.equal(getPublicHFEndpoint(), mirror);
  user(20);
  assert.equal(getPublicHFEndpoint(), '');
  user(19);
  assert.equal(setPublicHFEndpoint(false), true);
  assert.equal(getPublicHFEndpoint(), '');
  storage.setItem(
    'tokenflash:tenant_scope',
    JSON.stringify({ kind: 'platform_all' })
  );
  assert.equal(getPublicHFEndpoint(), mirror);
});

test('a cleared tenant scope cannot reactivate the global mirror while headers still address the prior org', async () => {
  const { getCurrentTenantScope, clearTenantScope } =
    await import('../../../../../tenant/scope-store.ts');
  user(19);
  storage.setItem(
    'tokenflash:tenant_scope',
    JSON.stringify({ kind: 'platform_all' })
  );
  setPublicHFEndpoint(true);
  scope(8);
  assert.equal(getCurrentTenantScope().kind, 'organization');
  storage.removeItem('tokenflash:tenant_scope');
  try {
    assert.equal(getPublicHFEndpoint(), '');
    assert.equal(setPublicHFEndpoint(true), false);
  } finally {
    clearTenantScope();
  }
});

test('storage corruption and malformed identity always fall back to platform', () => {
  storage.clear();
  user(19);
  scope(4);
  setPublicHFEndpoint(true);
  for (const key of Object.keys(storage)) {
    if (key !== 'tokenflash:userInfo' && key !== 'tokenflash:tenant_scope')
      storage.setItem(key, 'https://unapproved.invalid');
  }
  assert.equal(getPublicHFEndpoint(), '');
  setPublicHFEndpoint(true);
  storage.setItem('tokenflash:tenant_scope', '{');
  assert.equal(getPublicHFEndpoint(), '');
  assert.equal(setPublicHFEndpoint(true), false);
  scope(4);
  storage.setItem('tokenflash:userInfo', '{');
  assert.equal(getPublicHFEndpoint(), '');
  assert.equal(setPublicHFEndpoint(true), false);
});

test('mounted consumers react to same-tab updates, cross-tab account and tenant changes', async () => {
  storage.clear();
  user(22);
  scope(5);
  const element = dom.window.document.getElementById('root')!;
  const root = createRoot(element);
  function Status() {
    return usePublicHFEndpoint() || 'default';
  }
  await act(async () => root.render(createElement(Status)));
  try {
    assert.equal(element.textContent, 'default');
    await act(async () => {
      setPublicHFEndpoint(true);
    });
    assert.equal(element.textContent, mirror);
    await act(async () => {
      user(21);
      dom.window.dispatchEvent(
        new dom.window.StorageEvent('storage', { key: 'tokenflash:userInfo' })
      );
    });
    assert.equal(element.textContent, 'default');
    await act(async () => {
      user(22);
      dom.window.dispatchEvent(
        new dom.window.StorageEvent('storage', { key: 'tokenflash:userInfo' })
      );
    });
    assert.equal(element.textContent, mirror);
    await act(async () => {
      scope(7);
      dom.window.dispatchEvent(new dom.window.Event('tokenflash:tenant-change'));
    });
    assert.equal(element.textContent, 'default');
  } finally {
    await act(async () => root.unmount());
  }
});

test('Manage Sources offers the personal mirror and retains the built-in source drawer', async () => {
  storage.clear();
  user(42);
  scope(9);
  Object.assign(globalThis, {
    ResizeObserver: class {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  });
  for (const key of [
    'HTMLElement',
    'Element',
    'SVGElement',
    'Node',
    'MutationObserver',
    'ShadowRoot',
    'getComputedStyle'
  ] as const)
    Object.defineProperty(globalThis, key, {
      configurable: true,
      value: dom.window[key]
    });
  const file = (name: string) => new URL(name, import.meta.url).href;
  mock.module('@umijs/max', {
    namedExports: { useIntl: () => ({ formatMessage: ({ id }: any) => id }) }
  });
  mock.module('@tokenflash/core-ui', {
    namedExports: {
      useBodyScroll: () => ({ saveScrollHeight() {}, restoreScrollHeight() {} })
    }
  });
  mock.module(file('../../../../_components/source-config/drawer.tsx'), {
    defaultExport: ({ open }: any) => (open ? 'drawer open' : null)
  });
  mock.module(file('../../../../_components/source-config/probe.ts'), {
    namedExports: { querySourceProbe: () => null }
  });
  mock.module(file('../../../config/index.ts'), {
    namedExports: { catalogSourceTemplate: '' }
  });
  mock.module(file('../catalog-sources.module.less'), { defaultExport: {} });
  const { default: Manage } = await import('../catalog-source-entry.tsx');
  const { default: Toggle } = await import('../hf-endpoint-button.tsx');
  const element = dom.window.document.getElementById('root')!;
  const root = createRoot(element);
  try {
    await act(async () =>
      root.render(
        createElement('div', null, createElement(Manage), createElement(Toggle))
      )
    );
    await act(async () =>
      element
        .querySelector<HTMLButtonElement>('button[aria-haspopup="dialog"]')!
        .click()
    );
    const panel = document.querySelector('[role="dialog"]')!;
    assert.ok(panel.textContent?.includes(mirror));
    assert.ok(panel.textContent?.includes('HF_ENDPOINT'));
    assert.ok(panel.textContent?.includes('catalog.hub.hfMirrorHint'));
    assert.ok(panel.textContent?.includes('catalog.hub.hfMirrorScope'));
    await act(async () =>
      panel.querySelector<HTMLButtonElement>('[role="switch"]')!.click()
    );
    assert.equal(getPublicHFEndpoint(), mirror);
    assert.ok(element.textContent?.includes(mirror));
    assert.equal(
      element.querySelector('[role="switch"]')?.getAttribute('aria-checked'),
      'true'
    );
    await act(async () =>
      panel
        .querySelector<HTMLButtonElement>('button:not([role="switch"])')!
        .click()
    );
    assert.ok(element.textContent?.includes('drawer open'));
  } finally {
    await act(async () => root.unmount());
  }
});
