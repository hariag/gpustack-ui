import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  MY_MODELS_PATH,
  projectWorkspaceModels,
  readWorkspaceModels
} from '../my-models-contract';
import {
  filterWorkspaceNavigation,
  selectOrganizationDestination,
  selectWorkspaceDestination
} from '../navigation';

test('single exact GET sends explicit captured scope for personal and org', async () => {
  const calls: [RequestInfo | URL, RequestInit | undefined][] = [];
  const transport: typeof fetch = async (path, init) => {
    calls.push([path, init]);
    return Response.json({
      items: [{ id: 4, name: 'Shared', owner_principal_id: 99 }]
    });
  };
  for (const principal of [55, 8]) {
    const signal = new AbortController().signal;
    assert.deepEqual(await readWorkspaceModels(transport, principal, signal), [
      { id: 4, name: 'Shared' }
    ]);
    const [path, init] = calls.at(-1)!;
    assert.equal(path, '/v2/my-models?page=1&perPage=50');
    assert.equal(
      new Headers(init?.headers).get('X-Organization-Id'),
      String(principal)
    );
    assert.equal(init?.signal, signal);
    assert.equal(init?.method, 'GET');
    assert.equal(init?.credentials, 'same-origin');
    assert.equal(init?.redirect, 'error');
    assert.equal(init?.cache, 'no-store');
  }
  assert.equal(calls.length, 2);
  await assert.rejects(
    readWorkspaceModels(transport, 0, new AbortController().signal)
  );
  assert.equal(calls.length, 2);
});

test('deny and slow obsolete response never dispatch fallback or return old rows', async () => {
  const controller = new AbortController();
  let calls = 0;
  let finish!: (response: Response) => void;
  const transport: typeof fetch = () => {
    calls++;
    return new Promise<Response>((resolve) => {
      finish = resolve;
    });
  };
  const request = readWorkspaceModels(transport, 8, controller.signal);
  controller.abort();
  finish(Response.json({ items: [{ id: 100, name: 'old scope' }] }));
  await assert.rejects(request, { name: 'AbortError' });
  await assert.rejects(readWorkspaceModels(transport, 8, controller.signal), {
    name: 'AbortError'
  });
  assert.equal(calls, 1);
  const deny: typeof fetch = async () => {
    calls++;
    return new Response('', { status: 403 });
  };
  await assert.rejects(
    readWorkspaceModels(deny, 9, new AbortController().signal)
  );
  assert.equal(calls, 2);
});

test('projection admits visible foreign models, retains only names and render keys', () => {
  assert.deepEqual(
    projectWorkspaceModels({
      items: [
        {
          id: 6,
          name: 'Visible',
          owner_principal_id: 12,
          provider: { secret: 'not retained' }
        }
      ]
    }),
    [{ id: 6, name: 'Visible' }]
  );
  assert.throws(() =>
    projectWorkspaceModels({
      items: [
        { id: 6, name: 'One' },
        { id: 6, name: 'Duplicate' }
      ]
    })
  );
  assert.throws(() =>
    projectWorkspaceModels({ items: [{ id: '6', name: 'Bad' }] })
  );
});

test('scope sidebar retains My Models only, keys and explicit selected workbench, without mutating platform menu', () => {
  const menu = [
    {
      path: '/models',
      children: [
        { path: '/models/user-models' },
        { path: '/models/deployments' }
      ]
    },
    {
      path: '/access-control',
      children: [
        { path: '/access-control/organizations' },
        { path: '/access-control/api-keys' }
      ]
    },
    { path: '/dashboard' }
  ];
  const workspace = '/access-control/organizations/9/overview';
  const scoped = filterWorkspaceNavigation(menu, workspace);
  assert.deepEqual(scoped, [
    { path: '/models', children: [{ path: '/models/user-models' }] },
    {
      path: '/access-control',
      children: [{ path: workspace }, { path: '/access-control/api-keys' }]
    }
  ]);
  assert.deepEqual(filterWorkspaceNavigation(menu, ''), []);
  assert.equal(filterWorkspaceNavigation(menu, undefined), menu);
  assert.equal(filterWorkspaceNavigation(menu, 'platform'), menu);
  assert.equal(menu[1].children?.[0].path, '/access-control/organizations');
});

test('switching between validated orgs preserves Members, but a foreign deep link cannot pick it', () => {
  const destination = '/access-control/organizations/9/overview';
  assert.equal(
    selectOrganizationDestination(
      '/access-control/organizations/8/members',
      8,
      9,
      destination
    ),
    '/access-control/organizations/9/members'
  );
  assert.equal(
    selectOrganizationDestination(
      '/access-control/organizations/123/members',
      8,
      9,
      destination
    ),
    destination
  );
  assert.equal(
    selectOrganizationDestination(
      '/access-control/organizations/8/members',
      8,
      undefined,
      '/access-control/organizations/personal/overview'
    ),
    '/access-control/organizations/personal/overview'
  );
});

test('switching workspace keeps only exact scope-safe paths, never stale details or query/hash', () => {
  const destination = '/access-control/organizations/7/overview';
  for (const pathname of [
    '/api-keys',
    '/usage/overview',
    '/resources/clusters/list',
    MY_MODELS_PATH
  ]) {
    assert.equal(
      selectWorkspaceDestination(pathname, 5, 7, destination),
      pathname
    );
  }
  for (const pathname of [
    '/assistant',
    '/access-control/organizations/99/members',
    '/resources/clusters/edit/12',
    '/api-keys?organization=5',
    '/api-keys#previous-result',
    '/models/deploy?from=5'
  ]) {
    assert.equal(
      selectWorkspaceDestination(pathname, 5, 7, destination),
      destination
    );
  }
  assert.equal(
    selectWorkspaceDestination(
      '/access-control/organizations/5/members',
      5,
      7,
      destination
    ),
    '/access-control/organizations/7/members'
  );
});

test('switching from owned deployments keeps only a qualified target, else opens callable models', () => {
  const overview = '/access-control/organizations/7/overview';
  assert.equal(
    selectWorkspaceDestination('/models/deployments', 5, 7, overview, true),
    '/models/deployments'
  );
  assert.equal(
    selectWorkspaceDestination('/models/deployments', 5, 7, overview),
    MY_MODELS_PATH
  );
  assert.equal(
    selectWorkspaceDestination(
      '/models/deployments',
      5,
      undefined,
      '/access-control/organizations'
    ),
    MY_MODELS_PATH
  );
  assert.equal(
    selectWorkspaceDestination(
      '/models/deployments?organization=5',
      5,
      7,
      overview,
      true
    ),
    overview
  );
  assert.equal(
    selectWorkspaceDestination('/models/deployments/90', 5, 7, overview, true),
    overview
  );
});
