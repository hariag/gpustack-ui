import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { after, mock, test } from 'node:test';
import { act, createElement, Fragment } from 'react';
import { createRoot } from 'react-dom/client';

const dom = new JSDOM(
  '<html lang="en"><body><div id="root"></div></body></html>'
);
Object.defineProperties(globalThis, {
  window: { value: dom.window, configurable: true },
  document: { value: dom.window.document, configurable: true },
  IS_REACT_ACT_ENVIRONMENT: { value: true, configurable: true }
});
after(() => dom.window.close());

let locale = 'zh-CN';
mock.module('@umijs/max', { namedExports: { useIntl: () => ({ locale }) } });
const { default: DocumentLanguage } = await import('../document-language.tsx');

test('document language follows the active UI without replacing or clearing the page', async () => {
  const root = createRoot(document.getElementById('root')!);
  const render = () =>
    root.render(
      createElement(
        Fragment,
        null,
        createElement(DocumentLanguage),
        createElement('input')
      )
    );
  try {
    await act(async () => render());
    const input = document.querySelector('input')!;
    input.value = 'draft';
    assert.equal(document.documentElement.lang, 'zh-CN');
    for (locale of ['ja-JP', 'ru-RU', 'tr-TR', 'en-US', 'zh-CN']) {
      await act(async () => render());
      assert.equal(document.documentElement.lang, locale);
      assert.equal(document.querySelector('input'), input);
      assert.equal(input.value, 'draft');
    }
  } finally {
    await act(async () => root.unmount());
  }
});
