import assert from 'node:assert/strict';
import { test } from 'node:test';
import { filterWorkspaceNavigation } from '../navigation';
import {
  projectSelfUsage,
  readSelfTokenUsage,
  SELF_TOKEN_USAGE_PATH,
  selfUsageDates
} from '../self-usage-contract';

const dates = selfUsageDates(new Date(2027, 0, 2, 23));
const body = {
  granularity: 'day',
  group_by: ['date'],
  summary: {
    input_tokens: 600,
    output_tokens: 400,
    total_tokens: 1000,
    image_count: 60
  },
  items: [{ user: 'not retained' }]
};

test('read query always captures exact principal and self-only role-independent payload for seven calendar dates', async () => {
  const calls: [RequestInfo | URL, RequestInit | undefined][] = [];
  const send: typeof fetch = async (path, init) => {
    calls.push([path, init]);
    return Response.json(body);
  };
  assert.deepEqual(dates, { start_date: '2026-12-27', end_date: '2027-01-02' });
  for (const id of [12, 55, 8]) {
    const signal = new AbortController().signal;
    const translated = await readSelfTokenUsage(
      send,
      id,
      { ...dates, scope: 'all', filters: { users: [1] } } as typeof dates,
      signal
    );
    assert.deepEqual(translated, { input: 600, output: 400, total: 1000 });
    const [path, init] = calls.at(-1)!;
    assert.equal(path, '/v2/usage/breakdown');
    assert.equal(init?.method, 'POST');
    assert.equal(init?.signal, signal);
    assert.equal(init?.credentials, 'same-origin');
    assert.equal(init?.redirect, 'error');
    assert.equal(init?.cache, 'no-store');
    assert.equal(
      new Headers(init?.headers).get('X-Organization-Id'),
      String(id)
    );
    assert.deepEqual(JSON.parse(String(init?.body)), {
      ...dates,
      scope: 'self',
      group_by: ['date'],
      granularity: 'day',
      page: 1,
      perPage: 7
    });
  }
  await assert.rejects(
    readSelfTokenUsage(send, 0, dates, new AbortController().signal)
  );
  await assert.rejects(
    readSelfTokenUsage(
      send,
      8,
      { start_date: '2026-02-31', end_date: '2026-03-09' },
      new AbortController().signal
    )
  );
  await assert.rejects(
    readSelfTokenUsage(
      send,
      8,
      { ...dates, end_date: '2027-01-03' },
      new AbortController().signal
    )
  );
  assert.equal(calls.length, 3);
});

test('summary rejects nonfinite, negative, approximate, absent totals and unexpected dimensions', () => {
  for (const invalid of [NaN, Infinity, -1, 0.3, '2', undefined]) {
    assert.throws(() =>
      projectSelfUsage({
        ...body,
        summary: { ...body.summary, input_tokens: invalid }
      })
    );
  }
  assert.throws(() => projectSelfUsage({ ...body, group_by: ['user'] }));
  assert.throws(() => projectSelfUsage({ ...body, granularity: 'month' }));
  assert.deepEqual(
    projectSelfUsage({
      ...body,
      summary: { input_tokens: 0, output_tokens: 0, total_tokens: 0 }
    }),
    { input: 0, output: 0, total: 0 }
  );
});

test('denied and cancelled queries never retry unscoped, switch method, or return stale data', async () => {
  let dispatches = 0;
  let finish!: (r: Response) => void;
  const send: typeof fetch = () =>
    new Promise((resolve) => {
      dispatches++;
      finish = resolve;
    });
  const controller = new AbortController();
  const result = readSelfTokenUsage(send, 8, dates, controller.signal);
  controller.abort();
  finish(Response.json(body));
  await assert.rejects(result, { name: 'AbortError' });
  await assert.rejects(readSelfTokenUsage(send, 8, dates, controller.signal), {
    name: 'AbortError'
  });
  const deny: typeof fetch = async () => {
    dispatches++;
    return new Response('', { status: 403 });
  };
  await assert.rejects(
    readSelfTokenUsage(deny, 3, dates, new AbortController().signal)
  );
  assert.equal(dispatches, 2);
});

test('usage is one safe scoped entry, not the old billing menu, and not visible before validation', () => {
  const menus = [
    {
      path: '/usage',
      children: [{ path: '/usage/overview' }, { path: '/usage/billing' }]
    }
  ];
  const entry = { path: SELF_TOKEN_USAGE_PATH };
  assert.equal(filterWorkspaceNavigation(menus, undefined, entry), menus);
  assert.equal(filterWorkspaceNavigation(menus, 'platform', entry), menus);
  assert.deepEqual(filterWorkspaceNavigation(menus, '', entry), []);
  assert.deepEqual(
    filterWorkspaceNavigation(
      menus,
      '/access-control/organizations/personal/overview',
      entry
    ),
    [entry]
  );
});
