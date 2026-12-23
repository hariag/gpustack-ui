import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  createModelConfigReviewClient,
  projectModelConfigBackends,
  validModelConfigName,
  type ModelConfigInput
} from '../model-config-review-contract';

const signal = new AbortController().signal;
const dto: ModelConfigInput = {
  name: 'Qwen3_0.6B',
  cluster_id: 9,
  source: 'huggingface',
  huggingface_repo_id: 'Qwen/Qwen3-0.6B',
  backend: 'vLLM'
};
const catalog = {
  items: [
    {
      backend_name: 'vLLM',
      enabled: true,
      is_built_in: true,
      versions: [
        { version: '0.33.0' },
        { version: '0.15.1', is_deprecated: true }
      ],
      env: { secret: 'never project' }
    },
    { backend_name: 'SGLang', enabled: true, is_built_in: true, versions: [] },
    { backend_name: 'Custom', enabled: true, is_built_in: false, versions: [] }
  ]
};
const ok = {
  id: 77,
  name: dto.name,
  cluster_id: 9,
  owner_principal_id: 7,
  replicas: 0,
  ready_replicas: 0,
  source: 'huggingface',
  huggingface_repo_id: 'Qwen/Qwen3-0.6B',
  backend: 'vLLM'
};
function fake(
  opts: {
    role?: string;
    admin?: boolean;
    origin?: number;
    owner?: number;
    missing?: boolean;
    response?: unknown;
    status?: number;
  } = {}
) {
  const calls: Array<{
    path: string;
    scope: string | null;
    method: string;
    body?: unknown;
  }> = [];
  const client = createModelConfigReviewClient(
    async (uri, init) => {
      const path = String(uri);
      const headers = new Headers(init?.headers);
      calls.push({
        path,
        scope: headers.get('X-Organization-Id'),
        method: init?.method ?? 'GET',
        body: init?.body ? JSON.parse(String(init.body)) : undefined
      });
      if (path === '/v2/users/me')
        return Response.json({
          id: opts.origin ?? 11,
          is_admin: opts.admin ?? false,
          is_active: true
        });
      if (path === '/v2/users/me/organizations')
        return Response.json([
          {
            organization: { id: 7, is_platform: false, is_personal: false },
            role: opts.role ?? 'owner'
          }
        ]);
      if (path.startsWith('/v2/clusters?')) {
        const rows = opts.missing
          ? []
          : [
              { id: 9, name: 'Owned Nine', owner_principal_id: opts.owner ?? 7 }
            ];
        return Response.json({
          items: rows,
          pagination: { page: 1, perPage: 20, total: rows.length }
        });
      }
      if (path.startsWith('/v2/models?'))
        return Response.json({
          items: [],
          pagination: { page: 1, perPage: 20, total: 0 }
        });
      if (path === '/v2/inference-backends/list?cluster_id=9')
        return Response.json(catalog);
      if (path === '/v2/models' && init?.method === 'POST')
        return Response.json(opts.response ?? ok, {
          status: opts.status ?? 200
        });
      return assert.fail('unexpected fetch ' + path);
    },
    { actorId: 11, organizationId: 7 }
  );
  return { calls, client };
}

test('native model names are repeatable; catalog projection contains only approved tenant built-ins and versions', () => {
  for (let i = 0; i < 4; i++)
    assert.equal(validModelConfigName('Qwen3_0.6B'), true);
  for (const name of ['', ' bad', 'a/unsafe', 'a'.repeat(64)])
    assert.equal(validModelConfigName(name), false);
  assert.deepEqual(projectModelConfigBackends(catalog), [
    { name: 'vLLM', versions: ['0.33.0'] },
    { name: 'SGLang', versions: [] }
  ]);
  assert.throws(
    () =>
      projectModelConfigBackends({
        items: [catalog.items[0], catalog.items[0]]
      }),
    { status: 502 }
  );
});

test('preflight requires the live actor and scope; only qualified managed cluster and deployment reads', async () => {
  const f = fake();
  assert.equal((await f.client.prepare(signal)).rows[0].id, 9);
  assert.deepEqual(
    f.calls.map((x) => x.scope),
    [null, null, '7', '7']
  );
  assert.match(f.calls[3].path, /mine=true/);
  for (const opts of [{ role: 'member' }, { origin: 20 }, { owner: 8 }]) {
    const wrong = fake(opts);
    await assert.rejects(wrong.client.prepare(signal));
    assert.equal(
      wrong.calls.some((x) => x.method === 'POST'),
      false
    );
  }
  assert.equal(
    (await fake({ admin: true, role: 'member' }).client.prepare(signal)).rows
      .length,
    1
  );
});

test('ordinary scoped model data stays legitimate but can only save zero replicas and no route', async () => {
  const { calls, client } = fake({
    response: { ...ok, backend_version: '0.33.0' }
  });
  const supplied = {
    ...dto,
    backend_version: '0.33.0',
    description: 'Review only',
    replicas: 60,
    enable_model_route: true,
    owner_principal_id: 99,
    run_command: 'must-not-copy'
  };
  assert.deepEqual(await client.save(supplied, 1, signal), {
    id: 77,
    name: dto.name
  });
  const post = calls.filter((x) => x.method === 'POST');
  assert.equal(post.length, 1);
  assert.deepEqual(post[0], {
    path: '/v2/models',
    scope: '7',
    method: 'POST',
    body: {
      name: dto.name,
      cluster_id: 9,
      description: 'Review only',
      source: 'huggingface',
      huggingface_repo_id: 'Qwen/Qwen3-0.6B',
      backend: 'vLLM',
      backend_version: '0.33.0',
      replicas: 0,
      categories: ['llm'],
      enable_model_route: false
    }
  });
  assert.equal(calls[2].scope, '7');
  assert.equal(calls[3].path, '/v2/inference-backends/list?cluster_id=9');
});

test('shared, vanished, stale-role, unsupported profile or corrupted result never switches scope or retries', async () => {
  for (const [opts, expected] of [
    [{ role: 'member' }, 403],
    [{ missing: true }, 409],
    [{ status: 409 }, 409],
    [{ response: { ...ok, owner_principal_id: 8 } }, 502],
    [{ response: { ...ok, replicas: 1 } }, 502]
  ] as const) {
    const { calls, client } = fake(opts);
    await assert.rejects(client.save(dto, 1, signal), { status: expected });
    const posts = calls.filter((x) => x.method === 'POST');
    assert.equal(
      posts.length,
      [403, 409].includes(expected) && !('status' in opts) ? 0 : 1
    );
    assert.ok(posts.every((p) => p.scope === '7'));
  }
  const { calls, client } = fake();
  await assert.rejects(
    client.save(
      { ...dto, huggingface_repo_id: 'https://wrong.example/model' },
      1,
      signal
    ),
    { status: 422 }
  );
  await assert.rejects(
    client.save({ ...dto, backend_version: '0.15.1' }, 1, signal),
    { status: 409 }
  );
  assert.equal(calls.filter((x) => x.method === 'POST').length, 0);
});
