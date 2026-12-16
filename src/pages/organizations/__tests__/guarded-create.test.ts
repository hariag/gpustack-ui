import assert from 'node:assert/strict';
import test from 'node:test';
import { createGuardedOrganizationClient } from '../services/guarded-create';
import { OrganizationRequestError } from '../services/organization-client';

const identity = { id: 7, is_admin: true };
const directory = (id = 12) => ({
  items: [{ id, username: 'local-owner', full_name: 'Local Owner' }],
  pagination: { page: 1, perPage: 20, total: 1 }
});
const body = {
  name: 'research',
  display_name: ' Research Group ',
  description: ' Shared models '
};
const injected = () => new AbortController().signal;

test('uses exact same-origin guarded endpoints and POSTs one complete owner assignment after identity confirmation', async () => {
  const calls: Array<[string, string | undefined]> = [];
  const client = createGuardedOrganizationClient(async (path, init) => {
    assert.equal(init?.credentials, 'same-origin');
    assert.equal(init?.redirect, 'error');
    assert.equal(init?.cache, 'no-store');
    assert.equal(new Headers(init?.headers).get('X-Organization-Id'), null);
    calls.push([String(path), init?.method]);
    if (path === '/v2/users/me') return Response.json(identity);
    if (init?.method === 'GET') return Response.json(directory());
    assert.deepEqual(JSON.parse(String(init?.body)), {
      name: 'research',
      display_name: 'Research Group',
      description: 'Shared models',
      initial_owner_user_id: 12
    });
    return Response.json({
      id: 34,
      name: 'research',
      is_personal: false,
      is_platform: false
    });
  }, 7);
  assert.equal(
    (await client.directory(1, ' local & admin ', injected())).candidates[0].id,
    12
  );
  assert.equal(await client.create(body, 12, injected()), 34);
  assert.deepEqual(calls, [
    [
      '/v2/organizations/initial-owner-directory?page=1&perPage=20&search=local+%26+admin',
      'GET'
    ],
    ['/v2/users/me', 'GET'],
    ['/v2/organizations', 'POST']
  ]);
});

test('404 capability denial fails closed without a wider directory, generated owner or legacy POST', async () => {
  const paths: string[] = [];
  const client = createGuardedOrganizationClient(async (path) => {
    paths.push(String(path));
    return new Response(null, { status: 404 });
  }, 7);
  await assert.rejects(client.directory(1, '', injected()), { status: 404 });
  await assert.rejects(client.create(body, 12, injected()), { status: 400 });
  assert.deepEqual(paths, [
    '/v2/organizations/initial-owner-directory?page=1&perPage=20'
  ]);
});

test('a new search invalidates a previous candidate and stale responses cannot resurrect it', async () => {
  let release!: (value: Response) => void;
  const paths: string[] = [];
  const client = createGuardedOrganizationClient(async (path) => {
    paths.push(String(path));
    return String(path).includes('search=old')
      ? new Promise((resolve) => (release = resolve))
      : Response.json(directory(15));
  }, 7);
  const first = client.directory(1, 'old', injected());
  await client.directory(1, 'new', injected());
  release(Response.json(directory(12)));
  await assert.rejects(first, { name: 'AbortError' });
  await assert.rejects(client.create(body, 12, injected()), { status: 400 });
  assert.equal(paths.length, 2);
});

test('changed identity, loss of admin rights, unverified owner and reserved slug dispatch no POST', async () => {
  for (const profile of [
    { id: 8, is_admin: true },
    { id: 7, is_admin: false },
    { id: 7, is_admin: true, require_password_change: true }
  ]) {
    const methods: Array<string | undefined> = [];
    const client = createGuardedOrganizationClient(async (path, init) => {
      methods.push(init?.method);
      return Response.json(path === '/v2/users/me' ? profile : directory());
    }, 7);
    await client.directory(1, '', injected());
    await assert.rejects(
      client.create({ ...body, name: 'personal' }, 12, injected()),
      { status: 400 }
    );
    await assert.rejects(client.create(body, 99, injected()), { status: 400 });
    await assert.rejects(client.create(body, 12, injected()), { status: 403 });
    assert.deepEqual(methods, ['GET', 'GET']);
  }
});

test('unexpected successful responses are unconfirmed, not a successful transition', async () => {
  const client = createGuardedOrganizationClient(async (path, init) => {
    if (path === '/v2/users/me') return Response.json(identity);
    if (init?.method === 'GET') return Response.json(directory());
    return Response.json({
      id: 7,
      name: 'research',
      is_personal: true,
      is_platform: false
    });
  }, 7);
  await client.directory(1, '', injected());
  await assert.rejects(
    client.create(body, 12, injected()),
    (error) => error instanceof OrganizationRequestError && error.status === 502
  );
});
