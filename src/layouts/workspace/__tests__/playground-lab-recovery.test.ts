import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  createWorkspacePlaygroundLab,
  type LabAuthority
} from '../playground-lab-contract';
import { selectWorkspacePlaygroundEntry } from '../playground-lab-entry';
import {
  forgetActorSubmissions,
  recentSubmission,
  rememberSubmission
} from '../playground-lab-recovery';

const a: LabAuthority = {
  kind: 'organization',
  actorId: 2,
  organizationId: 42,
  sessionEpoch: 5
};
const b = { ...a, organizationId: 43 };
const ref = '39ef9b29-13c2-4358-918a-d33ed7847ef6';
const next = '8c2daa30-4c0b-4406-a2b9-b3f50d91294c';
const header = 'X-Workspace-Submission-Id';
const stem = '/v2/workspace-playground';
const modelId = 'b/shared';
const text = 'nonce private prompt';

function memory() {
  const map = new Map<string, string>();
  const store = {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
    removeItem: (key: string) => {
      map.delete(key);
    },
    get length() {
      return map.size;
    },
    key: (i: number) => [...map.keys()][i] ?? null
  };
  return { map, store, storage: () => store };
}
const models = (org = a.organizationId) =>
  Response.json({
    organization_id: org,
    items: [{ id: modelId, label: 'model' }]
  });
const completion = () =>
  new Response(
    [
      JSON.stringify(['delta', 42, modelId, 0, 'first']),
      JSON.stringify(['finish', 42, modelId, 1, 26, 11]),
      ''
    ].join('\n'),
    { headers: { 'content-type': 'application/x-ndjson' } }
  );

test('explicit dual opt-in requires HTTPS and does not downgrade', () => {
  const base = { workbench: 'true', lab: 'true', submissionRecovery: 'true' };
  assert.equal(
    selectWorkspacePlaygroundEntry({ ...base, protocol: 'https:' }),
    undefined
  );
  assert.equal(
    selectWorkspacePlaygroundEntry({
      ...base,
      dedicatedIngress: 'true',
      protocol: 'http:'
    }),
    undefined
  );
  assert.equal(
    selectWorkspacePlaygroundEntry({
      ...base,
      dedicatedIngress: 'true',
      protocol: 'https:'
    }),
    'dedicated-recovery'
  );
  assert.equal(
    selectWorkspacePlaygroundEntry({
      ...base,
      dedicatedIngress: 'true',
      protocol: 'https:',
      enterprise: 'true'
    }),
    undefined
  );
  assert.equal(
    selectWorkspacePlaygroundEntry({
      ...base,
      dedicatedIngress: 'true',
      protocol: 'https:',
      submissionRecovery: 'false'
    }),
    'dedicated-stream'
  );
});

test('prepare, persist before dispatch, explicit harmless lookup after remount, and same text creates a distinct submission', async () => {
  const { storage, map } = memory();
  let allocated = 0;
  const calls: Array<[string, RequestInit]> = [];
  const make = () =>
    createWorkspacePlaygroundLab({
      entry: 'dedicated-recovery',
      storage,
      transport: async (path, request) => {
        const headers = new Headers(request.headers);
        calls.push([path, request]);
        assert.equal(request.credentials, 'same-origin');
        assert.equal(request.cache, 'no-store');
        assert.equal(request.redirect, 'error');
        assert.equal(headers.get('X-Organization-Id'), '42');
        switch (path) {
          case stem + '/models':
            return models();
          case stem + '/submissions':
            assert.equal(request.method, 'POST');
            assert.deepEqual(JSON.parse(String(request.body)), {
              model: modelId
            });
            assert.equal(headers.get(header), null);
            return Response.json({ ref: allocated++ === 0 ? ref : next });
          case stem + '/chat-stream':
            assert.equal(request.method, 'POST');
            assert.deepEqual(JSON.parse(String(request.body)), {
              model: modelId,
              prompt: text
            });
            assert.equal(headers.get(header), allocated === 1 ? ref : next);
            assert.equal(recentSubmission(storage, a), headers.get(header));
            return completion();
          case stem + '/submission-status':
            assert.equal(request.method, 'GET');
            assert.equal(request.body, undefined);
            assert.equal(headers.get(header), recentSubmission(storage, a));
            return Response.json({ status: 'engine_confirmed' });
          default:
            assert.fail(path);
        }
      }
    });
  const initial = make();
  initial.enter(a);
  assert.equal((await initial.status()).value, 'missing');
  await initial.models();
  assert.equal((await initial.chat(modelId, text)).value.text, 'first');
  assert.equal(map.size, 1);
  assert.match([...map.values()][0], new RegExp('^' + ref + ':[0-9]+$'));
  initial.enter(null);
  const restored = make();
  restored.enter({ ...a, sessionEpoch: 0 });
  assert.equal(calls.length, 3);
  assert.equal((await restored.status()).value, 'engine_confirmed');
  assert.equal((await restored.status()).value, 'engine_confirmed');
  assert.equal(calls.filter(([, r]) => r.method === 'POST').length, 2);
  await restored.models();
  await restored.chat(modelId, text);
  assert.equal(recentSubmission(storage, a), next);
});

