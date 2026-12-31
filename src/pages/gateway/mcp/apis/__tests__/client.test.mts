import assert from 'node:assert/strict';
import { mock, test } from 'node:test';

const calls: { url: string; options: any }[] = [];
mock.module('@umijs/max', {
  namedExports: {
    request: async (url: string, options: any) => {
      calls.push({ url, options });
      return { items: [] };
    }
  }
});
const { loadWorkspace, updateAccess, createClient, revokeClient, callTool } =
  await import('../index.ts');

test('incompatible registry is rejected without a legacy retry', async () => {
  await assert.rejects(
    loadWorkspace(new AbortController().signal),
    /unsupported-mcp-workspace/
  );
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, '/gateway/mcp');
});

test('all posts use the action header and carry the selected scope and revision', async () => {
  calls.length = 0;
  const scope_id = 3;
  await updateAccess('docs/test', {
    scope_id,
    revision: 2,
    enabled: false,
    user_ids: [],
    allow_external: false
  });
  await createClient({
    scope_id,
    label: 'Work laptop',
    slugs: ['docs'],
    days: 2
  });
  await revokeClient('device/a', scope_id);
  await callTool({
    slug: 'docs',
    scope_id,
    revision: 3,
    query: 'deployment',
    call_id: '1'
  });
  assert.ok(
    calls.every(
      ({ options }) =>
        options.method === 'POST' &&
        options.data.scope_id === 3 &&
        options.headers['X-TokenFlash-Action'] === '1' &&
        options.skipErrorHandler
    )
  );
  assert.equal(calls[0].url, '/gateway/mcp/tools/docs%2Ftest');
  assert.equal(calls[0].options.data.revision, 2);
  assert.equal(calls[1].url, '/gateway/mcp/clients');
  assert.equal(calls[2].url, '/gateway/mcp/clients/device%2Fa/revoke');
  assert.equal(calls[3].options.data.source, 'console');
  assert.equal(calls[3].options.data.revision, 3);
});
