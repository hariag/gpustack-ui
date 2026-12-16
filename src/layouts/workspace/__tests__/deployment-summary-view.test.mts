import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import test, { mock } from 'node:test';
import { act, createElement, StrictMode, type ReactNode } from 'react';

const destinations: string[] = [];
const captured: [string, string | null][] = [];
const endpoint = '/v2/models/workspace-summary?page=1&perPage=50';
let actorId = 12;
let isAdmin = false;
let hold = false;
let held!: {
  complete: (response: Response) => void;
  signal?: AbortSignal | null;
};

function rows(id: number, name: string) {
  return Response.json({
    items: [
      {
        id: 3,
        name,
        owner_principal_id: id,
        backend: 'Dynamo',
        desired_replicas: null,
        ready_replicas: null
      }
    ]
  });
}
const transport: typeof fetch = async (path, options) => {
  const principal = new Headers(options?.headers).get('X-Organization-Id');
  captured.push([String(path), principal]);
  if (path === '/v2/users/me')
    return Response.json({ id: actorId, is_admin: isAdmin });
  if (path === '/v2/users/me/organizations')
    return Response.json([
      { organization: { id: actorId, is_personal: true }, role: 'owner' },
      {
        organization: { id: 32, name: 'Inherited Owner A', is_personal: false },
        role: 'owner'
      },
      {
        organization: { id: 33, name: 'Ordinary B', is_personal: false },
        role: 'member'
      }
    ]);
  if (path === endpoint) {
    if (hold)
      return new Promise((complete) => {
        held = { complete, signal: options?.signal };
      });
    return rows(
      Number(principal),
      principal === '32' ? 'A row' : 'Privileged B row'
    );
  }
  return new Response(null, { status: 500 });
};

mock.module('@umijs/max', {
  namedExports: {
    useIntl: () => ({
      formatMessage: ({ id }: { id: string }, data?: { value?: string }) =>
        data?.value === undefined ? id : `${id}:${data.value}`,
      formatNumber: String
    }),
    useLocation: () => ({
      pathname: '/models/deployments',
      search: '?search=scope-a',
      hash: '#scope-a'
    }),
    useNavigate: () => (path: string) => destinations.push(path)
  }
});
mock.module('@/utils/install-fetch', {
  namedExports: { getNativeManagementFetch: () => transport }
});
mock.module('@/atoms/user', { namedExports: { USER_INFO_KEY: 'userInfo' } });
mock.module('@gpustack/core-ui/utils', {
  namedExports: { nsKey: (key: string) => `gpustack:${key}` }
});
mock.module('antd', {
  namedExports: {
    Alert: ({ title }: { title: string }) =>
      createElement('aside', null, title),
    Button: 'button',
    Card: 'div',
    Flex: ({
      component,
      children
    }: {
      component?: string;
      children?: ReactNode;
    }) => createElement(component || 'div', null, children),
    Select: ({
      value,
      options,
      onChange
    }: {
      value: string | null;
      options: { value: string; label: string }[];
      onChange: (value: string) => void;
    }) =>
      createElement(
        'select',
        {
          id: 'workspace-picker',
          value: value ?? '',
          onChange: (event: { currentTarget: { value: string } }) =>
            onChange(event.currentTarget.value)
        },
        createElement('option', { value: '' }),
        ...options.map((option) =>
          createElement(
            'option',
            { key: option.value, value: option.value },
            option.label
          )
        )
      ),
    Spin: 'span',
    Typography: {
      Title: ({
        children,
        level = 2,
        id
      }: {
        children?: ReactNode;
        level?: number;
        id?: string;
      }) => createElement(`h${level}`, { id }, children),
      Paragraph: 'p',
      Text: 'span'
    }
  }
});

