import assert from 'node:assert/strict';
import test from 'node:test';
import {
  canListManagedWorkspaceClusters,
  readWorkspaceResourcePage,
  type WorkspaceResourceKind
} from '../scoped-resource-contract';

function fixture(items: unknown[], responsePage = 1, status = 200) {
  const calls: any[] = [];
  const fetcher: typeof fetch = async (path, init) => {
    calls.push([
      String(path),
      new Headers(init?.headers).get('X-Organization-Id'),
      init?.method,
      init?.redirect
    ]);
    return status === 200
      ? Response.json({
          pagination: { page: responsePage, perPage: 20, total: 45 },
          items
        })
      : new Response(null, { status });
  };
  const read = (kind: WorkspaceResourceKind, page = 1) =>
    readWorkspaceResourcePage(
      fetcher,
      kind,
      7,
      page,
      new AbortController().signal
    );
  return { calls, read };
}
test('clusters ask the real visibility and management filters, render only metadata', async () => {
  const c = fixture([
    { id: 1, name: 'S', owner_principal_id: 8, token: 'NEVER' },
    { id: 2, name: 'A', owner_principal_id: 7 },
    { id: 3, name: 'Unclassified', owner_principal_id: null }
  ]);
  assert.deepEqual((await c.read('clusters')).rows, [
    { id: 1, name: 'S', relation: 'accessOnly' },
    { id: 2, name: 'A', relation: 'owned' },
    { id: 3, name: 'Unclassified', relation: 'visible' }
  ]);
  assert.deepEqual(c.calls, [
    ['/v2/clusters?page=1&perPage=20', '7', 'GET', 'error']
  ]);
  const m = fixture([{ id: 1, name: 'A', owner_principal_id: 7 }], 2);
  assert.deepEqual((await m.read('manageableClusters', 2)).rows, [
    { id: 1, name: 'A', relation: 'managementScope' }
  ]);
  assert.deepEqual(m.calls, [
    ['/v2/clusters?page=2&perPage=20&mine=true', '7', 'GET', 'error']
  ]);
  await assert.rejects(c.read('manageableClusters'), /out of scope/);
});
test('callable inventory does not imply owning or managing a deployment', async () => {
  const call = fixture([
    {
      id: 1,
      name: 'published-route',
      owner_principal_id: 8,
      provider: 'private'
    }
  ]);
  assert.deepEqual((await call.read('callableModels')).rows, [
    { id: 1, name: 'published-route', relation: 'callable' }
  ]);
  assert.deepEqual(call.calls, [
    ['/v2/my-models?page=1&perPage=20', '7', 'GET', 'error']
  ]);
  await assert.rejects(call.read('deployments'), /out of scope/);
  assert.deepEqual(call.calls[1], [
    '/v2/models?page=1&perPage=20',
    '7',
    'GET',
    'error'
  ]);
});
test('malformed page or 403 is never retried as unscoped', async () => {
  const denied = fixture([], 1, 403);
  await assert.rejects(denied.read('deployments'));
  assert.deepEqual(denied.calls, [
    ['/v2/models?page=1&perPage=20', '7', 'GET', 'error']
  ]);
  await assert.rejects(fixture([], 2).read('clusters'), /pagination/);
  const aborted = new AbortController();
  aborted.abort();
  let called = false;
  const transport: typeof fetch = async () => {
    called = true;
    return new Response(null, { status: 500 });
  };
  await assert.rejects(
    readWorkspaceResourcePage(transport, 'clusters', 7, 1, aborted.signal),
    { name: 'AbortError' }
  );
  assert.equal(called, false);
});

test('only a qualified Org Owner or platform admin sees the management filter', () => {
  assert.equal(
    canListManagedWorkspaceClusters(
      { value: 'personal', label: 'P', id: 7 },
      true
    ),
    false
  );
  const member = { value: 'org:7', label: 'A', id: 7, role: 'member' as const };
  const owner = { ...member, role: 'owner' as const };
  assert.equal(canListManagedWorkspaceClusters(member, false), false);
  assert.equal(canListManagedWorkspaceClusters(member, true), true);
  assert.equal(canListManagedWorkspaceClusters(owner, false), true);
});
