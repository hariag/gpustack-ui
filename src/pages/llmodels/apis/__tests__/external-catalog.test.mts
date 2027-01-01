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
const { queryCatalogPage, queryExternalItem } =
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
