import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { RecipeOrigin } from '../../../config/recipes';

mock.module('@ant-design/icons', {
  namedExports: { ExportOutlined: () => null }
});
mock.module('@umijs/max', {
  namedExports: {
    useIntl: () => ({
      formatMessage: ({ id }: any, values?: any) =>
        values?.source ? 'From ' + values.source : id
    })
  }
});

const { default: RecipeSource } = await import('../recipe-source');
const render = (origin: RecipeOrigin, linkOnly = false) =>
  renderToStaticMarkup(createElement(RecipeSource, { origin, linkOnly }));

test('the list and builder link the username to the reviewed contribution without a tooltip', () => {
  const profile = 'https://github.com/Example-Dev';
  const issue = 'https://github.com/tokenflash/tokenflash/issues/1234';
  const report = 'https://example.org/run#metrics';
  for (const [url, expected] of [
    [issue, 'https://www.fanttec.com/'],
    [report, report],
    [undefined, profile],
    ['javascript:void(0)', profile],
    ['https://', profile],
    ['https://user@example.org', profile]
  ] as const) {
    for (const linkOnly of [false, true]) {
      const html = render(
        { source: 'tokenflash-recipes', contributor: 'Example-Dev', url },
        linkOnly
      );
      assert.match(html, /manage.community .*\(<a .*?>@Example-Dev<\/a>\)/);
      assert.ok(html.includes(`href="${expected}"`));
      assert.doesNotMatch(html, /title=/);
    }
  }
});

test('uncredited community profiles show only Community in both views', () => {
  for (const linkOnly of [false, true]) {
    const html = render(
      {
        source: 'tokenflash-recipes',
        community: true,
        url: 'https://github.com/tokenflash/tokenflash/issues/71'
      },
      linkOnly
    );
    assert.equal(html, '<span>models.recipe.manage.community</span>');
  }
});

test('the list groups providers while builder links identify the original source', () => {
  for (const [source, label] of [
    ['tokenflash-recipes', 'TokenFlash'],
    ['tokenflash-catalog', 'TokenFlash'],
    ['vllm-recipes', 'vLLM Recipes'],
    ['vllm-omni', 'vLLM Recipes'],
    ['sgl-cookbook', 'SGLang Cookbook'],
    ['custom', 'models.recipe.manage.source.custom'],
    ['custom-catalog', 'models.recipe.manage.source.custom']
  ]) {
    assert.equal(render({ source }), `<span>${label}</span>`);
  }
  const url = 'https://example.org/omni';
  const link = render({ source: 'vllm-omni', url }, true);
  assert.match(link, /From vLLM-Omni Recipes/);
  assert.ok(link.includes(`href="${url}"`));
});

test('local, unattributed and upstream configurations retain their own sources', () => {
  assert.match(
    render({ source: 'custom', contributor: 'someone' }),
    /manage.source.custom/
  );
  assert.equal(
    render({ source: 'tokenflash-recipes' }),
    '<span>TokenFlash</span>'
  );
  assert.equal(
    render({ source: 'tokenflash-recipes', contributor: 'org/repo' }, true),
    ''
  );
  assert.equal(
    render({ source: 'vllm-recipes', url: 'file:///invalid' }, true),
    ''
  );
  assert.match(
    render({ source: 'vllm-recipes', url: 'https://recipes.vllm.ai/' }, true),
    /From vLLM Recipes/
  );
});

test('plain provider labels use the requested class', () => {
  const html = renderToStaticMarkup(
    createElement(RecipeSource, {
      origin: { source: 'vllm-recipes' },
      className: 'source'
    })
  );
  assert.equal(html, '<span class="source">vLLM Recipes</span>');
});
