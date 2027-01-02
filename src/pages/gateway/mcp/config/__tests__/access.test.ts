import assert from 'node:assert/strict';
import test from 'node:test';
import {
  accessState,
  browserLink,
  callId,
  clientConfig,
  clientState,
  externalOrigin,
  externalTools,
  failureKey,
  filterCatalog,
  workspaceKey
} from '../access';
import { clientExamples } from '../client-guides';
import type {
  McpCatalogItem,
  McpClient,
  McpTool,
  McpWorkspace
} from '../types';

const entry: McpCatalogItem = {
  name: 'Azure Docs',
  slug: 'azure',
  category: '开发文档',
  description: 'public reference',
  auth: 'none',
  endpoint: 'https://learn.example.org/mcp',
  provider: 'Example',
  source: 'https://example.org/docs',
  count: 3,
  pilot: 'search_docs',
  restrict: 'search',
  setupHint: ''
};
const tool: McpTool = {
  name: entry.name,
  tool: 'search_docs',
  slug: entry.slug,
  enabled: true,
  allowed: true,
  allow_external: true,
  user_ids: [2],
  revision: 1,
  updated_at: null
};
const client: McpClient = {
  id: 'a',
  label: 'Editor',
  slugs: ['azure', 'aws'],
  revoked: false,
  created_at: '2026-12-01T00:00:00Z',
  expires_at: '2026-12-10T00:00:00Z',
  path: '/v2/gateway/published/sample/mcp'
};
const workspace: McpWorkspace = {
  personal: false,
  scope_id: 1,
  actor_id: 2,
  can_manage: false,
  tools: [tool],
  catalog: [entry],
  clients: [client],
  events: []
};

test('the reviewed set, never pilot metadata, determines which services can be used', () => {
  const catalog = Array.from({ length: 50 }, (_, n) => ({
    ...entry,
    slug: 'service-' + n,
    name: 'Docs ' + n,
    auth: n === 4 ? ('oauth' as const) : ('none' as const)
  }));
  const tools = new Map(
    [4, 12, 37].map((n) => [
      catalog[n].slug,
      { ...tool, slug: catalog[n].slug }
    ])
  );
  const category = () => 'Documentation';
  const search = (status: string) =>
    filterCatalog(catalog, tools, { status }, category);
  assert.equal(search('listed').length, catalog.length - tools.size);
  assert.equal(search('reviewed').length, tools.size);
  assert.deepEqual(filterCatalog(catalog, tools, {}, category), catalog);
  const offline: McpCatalogItem = {
    ...entry,
    network: 'offline',
    scenario: 'inventory planning'
  };
  assert.deepEqual(
    filterCatalog(
      [entry, offline],
      tools,
      { network: 'offline', search: 'planning' },
      category
    ),
    [offline]
  );
  assert.deepEqual(
    filterCatalog([entry, offline], tools, { network: 'online' }, category),
    [entry]
  );
  assert.deepEqual(
    filterCatalog(
      catalog,
      tools,
      { category: entry.category, auth: 'oauth', search: ' SEARCH_docs ' },
      category
    ),
    [catalog[4]]
  );
  assert.equal(
    filterCatalog(catalog, tools, { search: 'documentation' }, category).length,
    50
  );
  assert.equal(accessState(), 'listed');
  assert.equal(accessState({ ...tool, enabled: false }), 'off');
  assert.equal(accessState({ ...tool, allowed: false }), 'restricted');
  assert.equal(accessState(tool), 'available');
});

test('client issuance excludes blocked destinations and missing, disabled or ungranted tools', () => {
  assert.deepEqual(externalTools(workspace), [tool]);
  assert.deepEqual(
    externalTools({
      ...workspace,
      catalog: [{ ...entry, availability: 'restricted' }]
    }),
    []
  );
  assert.deepEqual(externalTools({ ...workspace, catalog: [] }), []);
  for (const patch of [
    { enabled: false },
    { allow_external: false },
    { allowed: false }
  ]) {
    assert.deepEqual(
      externalTools({ ...workspace, tools: [{ ...tool, ...patch }] }),
      []
    );
  }
});

test('client status accounts for effective permissions, expiration and revocation', () => {
  const now = Date.parse('2026-12-02T00:00:00Z');
  const all = new Map(client.slugs.map((slug) => [slug, 1]));
  assert.equal(clientState(client, all, now), 'active');
  assert.equal(clientState(client, new Map([['aws', 1]]), now), 'partial');
  assert.equal(clientState(client, new Map(), now), 'paused');
  assert.equal(
    clientState({ ...client, revisions: { azure: 2, aws: 3 } }, all, now),
    'paused'
  );
  assert.equal(
    clientState(client, all, Date.parse(client.expires_at)),
    'expired'
  );
  assert.equal(clientState({ ...client, revoked: true }, all, now), 'revoked');
});

test('configuration is same-origin HTTPS and contains a placeholder only', () => {
  const origin = 'https://console.example.org:9443';
  assert.equal(
    externalOrigin(origin + '/', 'http://local.example.org'),
    origin
  );
  assert.equal(externalOrigin(undefined, origin), origin);
  assert.equal(externalOrigin('http://local.example.org', origin), undefined);
  assert.equal(externalOrigin('https://example.org/path', origin), undefined);
  assert.equal(clientConfig('http://localhost', client.path), undefined);
  for (const path of [
    '//example.org/mcp',
    '/v2/../bad',
    '/v2/tool?token=value',
    'javascript:alert(1)'
  ]) {
    assert.equal(clientConfig(origin, path), undefined);
  }
  const config = clientConfig(origin, client.path);
  assert.equal(config?.url, origin + client.path);
  const examples = (name: Parameters<typeof clientExamples>[0]) =>
    clientExamples(name, config!.url, origin, 'Token', 'MCP');
  assert.match(
    examples('Codex')[0].code,
    /bearer_token_env_var = "TOKENFLASH_MCP_TOKEN"/
  );
  const claude = JSON.parse(examples('Claude Code')[0].code).mcpServers
    .tokenflash;
  assert.equal(claude.type, 'http');
  assert.equal(claude.headers.Authorization, 'Bearer ${TOKENFLASH_MCP_TOKEN}');
  assert.match(examples('Hermes Agent')[0].code, /mcp_servers:\n {2}tokenflash:/);
  const [mcp, meta, schema] = examples('WorkBuddy').map((item) =>
    JSON.parse(item.code)
  );
  assert.equal(mcp.mcpServers.tokenflash.type, 'streamableHttp');
  assert.equal(meta.auth_mode, 'token');
  assert.equal(meta.minWorkbuddyVersion, '4.23.0');
  assert.equal(schema.fields[0].key, 'TOKENFLASH_MCP_TOKEN');
  assert.equal(schema.fields[0].type, 'password');
  assert.ok(!schema.fields[0].defaultValue);
  assert.equal(browserLink('https://person@example.org'), undefined);
  assert.equal(browserLink('javascript:alert(1)'), undefined);
});

test('scope changes remount drafts, UUIDs are fresh and errors never echo raw server data', () => {
  const key = workspaceKey(workspace);
  for (const patch of [
    { actor_id: 9 },
    { scope_id: 8 },
    { can_manage: true },
    { personal: true }
  ]) {
    assert.notEqual(key, workspaceKey({ ...workspace, ...patch }));
  }
  assert.match(
    callId(),
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/
  );
  assert.notEqual(callId(), callId());
  assert.equal(failureKey({ response: { status: 409 } }, 'error'), 'conflict');
  assert.equal(
    failureKey(new Error('private information'), 'unknownHint'),
    'unknownHint'
  );
});
