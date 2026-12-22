import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  getCatalog,
  readScopedApiKeyNames,
  readScopedApiKeyPage,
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

const scopedKey = (id: number, scope: number) => ({
  id,
  owner_principal_id: scope,
  name: `key-${id}`,
  value: 'not displayed'
});
const pageOf = (page: number, total: number, items: unknown[]) =>
  Response.json({ pagination: { page, perPage: 50, total }, items });

test('the 51st key is reachable without crossing or losing the selected scope', async () => {
  const urls: string[] = [];
  const signal = new AbortController().signal;
  const send: typeof fetch = async (path, init) => {
    urls.push(String(path));
    assert.equal(init?.method, 'GET');
    assert.equal(new Headers(init?.headers).get('X-Organization-Id'), '7');
    assert.equal(init?.signal, signal);
    return urls.length === 1
      ? pageOf(
          1,
          51,
          Array.from({ length: 50 }, (_, i) => scopedKey(i + 1, 7))
        )
      : pageOf(2, 51, [scopedKey(51, 7)]);
  };
  assert.equal(
    (await readScopedApiKeyPage(send, 7, signal, 1)).rows.length,
    50
  );
  assert.deepEqual(await readScopedApiKeyPage(send, 7, signal, 2), {
    page: 2,
    total: 51,
    rows: [
      {
        id: 51,
        name: 'key-51',
        creator: undefined,
        createdAt: undefined,
        expiresAt: undefined
      }
    ]
  });
  assert.deepEqual(urls, [
    '/v2/api-keys?page=1&perPage=50',
    '/v2/api-keys?page=2&perPage=50'
  ]);
});

test('a page removed by deletion recovers to the first page of the same scope only once', async () => {
  const pages: number[] = [];
  const send: typeof fetch = async (path, init) => {
    assert.equal(new Headers(init?.headers).get('X-Organization-Id'), '7');
    const page = Number(
      new URL(String(path), 'https://fixture.test').searchParams.get('page')
    );
    pages.push(page);
    return page === 2 ? pageOf(2, 1, []) : pageOf(1, 1, [scopedKey(1, 7)]);
  };
  assert.equal(
    (await readScopedApiKeyPage(send, 7, new AbortController().signal, 2)).page,
    1
  );
  assert.deepEqual(pages, [2, 1]);
});

test('wrong-page metadata, foreign rows, withdrawal, and canceled pagination never retry elsewhere', async () => {
  for (const makeResponse of [
    () => pageOf(1, 51, [scopedKey(51, 7)]),
    () => pageOf(2, 51, [scopedKey(51, 8)]),
    () => new Response(null, { status: 403 })
  ]) {
    let calls = 0;
    await assert.rejects(
      readScopedApiKeyPage(
        async () => {
          calls += 1;
          return makeResponse();
        },
        7,
        new AbortController().signal,
        2
      )
    );
    assert.equal(calls, 1);
  }
  const controller = new AbortController();
  let calls = 0;
  await assert.rejects(
    readScopedApiKeyPage(
      async () => {
        calls += 1;
        controller.abort();
        return pageOf(2, 0, []);
      },
      7,
      controller.signal,
      2
    ),
    { name: 'AbortError' }
  );
  assert.equal(calls, 1);
});
