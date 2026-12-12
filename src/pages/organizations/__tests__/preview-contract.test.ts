import assert from 'node:assert/strict';
import test from 'node:test';
import { ORGANIZATIONS_PATH, ORGANIZATION_HEADER } from '../config';
import { createOrganizationClient } from '../services/organization-client';
import {
  loadOrganizationPreview,
  parsePreviewScope
} from '../services/preview-state';

const org = (id: number, personal = false) => ({
  id,
  name: 'fixture',
  is_personal: personal,
  is_platform: false
});
const mine = (id = 5) => [
  { organization: org(id, true), role: 'owner' },
  { organization: org(7), role: 'member' }
];
const replies = {
  '/v2/users/me/organizations': mine(),
  '/v2/organizations?page=1&perPage=10': {
    items: [org(7)],
    pagination: { total: 1 }
  },
  '/v2/organizations/7': org(7),
  '/v2/organizations/7/members': [
    {
      organization_id: 7,
      principal_id: 5,
      principal_kind: 'user',
      principal_name: 'member',
      role: 'member'
    }
  ]
};
const own = { id: 5, isAdmin: false };

function testClient(data: Record<string, unknown> = replies) {
  const calls: { url: string; org: string | null }[] = [];
  const transport = (async (url, init) => {
    const path = String(url);
    const headers = new Headers(init?.headers);
    calls.push({ url: path, org: headers.get(ORGANIZATION_HEADER) });
    assert.equal(init?.method, 'GET');
    assert.equal(init?.redirect, 'error');
    assert.equal(init?.cache, 'no-store');
    assert.ok(!headers.has('Authorization'));
    assert.ok(init?.signal);
    return path in data
      ? Response.json(data[path])
      : new Response(null, { status: 404 });
  }) satisfies typeof fetch;
  return { calls, client: createOrganizationClient(transport) };
}

test('strict route parsing distinguishes Personal and numeric scope from invalid paths', () => {
  assert.deepEqual(parsePreviewScope(ORGANIZATIONS_PATH), { kind: 'landing' });
  assert.deepEqual(
    parsePreviewScope(`${ORGANIZATIONS_PATH}/personal/overview`),
    { kind: 'personal' }
  );
  assert.deepEqual(parsePreviewScope(`${ORGANIZATIONS_PATH}/7/members`), {
    kind: 'organization',
    id: 7,
    panel: 'members'
  });
  for (const path of [
    '007/members',
    '0/members',
    '9007199254740992/members',
    'personal/members',
    '7/keys',
    '../users'
  ]) {
    assert.deepEqual(parsePreviewScope(`${ORGANIZATIONS_PATH}/${path}`), {
      kind: 'invalid'
    });
  }
});

test('member overview uses only me; Personal is not presented as an owner role', async () => {
  const { client, calls } = testClient();
  const data = await loadOrganizationPreview(
    client,
    own,
    { kind: 'organization', id: 7, panel: 'overview' },
    1,
    '',
    new AbortController().signal
  );
  assert.equal(data.role, 'member');
  assert.deepEqual(
    data.mine.map((item) => item.organization.id),
    [7]
  );
  assert.deepEqual(calls, [{ url: '/v2/users/me/organizations', org: null }]);
});

test('member list is requested only with exact organization header and path', async () => {
  const { client, calls } = testClient();
  const data = await loadOrganizationPreview(
    client,
    own,
    { kind: 'organization', id: 7, panel: 'members' },
    1,
    '',
    new AbortController().signal
  );
  assert.equal(data.members?.length, 1);
  assert.deepEqual(calls, [
    { url: '/v2/users/me/organizations', org: null },
    { url: '/v2/organizations/7/members', org: '7' }
  ]);
});

test('a nonmember cannot make an organization-scoped request through a deep link', async () => {
  const { client, calls } = testClient();
  await assert.rejects(
    loadOrganizationPreview(
      client,
      own,
      { kind: 'organization', id: 9, panel: 'members' },
      1,
      '',
      new AbortController().signal
    ),
    { status: 404 }
  );
  assert.equal(calls.length, 1);
});

test('admin platform list and named organization read are unscoped; member list stays scoped', async () => {
  const { client, calls } = testClient();
  const admin = { ...own, isAdmin: true };
  await loadOrganizationPreview(
    client,
    admin,
    { kind: 'landing' },
    1,
    '',
    new AbortController().signal
  );
  await loadOrganizationPreview(
    client,
    admin,
    { kind: 'organization', id: 7, panel: 'members' },
    1,
    '',
    new AbortController().signal
  );
  assert.deepEqual(calls, [
    { url: '/v2/users/me/organizations', org: null },
    { url: '/v2/organizations?page=1&perPage=10', org: null },
    { url: '/v2/users/me/organizations', org: null },
    { url: '/v2/organizations/7', org: null },
    { url: '/v2/organizations/7/members', org: '7' }
  ]);
});

test('mis-scoped member payload and an auth identity mismatch fail closed', async () => {
  const { client } = testClient({
    ...replies,
    '/v2/organizations/7/members': [
      { organization_id: 8, principal_id: 6, principal_kind: 'user' }
    ]
  });
  await assert.rejects(client.members(7, new AbortController().signal), {
    status: 502
  });
  const other = testClient({ '/v2/users/me/organizations': mine(6) });
  await assert.rejects(
    loadOrganizationPreview(
      other.client,
      own,
      { kind: 'landing' },
      1,
      '',
      new AbortController().signal
    ),
    { status: 401 }
  );
  assert.equal(other.calls.length, 1);
});

test('an aborted initial read is not followed by a member or admin call', async () => {
  const controller = new AbortController();
  const { client, calls } = testClient();
  const guarded = {
    ...client,
    async mine(signal: AbortSignal) {
      const result = await client.mine(signal);
      controller.abort();
      return result;
    }
  };
  await assert.rejects(
    loadOrganizationPreview(
      guarded,
      own,
      { kind: 'organization', id: 7, panel: 'members' },
      1,
      '',
      controller.signal
    ),
    { name: 'AbortError' }
  );
  assert.equal(calls.length, 1);
});
