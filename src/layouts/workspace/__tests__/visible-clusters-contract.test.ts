import assert from 'node:assert/strict';
import { test } from 'node:test';
import { filterWorkspaceNavigation } from '../navigation';
import {
  projectVisibleClusters,
  readVisibleClusters,
  VISIBLE_CLUSTERS_PATH
} from '../visible-clusters-contract';

test('visible clusters use one exact safe GET with an explicit Personal or Organization scope', async () => {
  const calls: [RequestInfo | URL, RequestInit | undefined][] = [];
  const send: typeof fetch = async (path, init) => {
    calls.push([path, init]);
    return Response.json({ items: [] });
  };
  for (const principal of [55, 8]) {
    const signal = new AbortController().signal;
    assert.deepEqual(await readVisibleClusters(send, principal, signal), []);
    const [path, init] = calls.at(-1)!;
    assert.equal(path, '/v2/clusters?page=1&perPage=50');
    assert.equal(init?.method, 'GET');
    assert.equal(
      new Headers(init?.headers).get('X-Organization-Id'),
      String(principal)
    );
    assert.equal(init?.signal, signal);
    assert.equal(init?.redirect, 'error');
    assert.equal(init?.credentials, 'same-origin');
    assert.equal(init?.cache, 'no-store');
  }
  const stopped = new AbortController();
  stopped.abort();
  await assert.rejects(readVisibleClusters(send, 8, stopped.signal), {
    name: 'AbortError'
  });
  await assert.rejects(
    readVisibleClusters(send, 0, new AbortController().signal)
  );
  assert.equal(calls.length, 2);
});

test('projection classifies only reported ownership and throws away every unrelated field', () => {
  assert.deepEqual(
    projectVisibleClusters(
      {
        items: [
          {
            id: 1,
            name: 'Owned',
            owner_principal_id: 8,
            credential_id: 3,
            workers: 90
          },
          {
            id: 2,
            name: 'Access-only',
            owner_principal_id: 70,
            worker_config: { cert: 'exclude' }
          },
          { id: 3, name: 'Platform-lookalike' },
          { id: 4, name: 'Malformed owner', owner_principal_id: '8' }
        ]
      },
      8
    ),
    [
      { id: 1, name: 'Owned', relation: 'clusterOwned' },
      { id: 2, name: 'Access-only', relation: 'clusterShared' },
      { id: 3, name: 'Platform-lookalike', relation: 'clusterVisibleOnly' },
      { id: 4, name: 'Malformed owner', relation: 'clusterVisibleOnly' }
    ]
  );
  assert.throws(() =>
    projectVisibleClusters({ items: [{ id: 0, name: 'Malformed' }] }, 8)
  );
});

test('an absent workspace and Platform do not inherit the scoped-only entry', () => {
  const menus = [
    {
      path: '/resources',
      children: [
        { path: '/resources/clusters/list' },
        { path: '/resources/workers' }
      ]
    }
  ];
  const entry = { path: VISIBLE_CLUSTERS_PATH };
  assert.equal(filterWorkspaceNavigation(menus, undefined, entry), menus);
  assert.equal(filterWorkspaceNavigation(menus, 'platform', entry), menus);
  assert.deepEqual(filterWorkspaceNavigation(menus, '', entry), []);
  assert.deepEqual(
    filterWorkspaceNavigation(
      menus,
      '/access-control/organizations/83/overview',
      entry
    ),
    [entry]
  );
});

test('403 never retries unscoped or fetches a detail', async () => {
  let requests = 0;
  const transport: typeof fetch = async () => {
    requests++;
    return new Response('', { status: 403 });
  };
  await assert.rejects(
    readVisibleClusters(transport, 8, new AbortController().signal)
  );
  assert.equal(requests, 1);
});
