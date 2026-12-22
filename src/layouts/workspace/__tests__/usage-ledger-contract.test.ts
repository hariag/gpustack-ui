import assert from 'node:assert/strict';
import test from 'node:test';
import {
  canReadOrganizationUsage,
  readWorkspaceUsagePage
} from '../usage-ledger-contract';
const dates = { start_date: '2026-12-17', end_date: '2026-12-23' };
const base = {
  status_code: 200,
  time: '2026-12-23T12:00:00Z',
  total_tokens: 13,
  image_count: 0
};
const rowA = {
  ...base,
  id: 5,
  model_name: 'A served name',
  organization: { id: 7 },
  tags: { secret: 'NEVER DISPLAY' },
  api_key: { name: 'secret' }
};
function transport(row: unknown, status = 200) {
  const calls: any[] = [];
  const fetcher: typeof fetch = async (url, init) => {
    calls.push({
      url: String(url),
      headers: new Headers(init?.headers),
      method: init?.method,
      redirect: init?.redirect
    });
    return status === 200
      ? Response.json({
          pagination: { page: 1, perPage: 20, total: 1 },
          summary: { requests: 1, total_tokens: 13, image_count: 0 },
          items: [row]
        })
      : new Response(null, { status });
  };
  return { calls, fetcher };
}

test('details is offered only within actual org owner or currently qualified platform admin in an organization', () => {
  const personal = {
    value: 'personal',
    id: 1,
    label: 'Personal',
    role: 'owner' as const
  };
  const owner = { value: 'org:7', id: 7, label: 'A', role: 'owner' as const };
  assert.equal(canReadOrganizationUsage(personal, true), false);
  assert.equal(canReadOrganizationUsage(owner, false), true);
  const member = { ...owner, role: 'member' as const };
  assert.equal(canReadOrganizationUsage(member, false), false);
  assert.equal(canReadOrganizationUsage(member, true), true);
  assert.equal(canReadOrganizationUsage(undefined, true), false);
  assert.equal(
    canReadOrganizationUsage({ value: 'platform', label: 'All' }, true),
    false
  );
});

test('details explicitly request scoped consumer audit and strip all extra fields', async () => {
  const t = transport(rowA);
  const r = await readWorkspaceUsagePage(
    t.fetcher,
    'organization',
    7,
    dates,
    1,
    new AbortController().signal
  );
  assert.deepEqual(r.rows, [
    {
      id: '5',
      code: 200,
      model: 'A served name',
      time: base.time,
      tokens: 13,
      images: 0
    }
  ]);
  assert.equal(
    t.calls[0].url,
    '/v2/usage/details?page=1&perPage=20&start_date=2026-12-17&end_date=2026-12-23&scope=all'
  );
  assert.equal(t.calls[0].headers.get('X-Organization-Id'), '7');
  const other = transport({ ...rowA, organization: { id: 8 } });
  await assert.rejects(
    readWorkspaceUsagePage(
      other.fetcher,
      'organization',
      7,
      dates,
      1,
      new AbortController().signal
    ),
    /scope mismatch/
  );
  const blocked = transport(rowA, 403);
  await assert.rejects(
    readWorkspaceUsagePage(
      blocked.fetcher,
      'organization',
      7,
      dates,
      1,
      new AbortController().signal
    )
  );
  assert.equal(blocked.calls.length, 1);
});

test('own request list omits scope argument entirely, and refuses misplaced administrative data', async () => {
  const t = transport({
    ...base,
    model: 'Own requested name',
    tags: { secret: 'NEVER DISPLAY' }
  });
  const r = await readWorkspaceUsagePage(
    t.fetcher,
    'mine',
    7,
    dates,
    1,
    new AbortController().signal
  );
  assert.equal(r.rows[0].model, 'Own requested name');
  assert.ok(!('tags' in r.rows[0]));
  assert.equal(
    t.calls[0].url,
    '/v2/usage/requests?page=1&perPage=20&start_date=2026-12-17&end_date=2026-12-23'
  );
  assert.equal(t.calls[0].headers.get('X-Organization-Id'), '7');
  const foreign = transport({
    ...base,
    model: 'Other tenant',
    organization: { id: 8 }
  });
  await assert.rejects(
    readWorkspaceUsagePage(
      foreign.fetcher,
      'mine',
      7,
      dates,
      1,
      new AbortController().signal
    ),
    /administrative fields/
  );
});
