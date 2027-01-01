import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
const request = mock.fn(async (url: string, options: any) =>
  url.endsWith('/detail')
    ? {
        id: options.params.id,
        source: options.params.source,
        name: 'Model',
        repo_id: options.params.id
      }
    : {
        pagination: { page: 2, total: 28, totalPage: 2, perPage: 24 },
        items: [
          {
            source: options.params.source,
            id: 'org/model',
            repo_id: 'org/model'
          }
        ]
      }
);
const builtin = mock.fn(async () => ({
  items: [{ id: 1, name: 'builtin' }],
  pagination: { page: 1, total: 1, totalPage: 1, perPage: 24 }
}));
mock.module('@umijs/max', { namedExports: { request } });
mock.module(new URL('../index.ts', import.meta.url).href, {
  namedExports: { queryCatalogList: builtin }
});
const { queryCatalogPage, queryExternalItem, queryExternalCatalog } =
  await import('../external-catalog.ts');
test('builtin paging never leaks the synthetic source or contacts the external providers', async () => {
  const page = await queryCatalogPage({
    origin: 'builtin',
    page: 1,
    perPage: 24,
    categories: 'embedding'
  });
  assert.deepEqual(builtin.mock.calls[0].arguments[0], {
    page: 1,
    perPage: 24,
    categories: 'embedding'
  });
  assert.equal(page.items[0].origin, 'builtin');
  assert.equal(request.mock.callCount(), 0);
});
test('external pagination, category and cancellation use the same provider for every page', async () => {
  for (const source of ['model_scope', 'huggingface', 'nvcr']) {
    const token = {};
    const response = await queryCatalogPage(
      {
        origin: source,
        page: 2,
        perPage: 24,
        search: ' qwen ',
        categories: 'llm'
      },
      { token, skipErrorHandler: true }
    );
    const [url, options] = request.mock.calls.at(-1).arguments;
    assert.equal(url, '/model-catalog/external');
    assert.deepEqual(options.params, {
      source,
      page: 2,
      perPage: 24,
      search: 'qwen',
      categories: 'llm'
    });
    assert.equal(options.cancelToken, token);
    assert.equal(response.pagination.totalPage, 2);
    assert.equal(response.items[0].origin, source);
  }
});
test('HF mirror opt-in affects only public HF list and detail with no credential or URL override', async () => {
  const dom = new JSDOM('', { url: 'http://localhost/' });
  Object.assign(globalThis, { window: dom.window });
  try {
    const storage = dom.window.localStorage;
    storage.setItem('tokenflash:userInfo', JSON.stringify({ id: 19 }));
    const endpoint = 'https://hf-mirror.com';
    const mirror = await import('../../components/catalog/hf-endpoint.ts');
    assert.equal(mirror.getPublicHFEndpoint(), '');
    assert.equal(mirror.setPublicHFEndpoint(true), true);
    const signal = new AbortController().signal;
    for (const source of ['huggingface', 'model_scope', 'nvcr'] as const) {
      await queryExternalCatalog({
        source,
        search: 'test',
        page: 1,
        perPage: 24,
        hf_endpoint: 'https://other.invalid'
      });
      const params = request.mock.calls.at(-1)!.arguments[1].params;
      assert.equal(
        params.hf_endpoint,
        source === 'huggingface' ? endpoint : undefined
      );
      await queryExternalItem(
        { source, id: 'team/name', name: 'name', repo_id: 'team/name' },
        signal
      );
      const detail = request.mock.calls.at(-1)!.arguments[1].params;
      assert.equal(
        detail.hf_endpoint,
        source === 'huggingface' ? endpoint : undefined
      );
    }
    await queryExternalCatalog({
      source: 'huggingface',
      hf_token: 'private',
      token: 'secret',
      auth: 'bad',
      page: 1,
      perPage: 24
    });
    assert.deepEqual(request.mock.calls.at(-1)!.arguments[1].params, {
      source: 'huggingface',
      page: 1,
      perPage: 24,
      hf_endpoint: endpoint
    });
    const stale = queryExternalItem(
      {
        source: 'huggingface',
        id: 'team/name',
        name: 'name',
        repo_id: 'team/name'
      },
      signal
    );
    const stalePage = queryCatalogPage({
      origin: 'huggingface',
      page: 1,
      perPage: 24
    });
    mirror.setPublicHFEndpoint(false);
    await Promise.all([assert.rejects(stale), assert.rejects(stalePage)]);
    await queryCatalogPage({ origin: 'huggingface', page: 1, perPage: 24 });
    assert.ok(
      !('hf_endpoint' in request.mock.calls.at(-1)!.arguments[1].params)
    );
  } finally {
    dom.window.close();
    Reflect.deleteProperty(globalThis, 'window');
  }
});
test('details are scoped to source and canonical ID and reject a stale repository', async () => {
  const signal = new AbortController().signal;
  const item = {
    source: 'huggingface',
    id: 'org/model',
    repo_id: 'org/model',
    name: 'Model'
  };
  assert.equal((await queryExternalItem(item, signal)).repo_id, item.id);
  const [url, options] = request.mock.calls.at(-1).arguments;
  assert.equal(url, '/model-catalog/external/detail');
  assert.equal(options.signal, signal);
  assert.deepEqual(options.params, { source: item.source, id: item.id });
  await assert.rejects(
    queryExternalItem({ ...item, repo_id: 'other/model' }, signal)
  );
});
