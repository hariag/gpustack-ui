import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  createTokenQuotaClient,
  parseQuotaInput,
  parseTokenQuota
} from '../services/token-quota';

const endpoint = '/v2/organization-token-quotas/7';
const signal = new AbortController().signal;
const managed = {
  organization_id: 7,
  utc_date: '2026-12-22',
  revision: 3,
  daily_limit: 40,
  settled_tokens: 28,
  open_hold_tokens: 15,
  remaining_for_admission: 0
};
const unmanaged = {
  ...managed,
  revision: 0,
  daily_limit: null,
  settled_tokens: null,
  open_hold_tokens: null,
  remaining_for_admission: null
};

test('strict decimal input accepts zero and exact safe JSON maximum only', () => {
  for (const bad of [
    '',
    '-1',
    '+1',
    '01',
    '1.0',
    '1e4',
    ' 1',
    '1 ',
    '9007199254740992',
    '90071992547409910'
  ])
    assert.equal(parseQuotaInput(bad), undefined);
  assert.equal(parseQuotaInput('0'), 0);
  assert.equal(parseQuotaInput('9007199254740991'), Number.MAX_SAFE_INTEGER);
});

test('daily view preserves UTC, non-configured null, zero and genuine over-cap hold data', () => {
  assert.deepEqual(parseTokenQuota(unmanaged, 7), {
    id: 7,
    day: '2026-12-22',
    revision: 0,
    cap: null,
    settled: null,
    open: null,
    remaining: null
  });
  assert.deepEqual(parseTokenQuota(managed, 7), {
    id: 7,
    day: '2026-12-22',
    revision: 3,
    cap: 40,
    settled: 28,
    open: 15,
    remaining: 0
  });
  assert.equal(parseTokenQuota({ ...managed, daily_limit: 0 }, 7).cap, 0);
  for (const row of [
    { ...managed, organization_id: 8 },
    { ...managed, utc_date: '2026-02-31' },
    { ...managed, revision: 2 ** 53 },
    { ...managed, daily_limit: 2 ** 53 },
    { ...managed, settled_tokens: 2 ** 53 },
    { ...unmanaged, settled_tokens: 1 },
    { ...managed, remaining_for_admission: 41 },
    { ...managed, revision: 0 }
  ])
    assert.throws(() => parseTokenQuota(row, 7), { status: 502 });
});

test('scoped Owner gets read with explicit header, but even direct UI write cannot use non-admin credentials', async () => {
  const hits: string[] = [];
  const cli = createTokenQuotaClient(
    async (path, opt) => {
      const scope = new Headers(opt?.headers).get('X-Organization-Id');
      hits.push([opt?.method, path, scope].join(' '));
      if (path === '/v2/users/me')
        return Response.json({ id: 12, is_admin: false });
      return Response.json(managed);
    },
    { actorId: 12, organizationId: 7, view: 'scoped' }
  );
  assert.equal((await cli.read(signal)).isAdmin, false);
  await assert.rejects(cli.write(3, 0, signal), { status: 403 });
  assert.deepEqual(hits, [
    'GET /v2/users/me ',
    'GET ' + endpoint + ' 7',
    'GET /v2/users/me '
  ]);
});

test('platform and explicitly scoped admin submit strict CAS and accept only matching proof', async () => {
  for (const view of ['platform', 'scoped'] as const) {
    const seen: string[] = [];
    const cli = createTokenQuotaClient(
      async (path, opt) => {
        const scope = new Headers(opt?.headers).get('X-Organization-Id');
        if (path === '/v2/users/me') {
          assert.equal(scope, null);
          seen.push('actor');
          return Response.json({ id: 12, is_admin: true });
        }
        assert.equal(path, endpoint);
        assert.equal(scope, view === 'scoped' ? '7' : null);
        assert.equal(opt?.method, 'PUT');
        assert.equal(opt?.redirect, 'error');
        assert.equal(opt?.cache, 'no-store');
        assert.deepEqual(JSON.parse(String(opt?.body)), {
          expected_revision: 3,
          daily_limit: 0
        });
        seen.push('one write');
        return Response.json({ ...managed, revision: 4, daily_limit: 0 });
      },
      { actorId: 12, organizationId: 7, view }
    );
    assert.equal((await cli.write(3, 0, signal)).cap, 0);
    assert.deepEqual(seen, ['actor', 'one write']);
  }
});

test('conflict, revoked actor, absent feature and ambiguous successful reply never fall back or replay', async () => {
  const scope = { actorId: 12, organizationId: 7, view: 'platform' } as const;
  for (const [body, status, err] of [
    [{}, 409, 409],
    [{}, 404, 404],
    [{ ...managed, revision: 5, daily_limit: 0 }, 200, 502],
    [{ ...managed, revision: 4, daily_limit: 7 }, 200, 502]
  ] as const) {
    let n = 0;
    const cli = createTokenQuotaClient(async (path) => {
      n++;
      return path === '/v2/users/me'
        ? Response.json({ id: 12, is_admin: true })
        : Response.json(body, { status });
    }, scope);
    await assert.rejects(cli.write(3, 0, signal), { status: err });
    assert.equal(n, 2);
  }
  const revoked = createTokenQuotaClient(async (path) => {
    assert.equal(path, '/v2/users/me');
    return Response.json({ id: 99, is_admin: true });
  }, scope);
  await assert.rejects(revoked.read(signal), { status: 403 });
  await assert.rejects(revoked.write(3, 0, signal), { status: 403 });
});
