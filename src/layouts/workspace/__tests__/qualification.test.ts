import assert from 'node:assert/strict';
import { test } from 'node:test';
import { workspaceChoices } from '../contract';
import {
  createWorkspaceQualification,
  qualifyWorkspace,
  WorkspaceSessionError,
  type WorkspaceQualification
} from '../qualification';

const personal = [
  { organization: { id: 7, is_personal: true }, role: 'owner' }
];
const allowed = [
  ...personal,
  { organization: { id: 8, is_personal: false, name: 'A' }, role: 'member' }
];
const settled = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

test('qualification is read-only native, headerless and rejects mismatched actor before reading roster', async () => {
  const signal = new AbortController().signal;
  const seen: [RequestInfo | URL, RequestInit | undefined][] = [];
  const reader: typeof fetch = async (url, options) => {
    seen.push([url, options]);
    return Response.json({ id: 3, is_admin: true });
  };
  await assert.rejects(
    qualifyWorkspace(reader, 7, signal),
    WorkspaceSessionError
  );
  assert.equal(seen.length, 1);
  const [path, options] = seen[0];
  assert.equal(path, '/v2/users/me');
  assert.equal(options?.method, 'GET');
  assert.equal(options?.signal, signal);
  assert.equal(options?.credentials, 'same-origin');
  assert.equal(options?.redirect, 'error');
  assert.equal(options?.cache, 'no-store');
  assert.equal(new Headers(options?.headers).get('X-Organization-Id'), null);
});

test('same actor with demoted admin never gets Platform; revoked org stays unavailable without selecting Personal', async () => {
  const sig = new AbortController().signal;
  const calls: string[] = [];
  const read: typeof fetch = async (path, options) => {
    calls.push(String(path));
    assert.equal(new Headers(options?.headers).get('X-Organization-Id'), null);
    return path === '/v2/users/me'
      ? Response.json({ id: 7, is_admin: false })
      : Response.json(personal);
  };
  const qualified = await qualifyWorkspace(read, 7, sig);
  assert.equal(qualified.isAdmin, false);
  const options = workspaceChoices(
    qualified.payload,
    { id: 7, is_admin: qualified.isAdmin },
    'Personal',
    'Platform'
  );
  assert.deepEqual(
    options.map((item) => item.value),
    ['personal']
  );
  assert.equal(
    options.find((item) => item.value === 'org:8'),
    undefined
  );
  assert.equal(
    options.find((item) => item.value === 'platform'),
    undefined
  );
  assert.deepEqual(calls, ['/v2/users/me', '/v2/users/me/organizations']);
});

test('coalesces concurrent refreshes and rejects stale completions across hide/supersede', async () => {
  const states: WorkspaceQualification[] = [];
  const requests: {
    signal: AbortSignal;
    respond: (value: { payload: unknown; isAdmin: boolean }) => void;
  }[] = [];
  const adapter = createWorkspaceQualification(
    (signal) => new Promise((respond) => requests.push({ signal, respond })),
    (state) => states.push(state)
  );
  adapter.refresh();
  adapter.refresh();
  await settled();
  assert.equal(requests.length, 1);
  adapter.hide();
  assert.equal(requests[0].signal.aborted, true);
  adapter.refresh();
  adapter.refresh();
  await settled();
  assert.equal(requests.length, 2);
  requests[1].respond({ payload: personal, isAdmin: false });
  await settled();
  requests[0].respond({ payload: allowed, isAdmin: true });
  await settled();
  assert.deepEqual(states.at(-1), {
    kind: 'ready',
    generation: 3,
    catalog: { payload: personal, isAdmin: false }
  });
  adapter.refresh();
  await settled();
  adapter.refresh(true);
  await settled();
  requests[2].respond({ payload: allowed, isAdmin: true });
  await settled();
  assert.equal(states.at(-1)?.kind, 'loading');
  requests[3].respond({ payload: personal, isAdmin: false });
  await settled();
  assert.equal(states.at(-1)?.generation, 5);
  adapter.dispose();
});

test('scope qualification 401 blocks only this instance without fallback API or logout', async () => {
  for (const failOnRoster of [false, true]) {
    const calls: string[] = [];
    const read: typeof fetch = async (path) => {
      calls.push(String(path));
      return failOnRoster && path === '/v2/users/me'
        ? Response.json({ id: 7, is_admin: true })
        : new Response(null, { status: 401 });
    };
    const states: WorkspaceQualification[] = [];
    const adapter = createWorkspaceQualification(
      (signal) => qualifyWorkspace(read, 7, signal),
      (state) => states.push(state)
    );
    adapter.refresh();
    await settled();
    assert.deepEqual(states.at(-1), { kind: 'blocked', generation: 1 });
    assert.deepEqual(
      calls,
      failOnRoster
        ? ['/v2/users/me', '/v2/users/me/organizations']
        : ['/v2/users/me']
    );
    adapter.dispose();
  }
});
