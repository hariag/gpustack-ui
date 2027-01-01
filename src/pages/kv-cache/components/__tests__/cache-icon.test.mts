import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { mock, test } from 'node:test';
import { act, createElement, type ComponentProps } from 'react';
import { createRoot } from 'react-dom/client';
import { renderToStaticMarkup } from 'react-dom/server';

mock.module('@tokenflash/core-ui', {
  namedExports: {
    IconFont: ({ type }: { type: string }) =>
      createElement('i', { 'data-glyph': type })
  }
});
const { default: CacheIcon } = await import('../cache-icon');
const markup = (props: ComponentProps<typeof CacheIcon>) =>
  renderToStaticMarkup(createElement(CacheIcon, props));

test('every built-in provider and L2 backend mark ships with the frontend', () => {
  for (const file of [
    'lmcache.png',
    'mooncake.png',
    'xsky.png',
    'redis.svg',
    's3.svg'
  ]) {
    const path = '/static/tokenflash/cache/' + file;
    const asset = new URL('../../../../../public' + path, import.meta.url);
    assert.ok(statSync(asset).size > 0);
    const html = markup({ icon: '/static/catalog_icons/' + file + '?v=1' });
    assert.ok(html.includes('src="' + path + '"'));
    assert.match(html, /alt=""/);
    assert.match(html, /width="16".*height="16"/);
  }
  assert.match(
    markup({ icon: '/static/catalog_icons/LMCache.png', size: 40 }),
    /lmcache\.png.*width="40".*height="40"/
  );
  assert.match(markup({ icon: '   ' }), /data-glyph="icon-storage-outlined"/);
  assert.ok(
    markup({ icon: 'https://example.test/custom/lmcache.png' }).includes(
      'src="https://example.test/custom/lmcache.png"'
    )
  );
});
test('a failed image shows a glyph and does not prevent a different selection from loading', async () => {
  const dom = new JSDOM('<div id="root"></div>');
  const container = dom.window.document.getElementById('root')!;
  const before = {
    window: globalThis.window,
    document: globalThis.document,
    IS_REACT_ACT_ENVIRONMENT: (globalThis as any).IS_REACT_ACT_ENVIRONMENT
  };
  Object.assign(globalThis, {
    window: dom.window,
    document: dom.window.document,
    IS_REACT_ACT_ENVIRONMENT: true
  });
  const root = createRoot(container);
  try {
    await act(async () =>
      root.render(
        createElement(CacheIcon, {
          icon: '/custom.png',
          fallbackGlyph: 'icon-server-fill'
        })
      )
    );
    await act(async () => {
      container
        .querySelector('img')!
        .dispatchEvent(new dom.window.Event('error'));
    });
    assert.equal(container.querySelector('img'), null);
    assert.ok(container.querySelector('[data-glyph="icon-server-fill"]'));
    await act(async () =>
      root.render(
        createElement(CacheIcon, { icon: '/static/catalog_icons/redis.svg' })
      )
    );
    assert.equal(
      container.querySelector('img')?.getAttribute('src'),
      '/static/tokenflash/cache/redis.svg'
    );
  } finally {
    await act(async () => root.unmount());
    Object.assign(globalThis, before);
    dom.window.close();
  }
});