test('blocked or unverified storage fails without dispatch', async () => {
  for (const blocked of ['read', 'write', 'readback'] as const) {
    const { store } = memory();
    const realSet = store.setItem.bind(store);
    if (blocked === 'read')
      store.getItem = () => {
        throw new Error('blocked');
      };
    if (blocked === 'write')
      store.setItem = () => {
        throw new Error('blocked');
      };
    if (blocked === 'readback') store.setItem = (k, _v) => realSet(k, 'wrong');
    let allocated = 0;
    const client = createWorkspacePlaygroundLab({
      entry: 'dedicated-recovery',
      storage: () => store,
      transport: async (path) => {
        if (path.endsWith('/models')) return models();
        assert.equal(path, stem + '/submissions');
        allocated++;
        return Response.json({ ref });
      }
    });
    client.enter(a);
    await client.models();
    await assert.rejects(client.chat(modelId, text), { reason: 'storage' });
    assert.equal(allocated, blocked === 'read' ? 0 : 1);
  }
});

test('late prepare from superseded authority cannot write or dispatch', async () => {
  const { storage, map } = memory();
  let release!: (r: Response) => void;
  let signal: AbortSignal | null | undefined;
  const client = createWorkspacePlaygroundLab({
    entry: 'dedicated-recovery',
    storage,
    transport: async (path, request) => {
      if (path.endsWith('/models')) return models();
      assert.equal(path, stem + '/submissions');
      signal = request.signal;
      return new Promise((resolve) => {
        release = resolve;
      });
    }
  });
  client.enter(a);
  await client.models();
  const sending = client.chat(modelId, text);
  client.enter(b);
  assert.equal(signal?.aborted, true);
  release(Response.json({ ref }));
  await assert.rejects(sending, { reason: 'stale' });
  assert.equal(map.size, 0);
});

test('late denial from another scope cannot erase the new scope pointer', async () => {
  const { storage } = memory();
  assert.ok(rememberSubmission(storage, a, ref));
  assert.ok(rememberSubmission(storage, b, next));
  let release!: (r: Response) => void;
  let requests = 0;
  const client = createWorkspacePlaygroundLab({
    entry: 'dedicated-recovery',
    storage,
    transport: async (path) => {
      assert.equal(path, stem + '/submission-status');
      if (++requests === 1)
        return new Promise((resolve) => {
          release = resolve;
        });
      return Response.json({ status: 'execution_unconfirmed' });
    }
  });
  client.enter(a);
  const delayed = client.status();
  client.enter(b);
  release(new Response('', { status: 403 }));
  await assert.rejects(delayed, { reason: 'stale' });
  assert.equal((await client.status()).value, 'execution_unconfirmed');
  assert.equal(recentSubmission(storage, b), next);
});

test('revoked lookup forgets only the denied actor and workspace pointer', async () => {
  const { storage } = memory();
  assert.ok(rememberSubmission(storage, a, ref));
  assert.ok(rememberSubmission(storage, b, next));
  const client = createWorkspacePlaygroundLab({
    entry: 'dedicated-recovery',
    storage,
    transport: async (path) => {
      assert.equal(path, stem + '/submission-status');
      return new Response('', { status: 403 });
    }
  });
  client.enter(a);
  await assert.rejects(client.status(), { reason: 'denied' });
  assert.equal(recentSubmission(storage, a), undefined);
  assert.equal(recentSubmission(storage, b), next);
  client.enter({ ...a, actorId: 12 });
  assert.equal((await client.status()).value, 'missing');
  forgetActorSubmissions(storage, a.actorId);
  assert.equal(recentSubmission(storage, b), undefined);
});

test('isolated tab or expired/corrupt pointer cannot fetch status', async () => {
  const { storage, map } = memory();
  const elsewhere = memory();
  assert.ok(rememberSubmission(elsewhere.storage, a, ref));
  assert.ok(rememberSubmission(storage, a, next));
  const key = [...map.keys()][0];
  for (const value of [`${ref}:1`, `${ref}:${Date.now() + 3600000}`, 'bad']) {
    map.set(key, value);
    const client = createWorkspacePlaygroundLab({
      entry: 'dedicated-recovery',
      storage,
      transport: async () => assert.fail('Unexpected fetch')
    });
    client.enter(a);
    assert.equal((await client.status()).value, 'missing');
  }
  assert.equal(recentSubmission(elsewhere.storage, a), ref);
});

for (const code of [404, 503]) {
  test(`prepare ${code} fails closed without any alternate route`, async () => {
    const { storage, map } = memory();
    const client = createWorkspacePlaygroundLab({
      entry: 'dedicated-recovery',
      storage,
      transport: async (path) => {
        if (path.endsWith('/models')) return models();
        assert.equal(path, stem + '/submissions');
        return new Response('', { status: code });
      }
    });
    client.enter(a);
    await client.models();
    await assert.rejects(client.chat(modelId, text), { reason: 'unavailable' });
    assert.equal(map.size, 0);
  });
}

