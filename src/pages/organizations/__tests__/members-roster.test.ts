import assert from 'node:assert/strict';
import test from 'node:test';
import { filterRoster } from '../members-tab/roster';
import { createOrganizationClient } from '../services/organization-client';

test('roster filters compose across roles and principals without changing rows', () => {
  const entries = [
    {
      principal_id: 1,
      principal_kind: 'user',
      principal_name: 'blue',
      principal_display_name: 'Primary',
      role: 'owner'
    },
    {
      principal_id: 2,
      principal_kind: 'group',
      principal_name: 'blue team',
      principal_display_name: null,
      role: 'member'
    }
  ] as const;
  const rows = [...entries];
  assert.deepEqual(
    filterRoster(rows, { query: ' BLUE ', kind: 'all', role: 'all' }),
    rows
  );
  assert.deepEqual(
    filterRoster(rows, { query: 'blue', kind: 'group', role: 'member' }),
    [rows[1]]
  );
  assert.deepEqual(
    filterRoster(rows, { query: 'Primary', kind: 'user', role: 'member' }),
    []
  );
});

test('member reads use exact scope and deny mismatches, duplicates and unknown roles', async () => {
  let payload: unknown;
  let status = 200;
  const seen: (string | null)[] = [];
  const client = createOrganizationClient(async (url, input) => {
    const scope = new Headers(input?.headers).get('X-Organization-Id');
    seen.push(scope);
    assert.equal(url, `/v2/organizations/${scope}/members`);
    return Response.json(payload, { status });
  });
  const row = {
    organization_id: 8,
    principal_id: 42,
    principal_kind: 'user',
    role: 'owner'
  };
  const signal = new AbortController().signal;
  payload = [row];
  assert.equal((await client.members(8, signal))[0].role, 'owner');
  await assert.rejects(client.members(9, signal), { status: 502 });
  payload = [row, row];
  await assert.rejects(client.members(8, signal), { status: 502 });
  payload = [{ ...row, role: 'admin' }];
  await assert.rejects(client.members(8, signal), { status: 502 });
  status = 403;
  await assert.rejects(client.members(9, signal), { status: 403 });
  assert.deepEqual(seen, ['8', '9', '8', '8', '9']);
});