test('direct route is owner-only, aborts on switching into Member, and never pulls legacy rows', async () => {
  const dom = new JSDOM('<!doctype html><div id="app"></div>', {
    url: 'https://fixture.invalid/',
    pretendToBeVisual: true
  });
  const globals = {
    document: dom.window.document,
    window: dom.window,
    IS_REACT_ACT_ENVIRONMENT: true
  };
  const descriptors = new Map(
    Object.keys(globals).map((key) => [
      key,
      Object.getOwnPropertyDescriptor(globalThis, key)
    ])
  );
  for (const [key, value] of Object.entries(globals))
    Object.defineProperty(globalThis, key, { value, configurable: true });
  const { document } = dom.window;
  const target = document.getElementById('app')!;
  dom.window.sessionStorage.setItem('gpustack.ossWorkspace.v1.12', 'org:32');
  const root = (await import('react-dom/client')).createRoot(target);
  const { default: Workspace } = await import('../index');
  const navigation: [string, boolean][] = [];
  const mount = (id: number, admin: boolean) =>
    act(async () =>
      root.render(
        createElement(
          StrictMode,
          null,
          createElement(Workspace, {
            key: id,
            actor: { id, is_admin: admin },
            allowPlatform: admin,
            onLogout() {},
            onNavigationScope: (path, allowed) =>
              navigation.push([path, allowed]),
            children: 'Legacy deployments interface'
          })
        )
      )
    );
  const select = (value: string) =>
    act(async () => {
      const picker = document.getElementById(
        'workspace-picker'
      ) as HTMLSelectElement;
      picker.value = value;
      picker.dispatchEvent(new dom.window.Event('change', { bubbles: true }));
    });
  const summaryCalls = () => captured.filter(([path]) => path === endpoint);
  const focus = () =>
    act(async () => {
      dom.window.dispatchEvent(new dom.window.Event('focus'));
    });
  try {
    await mount(12, false);
    assert.deepEqual(summaryCalls(), [[endpoint, '32']]);
    assert.match(target.textContent!, /A row/);
    assert.equal(
      target
        .querySelector('[data-workspace-role]')
        ?.getAttribute('data-workspace-role'),
      'owner'
    );
    assert.doesNotMatch(
      target.querySelector('header')?.textContent ?? '',
      /workspace\.(keys|myModels|deploymentsNav|playgroundLabNav)/
    );
    assert.match(
      target.textContent!,
      /workspace.deploymentDesired:workspace.deploymentNotReported/
    );
    assert.match(
      target.textContent!,
      /workspace.deploymentReady:workspace.deploymentNotReported/
    );
    assert.equal(
      target.querySelector('section')?.querySelectorAll('a, button').length,
      0
    );
    assert.equal(navigation.at(-1)?.[1], true);
    hold = true;
    await focus();
    assert.doesNotMatch(target.textContent!, /A row/);
    await select('org:33');
    assert.equal(held.signal?.aborted, true);
    assert.equal(
      destinations.at(-1),
      '/access-control/organizations/33/overview'
    );
    assert.equal(
      target
        .querySelector('[data-workspace-role]')
        ?.getAttribute('data-workspace-role'),
      'member'
    );
    await act(async () => held.complete(rows(32, 'Delayed A')));
    assert.match(target.textContent!, /workspace.unsupported/);
    assert.doesNotMatch(
      target.textContent!,
      /A row|Delayed A|Legacy deployments interface/
    );
    assert.equal(navigation.at(-1)?.[1], false);
    assert.deepEqual(summaryCalls(), [
      [endpoint, '32'],
      [endpoint, '32']
    ]);
    await select('personal');
    assert.equal(summaryCalls().length, 2);

    actorId = 13;
    isAdmin = true;
    hold = false;
    dom.window.sessionStorage.setItem('gpustack.ossWorkspace.v1.13', 'org:33');
    await mount(13, true);
    assert.deepEqual(summaryCalls().at(-1), [endpoint, '33']);
    assert.match(target.textContent!, /Privileged B row/);
    isAdmin = false;
    await focus();
    assert.match(target.textContent!, /workspace.unsupported/);
    assert.doesNotMatch(
      target.textContent!,
      /Privileged B row|Legacy deployments interface/
    );
    assert.equal(
      summaryCalls().length,
      3,
      'fresh demotion blocks another scoped call'
    );
    assert.equal(
      captured.find(([path]) => path === '/v2/models'),
      undefined
    );
  } finally {
    await act(async () => root.unmount());
    dom.window.close();
    for (const [key, desc] of descriptors) {
      if (desc) Object.defineProperty(globalThis, key, desc);
      else Reflect.deleteProperty(globalThis, key);
    }
  }
});