test('dropped first dispatch leaves the reference, and lookup never replays it', async () => {
  const { storage } = memory();
  const calls: string[] = [];
  const build = () =>
    createWorkspacePlaygroundLab({
      entry: 'dedicated-recovery',
      storage,
      transport: async (path, init) => {
        calls.push(path);
        if (path.endsWith('/models')) return models();
        if (path === stem + '/submissions') return Response.json({ ref });
        if (path === stem + '/chat-stream')
          throw new TypeError('process disconnected');
        assert.equal(path, stem + '/submission-status');
        assert.equal(init.method, 'GET');
        assert.equal(init.body, undefined);
        return Response.json({ status: 'execution_unconfirmed' });
      }
    });
  const before = build();
  before.enter(a);
  await before.models();
  await assert.rejects(before.chat(modelId, text), { reason: 'unavailable' });
  assert.equal(recentSubmission(storage, a), ref);
  const after = build();
  after.enter({ ...a, sessionEpoch: 0 });
  assert.equal((await after.status()).value, 'execution_unconfirmed');
  assert.deepEqual(calls, [
    stem + '/models',
    stem + '/submissions',
    stem + '/chat-stream',
    stem + '/submission-status'
  ]);
});

test('prepare and status reject extra response fields rather than retaining content', async () => {
  const { storage, map } = memory();
  const client = createWorkspacePlaygroundLab({
    entry: 'dedicated-recovery',
    storage,
    transport: async (path) => {
      if (path.endsWith('/models')) return models();
      if (path === stem + '/submissions')
        return Response.json({ ref, forbidden: text });
      assert.equal(path, stem + '/submission-status');
      return Response.json({ status: 'engine_confirmed', forbidden: text });
    }
  });
  client.enter(a);
  await client.models();
  await assert.rejects(client.chat(modelId, text), { reason: 'invalid' });
  assert.equal(map.size, 0);
  assert.ok(rememberSubmission(storage, a, ref));
  await assert.rejects(client.status(), { reason: 'invalid' });
});

test('per-actor tab limit does not evict a live pointer from another organization', () => {
  const { storage, map } = memory();
  for (let i = 0; i < 16; i++) {
    assert.ok(
      rememberSubmission(storage, { ...a, organizationId: 42 + i }, ref)
    );
  }
  assert.equal(
    rememberSubmission(storage, { ...a, organizationId: 100 }, next),
    false
  );
  assert.ok(rememberSubmission(storage, a, next));
  assert.ok(rememberSubmission(storage, { ...a, actorId: 105 }, ref));
  const first = [...map.keys()][0];
  map.set(first, ref + ':1');
  assert.ok(rememberSubmission(storage, { ...a, organizationId: 100 }, next));
  assert.equal(recentSubmission(storage, a), undefined);
  assert.equal(recentSubmission(storage, b), ref);
});

test('a missing or revoked server reference cannot be reused after a status 404', async () => {
  const { storage } = memory();
  assert.ok(rememberSubmission(storage, a, ref));
  let calls = 0;
  const client = createWorkspacePlaygroundLab({
    entry: 'dedicated-recovery',
    storage,
    transport: async (path) => {
      assert.equal(path, stem + '/submission-status');
      calls++;
      return new Response('', { status: 404 });
    }
  });
  client.enter(a);
  await assert.rejects(client.status(), { reason: 'unavailable' });
  assert.equal(recentSubmission(storage, a), undefined);
  assert.equal((await client.status()).value, 'missing');
  assert.equal(calls, 1);
});

test('a new send aborts a waiting status lookup and keeps the replacement pointer', async () => {
  const { storage } = memory();
  assert.ok(rememberSubmission(storage, a, ref));
  let reply!: (value: Response) => void;
  let signal: AbortSignal | null | undefined;
  const client = createWorkspacePlaygroundLab({
    entry: 'dedicated-recovery',
    storage,
    transport: async (path, init) => {
      switch (path) {
        case stem + '/models':
          return models();
        case stem + '/submission-status':
          signal = init.signal;
          return new Promise((resolve) => {
            reply = resolve;
          });
        case stem + '/submissions':
          return Response.json({ ref: next });
        case stem + '/chat-stream':
          return completion();
        default:
          assert.fail(path);
      }
    }
  });
  client.enter(a);
  await client.models();
  const old = client.status();
  const sending = client.chat(modelId, text);
  assert.equal(signal?.aborted, true);
  await assert.rejects(client.status(), { reason: 'unavailable' });
  await sending;
  reply(new Response('', { status: 404 }));
  await assert.rejects(old, { reason: 'stale' });
  assert.equal(recentSubmission(storage, a), next);
});
