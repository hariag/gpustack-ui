import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  createInitializationClient,
  InitializationError,
  validOrganizationName
} from '../services/initialization';

const endpoint = '/v2/organization-initialization';
const policy = 'active-local-human-password-ready-v1';
const signal = new AbortController().signal;
const owner = { id: 8, label: 'Owner Eight' };
const input = { name: 'scope-review', initial_owner_id: 8 };
const success = {
  role: 'owner',
  organization: {
    id: 55,
    name: input.name,
    is_personal: false,
    is_platform: false
  },
  initial_owner: owner
};
const json = (value: unknown, status = 200) => Response.json(value, { status });

test('inputs reject reserved names, unsafe slug and invalid IDs before the network', async () => {
  for (const value of [
    'personal',
    'global',
    'system',
    'system-toolkit',
    'user-23',
    '0org',
    'Test-A',
    'a-',
    'a/b',
    'a'.repeat(64)
  ])
    assert.equal(validOrganizationName(value), false);
  for (const value of ['a', 'org9', 'review-test'])
    assert.equal(validOrganizationName(value), true);
  const c = createInitializationClient(async () =>
    assert.fail('must not use transport')
  );
  await assert.rejects(c.create({ ...input, initial_owner_id: 0 }, signal), {
    status: 422
  });
});

test('capability requires exact live actor and backend policy including monotonic cursor', async () => {
  const hits: Array<[string, RequestInit | undefined]> = [];
  const c = createInitializationClient(async (url, opts) => {
    hits.push([String(url), opts]);
    return String(url) === '/v2/users/me'
      ? json({ id: 42, is_admin: true })
      : json({ items: [owner], after: owner.id, policy });
  });
  await c.requireActor(42, signal);
  assert.deepEqual(await c.candidates('owner&admin', 5, signal), {
    items: [owner],
    after: 8
  });
  assert.equal(hits.length, 2);
  assert.equal(
    hits[1][0],
    endpoint + '/candidates?after=5&limit=20&q=owner%26admin'
  );
  for (const [, opts] of hits) {
    assert.equal(new Headers(opts?.headers).has('X-Organization-Id'), false);
    assert.equal(opts?.credentials, 'same-origin');
  }
  await assert.rejects(c.requireActor(41, signal), { status: 403 });
});

test('missing/forbidden rollout URLs and malformed policy or cursor fail without fallback', async () => {
  for (const response of [
    json({}, 403),
    json({}, 404),
    json({ items: [owner], after: 8, policy: 'unexpected' }),
    json({ items: [owner, owner], after: 8, policy }),
    json({ items: [owner], after: 9, policy })
  ]) {
    let n = 0;
    const c = createInitializationClient(async (url) => {
      assert.match(
        String(url),
        /^\/v2\/organization-initialization\/candidates\?/
      );
      n++;
      return response;
    });
    await assert.rejects(c.candidates('', 0, signal), InitializationError);
    assert.equal(n, 1);
  }
});

test('atomic POST forwards only whitelisted fields headerless and requires exact 201 acknowledgement', async () => {
  const c = createInitializationClient(async (url, opts) => {
    assert.equal(url, endpoint);
    assert.equal(opts?.method, 'POST');
    assert.equal(new Headers(opts?.headers).has('X-Organization-Id'), false);
    assert.equal(opts?.redirect, 'error');
    assert.deepEqual(JSON.parse(String(opts?.body)), {
      ...input,
      description: 'pilot'
    });
    return json(success, 201);
  });
  assert.deepEqual(
    await c.create(
      { ...input, description: 'pilot', scope_id: 99 } as typeof input,
      signal
    ),
    { id: 55, name: input.name, owner }
  );
});

test('409, malformed acknowledgement and network uncertainty do not replay or fall back', async () => {
  for (const response of [
    json({}, 409),
    json(success, 200),
    json({ ...success, initial_owner: { id: 99, label: 'Wrong' } }, 201),
    json(
      {
        ...success,
        organization: { ...success.organization, is_platform: true }
      },
      201
    ),
    new TypeError('network')
  ]) {
    let n = 0;
    const c = createInitializationClient(async (url) => {
      assert.equal(url, endpoint);
      n++;
      if (response instanceof TypeError) throw response;
      return response;
    });
    await assert.rejects(c.create(input, signal));
    assert.equal(n, 1);
  }
});
