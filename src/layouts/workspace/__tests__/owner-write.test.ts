import assert from 'node:assert/strict';
import test from 'node:test';
import { executeOwnerAction, type OwnerActionKind } from '../owner-write';

const scope = { actorId: 1, organizationId: 7 };
const catalog = (role: string, include = true) => [
  { organization: { id: 1, is_personal: true }, role: 'owner' },
  ...(include
    ? [
        {
          organization: { id: 7, name: 'Workspace A', is_personal: false },
          role
        }
      ]
    : [])
];
function fixtures(
  options: {
    actor?: number;
    role?: string;
    include?: boolean;
    rosterRole?: string;
    rosterKind?: string;
    rosterOrg?: number;
    responseStatus?: number;
    echoOrg?: number;
    abortAt?: string;
    controller?: AbortController;
  } = {}
) {
  const records: {
    path: string;
    method: string;
    scope: string | null;
    body?: BodyInit | null;
  }[] = [];
  const fetcher: typeof fetch = async (path, init) => {
    const url = String(path);
    const method = init?.method ?? 'GET';
    const hdr = new Headers(init?.headers);
    records.push({
      path: url,
      method,
      scope: hdr.get('X-Organization-Id'),
      body: init?.body
    });
    assert.equal(init?.credentials, 'same-origin');
    assert.equal(init?.redirect, 'error');
    if (options.abortAt === url) options.controller?.abort();
    if (url === '/v2/users/me')
      return Response.json({ id: options.actor ?? 1, is_admin: false });
    if (url === '/v2/users/me/organizations')
      return Response.json(catalog(options.role ?? 'owner', options.include));
    if (url === '/v2/organizations/7/members')
      return Response.json([
        {
          organization_id: options.rosterOrg ?? 7,
          principal_id: 3,
          principal_kind: options.rosterKind ?? 'user',
          role: options.rosterRole ?? 'member'
        }
      ]);
    if (options.responseStatus)
      return new Response('ARBITRARY_PRIVATE_CONFLICT', {
        status: options.responseStatus
      });
    if (method === 'PUT')
      return Response.json({
        organization_id: options.echoOrg ?? 7,
        principal_id: 3,
        role: 'owner'
      });
    return new Response(null, { status: 200 });
  };
  const run = (kind: OwnerActionKind, target = 3) =>
    executeOwnerAction(
      fetcher,
      scope,
      kind,
      target,
      options.controller?.signal ?? new AbortController().signal
    );
  return { run, records };
}
test('fresh owner promotion uses exact path, target principal and scope, validates response', async () => {
  const f = fixtures();
  assert.equal(await f.run('promote'), 'ok');
  assert.deepEqual(
    f.records.map((x) => [x.path, x.method, x.scope]),
    [
      ['/v2/users/me', 'GET', null],
      ['/v2/users/me/organizations', 'GET', null],
      ['/v2/organizations/7/members', 'GET', '7'],
      ['/v2/organizations/7/members/3', 'PUT', '7']
    ]
  );
  assert.deepEqual(JSON.parse(f.records.at(-1)?.body as string), {
    role: 'owner'
  });
  assert.equal(await fixtures({ echoOrg: 8 }).run('promote'), 'failed');
});
test('Member, no association, changed actor, Self, malformed ID and Personal never write', async () => {
  for (const opts of [{ role: 'member' }, { include: false }, { actor: 2 }]) {
    const f = fixtures(opts);
    assert.notEqual(await f.run('remove'), 'ok');
    assert.ok(f.records.every((x) => x.method === 'GET'));
  }
  const f = fixtures();
  assert.equal(await f.run('remove', 1), 'denied');
  assert.equal(await f.run('revoke', -12), 'denied');
  assert.deepEqual(f.records, []);
  const noTransport: typeof fetch = async () => {
    throw Error('unexpected request');
  };
  assert.equal(
    await executeOwnerAction(
      noTransport,
      { actorId: 1, organizationId: 1 },
      'remove',
      3,
      new AbortController().signal
    ),
    'denied'
  );
});
test('changed role, group or mismatched organization in refreshed roster cannot be removed', async () => {
  for (const opts of [
    { rosterRole: 'owner' },
    { rosterKind: 'group' },
    { rosterOrg: 8 }
  ]) {
    const f = fixtures(opts);
    assert.equal(await f.run('remove'), 'denied');
    assert.ok(f.records.every((x) => x.method === 'GET'));
  }
});
test('member conflict does not parse backend private key names or automatically invoke a second write', async () => {
  const f = fixtures({ responseStatus: 409 });
  assert.equal(await f.run('remove'), 'conflict');
  assert.deepEqual(
    f.records.filter((x) => x.method !== 'GET').map((x) => x.path),
    ['/v2/organizations/7/members/3']
  );
  const k = fixtures();
  assert.equal(await k.run('revoke'), 'ok');
  assert.deepEqual(k.records.at(-1), {
    path: '/v2/api-keys/3',
    method: 'DELETE',
    scope: '7',
    body: undefined
  });
  assert.equal(await fixtures({ responseStatus: 403 }).run('revoke'), 'denied');
});
test('scope change during requalification/roster refresh cancels without issuing writes', async () => {
  for (const path of [
    '/v2/users/me/organizations',
    '/v2/organizations/7/members'
  ]) {
    const f = fixtures({ abortAt: path, controller: new AbortController() });
    await assert.rejects(f.run('remove'), { name: 'AbortError' });
    assert.ok(f.records.every((x) => x.method === 'GET'));
  }
});
