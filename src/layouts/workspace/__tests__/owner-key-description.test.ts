import assert from 'node:assert/strict';
import test from 'node:test';
import { updateOwnerKeyDescription } from '../owner-write';

function fixture(
  options: {
    role?: string;
    snapshot?: string | null;
    omit?: boolean;
    wrongOrg?: boolean;
    status?: number;
    abortList?: boolean;
  } = {}
) {
  const calls: {
    method: string;
    path: string;
    scope: string | null;
    body?: BodyInit | null;
  }[] = [];
  const controller = new AbortController();
  const transport: typeof fetch = async (input, init) => {
    const path = String(input),
      method = init?.method ?? 'GET',
      scope = new Headers(init?.headers).get('X-Organization-Id');
    calls.push({ method, path, scope, body: init?.body });
    assert.equal(init?.redirect, 'error');
    assert.equal(init?.credentials, 'same-origin');
    if (path === '/v2/users/me')
      return Response.json({ id: 1, is_admin: false });
    if (path === '/v2/users/me/organizations')
      return Response.json([
        { organization: { id: 1, is_personal: true }, role: 'owner' },
        {
          organization: { id: 7, name: 'Test A', is_personal: false },
          role: options.role ?? 'owner'
        }
      ]);
    if (method === 'GET') {
      if (options.abortList) controller.abort();
      return Response.json({
        pagination: { page: 1, perPage: 50, total: 1 },
        items: [
          {
            id: 3,
            name: 'Test Key',
            owner_principal_id: 7,
            ...(options.omit
              ? {}
              : {
                  description:
                    options.snapshot === undefined
                      ? 'old description'
                      : options.snapshot
                }),
            value: 'NEVER EXPOSE',
            scope: ['inference']
          }
        ]
      });
    }
    if (options.status) return new Response(null, { status: options.status });
    return Response.json({
      id: 3,
      owner_principal_id: options.wrongOrg ? 8 : 7,
      description: JSON.parse(init?.body as string).description,
      value: 'NEVER EXPOSE'
    });
  };
  return {
    calls,
    run: (value: string, expected = 'old description') =>
      updateOwnerKeyDescription(
        transport,
        { actorId: 1, organizationId: 7 },
        3,
        1,
        expected,
        value,
        controller.signal
      )
  };
}
test('owner changes or clears only description; exact scope, legacy authorizations untouched', async () => {
  for (const desired of ['new description', '']) {
    const { run, calls } = fixture();
    assert.equal(await run(desired), 'ok');
    assert.deepEqual(
      calls.map((c) => [c.method, c.path, c.scope]),
      [
        ['GET', '/v2/users/me', null],
        ['GET', '/v2/users/me/organizations', null],
        ['GET', '/v2/api-keys?page=1&perPage=50', '7'],
        ['PUT', '/v2/api-keys/3', '7']
      ]
    );
    assert.deepEqual(JSON.parse(calls.at(-1)?.body as string), {
      description: desired || null
    });
  }
});
test('stale/missing description or nonowner prevents PUT', async () => {
  for (const opts of [
    { role: 'member' },
    { snapshot: 'newer value' },
    { omit: true }
  ]) {
    const { run, calls } = fixture(opts);
    assert.notEqual(await run('attempt'), 'ok');
    assert.ok(calls.every((x) => x.method === 'GET'));
  }
});
test('scope abort, wrong echo, 403, and oversized text fail without unsafe retry', async () => {
  await assert.rejects(fixture({ abortList: true }).run('new'), {
    name: 'AbortError'
  });
  assert.equal(await fixture({ wrongOrg: true }).run('new'), 'failed');
  assert.equal(await fixture({ status: 403 }).run('new'), 'denied');
  const f = fixture();
  assert.equal(await f.run('x'.repeat(513)), 'failed');
  assert.equal(f.calls.length, 0);
});
