import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  createProtectedClient,
  resolveProtectedAuthority
} from '../protected-playground-contract';

const owner = {
  id: 32,
  value: 'org:32',
  role: 'owner' as const,
  label: 'Org A'
};
const session = { actorId: 11, organizationId: 32, sessionEpoch: 1 };
const signal = () => new AbortController().signal;
const model = 'synthetic/approved';
function response(data: unknown, status = 200, version = 'native-review-2') {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json',
      'x-gpustack-workspace-contract': version,
      'cache-control': 'no-store'
    }
  });
}
const models = (name = model) => ({
  object: 'list',
  data: [{ object: 'model', id: name }]
});

test('requires an explicit qualified organization and secure review origin', () => {
  const https = { protocol: 'https:', hostname: 'example.invalid' };
  assert.ok(resolveProtectedAuthority(true, owner, 11, 1, https));
  assert.ok(
    resolveProtectedAuthority(true, { ...owner, role: 'member' }, 11, 1, https)
  );
  assert.equal(
    resolveProtectedAuthority(false, owner, 11, 1, https),
    undefined
  );
  assert.equal(
    resolveProtectedAuthority(
      true,
      { ...owner, value: 'personal' },
      11,
      1,
      https
    ),
    undefined
  );
  assert.equal(resolveProtectedAuthority(true, owner, 32, 1, https), undefined);
  assert.equal(
    resolveProtectedAuthority(true, owner, 11, 1, {
      ...https,
      protocol: 'http:'
    }),
    undefined
  );
  assert.ok(
    resolveProtectedAuthority(true, owner, 11, 1, {
      protocol: 'http:',
      hostname: '127.0.0.1'
    })
  );
});

test('one single protected POST; same scope, expected actor, no retry or ordinary endpoint', async () => {
  const paths: string[] = [];
  const fetcher: typeof fetch = async (input, init) => {
    const path = String(input);
    paths.push(path);
    assert.equal(init?.credentials, 'same-origin');
    assert.equal(init?.redirect, 'error');
    assert.equal(init?.cache, 'no-store');
    const headers = new Headers(init?.headers);
    if (path === '/v2/users/me') {
      assert.equal(headers.get('x-organization-id'), null);
      assert.equal(headers.get('x-gpustack-workspace-actor'), null);
      return response({ id: 11 });
    }
    assert.equal(headers.get('x-organization-id'), '32');
    assert.equal(headers.get('x-gpustack-workspace-actor'), '11');
    assert.equal(
      headers.get('x-gpustack-workspace-contract'),
      'native-review-2'
    );
    if (path.endsWith('/models')) return response(models());
    assert.deepEqual(JSON.parse(String(init?.body)), {
      model,
      messages: [{ role: 'user', content: 'hello' }],
      max_tokens: 64,
      stream: false
    });
    return response({
      id: 'fixture',
      choices: [{ message: { role: 'assistant', content: 'safe result' } }]
    });
  };
  assert.equal(
    await createProtectedClient(fetcher, session).send(
      model,
      'hello',
      signal()
    ),
    'safe result'
  );
  assert.deepEqual(paths, [
    '/v2/users/me',
    '/internal/workspace-protected/v1/models',
    '/internal/workspace-protected/v1/chat/completions',
    '/v2/users/me'
  ]);
});

test('missing or old capability, revocation, model change and actor mismatch cannot send', async () => {
  for (const outcome of ['older', 'revoked', 'route', 'actor']) {
    let post = 0;
    const fetcher: typeof fetch = async (input, init) => {
      if (init?.method === 'POST') post++;
      if (String(input) === '/v2/users/me')
        return response({ id: outcome === 'actor' ? 12 : 11 });
      if (outcome === 'older')
        return response(models(), 200, 'native-review-1');
      if (outcome === 'revoked') return response({}, 403);
      return response(models('synthetic/changed-route'));
    };
    await assert.rejects(
      createProtectedClient(fetcher, session).send(model, 'hello', signal())
    );
    assert.equal(post, 0);
  }
});

test('browser actor changes after successful execution; do not return prior response', async () => {
  let me = 0,
    count = 0;
  const fetcher: typeof fetch = async (input) => {
    if (String(input) === '/v2/users/me')
      return response({ id: ++me === 1 ? 11 : 12 });
    if (String(input).endsWith('/models')) return response(models());
    count++;
    return response({
      id: 'test',
      choices: [{ message: { role: 'assistant', content: 'old' } }]
    });
  };
  await assert.rejects(
    createProtectedClient(fetcher, session).send(model, 'hello', signal())
  );
  assert.equal(count, 1);
});

test('attempt interrupted after actual POST is discarded with no replay', async () => {
  const abort = new AbortController();
  let count = 0;
  const fetcher: typeof fetch = async (path) => {
    if (String(path) === '/v2/users/me') return response({ id: 11 });
    if (String(path).endsWith('/models')) return response(models());
    count++;
    abort.abort();
    return response({
      id: 'fixture',
      choices: [{ message: { role: 'assistant', content: 'late' } }]
    });
  };
  await assert.rejects(
    createProtectedClient(fetcher, session).send(model, 'hello', abort.signal),
    { name: 'AbortError' }
  );
  assert.equal(count, 1);
});
