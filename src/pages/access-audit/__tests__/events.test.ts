import type {
  AccessAuditItem,
  AccessAuditPage
} from '@/services/enterprise/apis';
import dayjs from 'dayjs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  actorName,
  describe,
  describeChanges,
  filtersFor,
  initialQuery,
  isAligned,
  unverified,
  type Translate
} from '../events';

const t: Translate = (key, values) =>
  [key, values?.target ?? values?.provider].filter(Boolean).join('.');
const row: AccessAuditItem = {
  id: 9,
  category: 'login',
  action: 'auth.login',
  actor_name: 'alice',
  actor_id: 1,
  created_at: '2027-01-02T04:00:00Z',
  request_path: '/auth/login',
  http_method: 'POST',
  status_code: 200,
  result: 'success'
};
const response: AccessAuditPage = {
  items: [row],
  summary: { total: 3, success: 1, denied: 2, error: 0 },
  pagination: { total: 1, page: 1, perPage: 10, totalPage: 1 },
  snapshot: 9
};

test('filter dates cover seven whole local days and carry no previous page offset', () => {
  const q = initialQuery(10, dayjs('2027-01-02T13:11:23'));
  assert.deepEqual(filtersFor(q), {
    start: dayjs('2026-12-27').toISOString(),
    end: dayjs('2027-01-03').toISOString()
  });
  assert.deepEqual(
    filtersFor({
      ...q,
      range: null,
      page: 5,
      keyword: '  alice   ',
      snapshot: 0,
      category: 'login',
      result: 'denied'
    }),
    { keyword: 'alice', snapshot: 0, category: 'login', result: 'denied' }
  );
});

test('reject mismatched counters, filters or a row newer than the snapshot', () => {
  const q = {
    ...initialQuery(10),
    category: 'login' as const,
    result: 'success' as const
  };
  assert.ok(isAligned(response, q));
  assert.ok(!isAligned({ ...response, snapshot: 8 }, q));
  assert.ok(!isAligned(response, { ...q, result: 'denied' }));
  assert.ok(!isAligned(response, { ...q, category: 'permission' }));
  assert.ok(
    !isAligned({ ...response, summary: { ...response.summary, error: 4 } }, q)
  );
  assert.ok(!isAligned({ ...response, items: [] }, q));
});

test('distinguish verified, submitted and missing actors', () => {
  assert.ok(!unverified(row));
  assert.ok(unverified({ ...row, actor_id: null, result: 'denied' }));
  assert.equal(actorName({ ...row, actor_name: null }, t), '#1');
  assert.equal(
    actorName({ ...row, actor_id: null, actor_name: null }, t),
    'unknown'
  );
  assert.equal(
    describe({ ...row, request_path: '/auth/oidc/callback' }, t),
    'sso.OIDC'
  );
  assert.equal(describe({ ...row, request_path: '/auth/logout' }, t), 'logout');
});

test('legacy and current member events identify the affected role without unrestricted JSON', () => {
  for (const resource_type of ['organizations', 'membership']) {
    const member = {
      ...row,
      category: 'permission' as const,
      resource_type,
      request_path: '/v2/organizations/1/members/2'
    };
    assert.equal(describe({ ...member, http_method: 'PUT' }, t), 'changeRole');
    assert.equal(
      describe({ ...member, http_method: 'DELETE' }, t),
      'remove.membership'
    );
  }
  assert.deepEqual(
    describeChanges(
      { role: 'owner', password: 'private', cookie: 'private' },
      t
    ),
    ['owner']
  );
  assert.deepEqual(describeChanges({ is_active: false, is_admin: true }, t), [
    'admin',
    'disabled'
  ]);
});
