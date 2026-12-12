import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  getCatalog,
  readScopedApiKeyNames,
  readWorkspace,
  scopedApiKeysRequest as sendScoped,
  workspaceChoices
} from '../contract';

const mine = [
  { organization: { id: 42, is_personal: true }, role: 'owner' },
  { organization: { id: 7, name: 'org A', is_personal: false }, role: 'owner' },
  {
    organization: {
      id: 8,
      name: 'org B',
      is_platform: true,
      is_personal: false
    },
    role: 'member'
  }
];

test('same numeric Personal principal and platform org are distinct from admin Platform', () => {
  const choices = (is_admin: boolean) =>
    workspaceChoices(mine, { id: 42, is_admin }, 'Personal', 'Platform all');
  assert.deepEqual(choices(false), [
    { value: 'personal', label: 'Personal', id: 42 },
    { value: 'org:7', label: 'org A', id: 7, role: 'owner' },
    { value: 'org:8', label: 'org B', id: 8, role: 'member' }
  ]);
  assert.deepEqual(choices(true).at(-1), {
    value: 'platform',
    label: 'Platform all'
  });
});

test('reject catalog borrowed from another session, duplicate identities, absent Personal, malformed roles', () => {
  const choices = (value: unknown, id = 42) =>
    workspaceChoices(
      value,
      { id, is_admin: false },
      'Personal',
      'Platform all'
    );
  assert.throws(() => choices(mine, 99));
  assert.throws(() => choices([...mine, mine[0]]));
  assert.throws(() => choices(mine.slice(1)));
  assert.throws(() => choices([mine[0], { ...mine[1], role: 'admin' }]));
});

test('storage preserves foreign / revoked selections for explicit rejection, no privilege fallback', () => {
  assert.equal(readWorkspace({ getItem: () => 'org:99' }, 'key'), 'org:99');
  assert.equal(readWorkspace({ getItem: () => 'platform' }, 'key'), 'platform');
  assert.equal(readWorkspace({ getItem: () => null }, 'key'), 'personal');
});

test('scoped keys use one exact read-only endpoint, explicit principal and caller signal; catalog receives no scope header', async () => {
  const sent: [RequestInfo | URL, RequestInit | undefined][] = [];
  const transport: typeof fetch = async (path, init) => {
    sent.push([path, init]);
    return new Response('[]');
  };
  const { signal } = new AbortController();
  assert.deepEqual(await getCatalog(transport, signal), []);
  await sendScoped(transport, 42, signal);
  assert.equal(sent.length, 2);
  assert.equal(sent[0][0], '/v2/users/me/organizations');
  assert.equal(new Headers(sent[0][1]?.headers).get('X-Organization-Id'), null);
  assert.equal(sent[1][0], '/v2/api-keys?page=1&perPage=50');
  assert.equal(new Headers(sent[1][1]?.headers).get('X-Organization-Id'), '42');
  assert.equal(sent[1][1]?.signal, signal);
  for (const [, init] of sent) {
    assert.equal(init?.credentials, 'same-origin');
    assert.equal(init?.redirect, 'error');
    assert.equal(init?.cache, 'no-store');
    assert.equal(init?.method, 'GET');
  }
  assert.throws(() => sendScoped(transport, 0, signal));
  assert.equal(sent.length, 2);
});

test('reject scope mismatch even on successful HTTP; project only key name and id', () => {
  const row = {
    id: 3,
    name: 'key A',
    owner_principal_id: 7,
    value: 'never rendered'
  };
  assert.deepEqual(readScopedApiKeyNames({ items: [row] }, 7), [
    { id: 3, name: 'key A' }
  ]);
  assert.throws(() => readScopedApiKeyNames({ items: [row] }, 8));
  assert.throws(() => readScopedApiKeyNames({ items: [row, row] }, 7));
  assert.deepEqual(readScopedApiKeyNames({ items: [] }, 7), []);
});
