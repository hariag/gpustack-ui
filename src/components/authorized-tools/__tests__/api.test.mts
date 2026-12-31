import assert from 'node:assert/strict';
import test, { mock } from 'node:test';

type RequestOptions = {
  signal: AbortSignal;
  data?: Record<string, unknown>;
  method: string;
};
const request = mock.fn(
  async (_url: string, _options: RequestOptions): Promise<unknown> => undefined
);
mock.module('@umijs/max', { namedExports: { request } });
const { callSearch } = await import('../api');

const grant = {
  slug: 'microsoft-learn',
  name: 'Microsoft Learn',
  tool: 'microsoft_docs_search',
  revision: 2,
  scope_id: 15,
  actor_id: 3
};
const allowed = {
  actor_id: grant.actor_id,
  scope_id: grant.scope_id,
  tools: [{ ...grant, allowed: true }]
};

test('a changed actor, revision or account scope cannot send a stale preview', async () => {
  for (const data of [
    { ...allowed, actor_id: 7 },
    { ...allowed, scope_id: 6 },
    { ...allowed, tools: [{ ...grant, revision: 8, allowed: true }] },
    { ...allowed, tools: [] }
  ]) {
    request.mock.resetCalls();
    request.mock.mockImplementation(async () => data);
    await assert.rejects(
      callSearch(grant, 'Azure', 'playground', new AbortController().signal),
      /stale-grant/
    );
    assert.deepEqual(
      request.mock.calls.map((c) => c.arguments[1].method),
      ['GET']
    );
  }
});

test('cancelling while permissions refresh prevents a remote call', async () => {
  request.mock.resetCalls();
  const controller = new AbortController();
  const pending = Promise.withResolvers<typeof allowed>();
  request.mock.mockImplementation(async () => pending.promise);
  const call = callSearch(grant, 'Azure', 'playground', controller.signal);
  controller.abort();
  pending.resolve(allowed);
  await assert.rejects(call, /stale-grant/);
  assert.equal(request.mock.callCount(), 1);
  assert.ok(request.mock.calls[0].arguments[1].signal.aborted);
});

test('a response for a different request or service never reaches the draft', async () => {
  for (const invalid of [
    { call_id: 'stale' },
    { slug: 'openai-docs' },
    { text: '' }
  ]) {
    request.mock.resetCalls();
    request.mock.mockImplementation(async (_url, options) => {
      if (options.method === 'GET') return allowed;
      return { ...options.data, text: 'untrusted', ...invalid };
    });
    await assert.rejects(
      callSearch(grant, 'Azure', 'playground', new AbortController().signal),
      /invalid-search-response/
    );
    const payload = request.mock.calls[1].arguments[1].data!;
    assert.equal(payload.source, 'playground');
    assert.deepEqual(Object.keys(payload).sort(), [
      'call_id',
      'query',
      'revision',
      'scope_id',
      'slug',
      'source'
    ]);
  }
});
