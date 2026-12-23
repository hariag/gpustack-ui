import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import test, { mock } from 'node:test';
import { act, createElement, StrictMode } from 'react';

let currentId = 7;
let currentAdmin = true;
let membership = true;
let row = 'Old A model';
const calls: [string, string | null][] = [];
const transport: typeof fetch = async (path, init) => {
  calls.push([
    String(path),
    new Headers(init?.headers).get('X-Organization-Id')
  ]);
  if (path === '/v2/users/me')
    return Response.json({ id: currentId, is_admin: currentAdmin });
  if (path === '/v2/users/me/organizations')
    return Response.json([
      { organization: { id: currentId, is_personal: true }, role: 'owner' },
      ...(membership
        ? [
            {
              organization: { id: 8, is_personal: false, name: 'Org A' },
              role: 'member'
            }
          ]
        : [])
    ]);
  if (path === '/v2/my-models?page=1&perPage=20')
    return Response.json({
      pagination: { page: 1, perPage: 20, total: 1 },
      items: [{ id: 1, name: row }]
    });
  return new Response(null, { status: 500 });
};

mock.module('@umijs/max', {
  namedExports: {
    useIntl: () => ({ formatMessage: ({ id }: { id: string }) => id }),
    useLocation: () => ({ pathname: '/models/user-models' }),
    useNavigate: () => () => {}
  }
});
mock.module('@/utils/install-fetch', {
  namedExports: { getNativeManagementFetch: () => transport }
});
mock.module('@/atoms/user', { namedExports: { USER_INFO_KEY: 'userInfo' } });
mock.module('../workspace-usage', { defaultExport: () => null });
mock.module('../scoped-api-keys', { defaultExport: () => null });
mock.module('@gpustack/core-ui/utils', {
  namedExports: { nsKey: (key: string) => `gpustack:${key}` }
});
mock.module('@/pages/llmodels/config', {
  namedExports: { ModelStateLabelMap: {}, ModelStateMap: {} }
});
mock.module('@gpustack/core-ui', {
  namedExports: {
    AutoTooltip: ({ children }: any) => children,
    StatusDot: () => null,
    ThemeTag: ({ children }: any) => children,
    NoResult: () => null,
    Table: ({ dataSource }: any) =>
      createElement(
        'div',
        {},
        dataSource.map((v: any) => createElement('p', { key: v.id }, v.name))
      )
  }
});
mock.module('antd', {
  namedExports: {
    Alert: ({ title }: { title: string }) =>
      createElement('aside', null, title),
    Button: 'button',
    Grid: { useBreakpoint: () => ({ sm: true }) },
    Pagination: () => null,
    Tabs: ({ items }: any) => items[0]?.children,
    Flex: ({ children }: { children: unknown }) =>
      createElement('header', null, children),
    Select: ({
      value,
      options
    }: {
      value: string | null;
      options: { value: string; label: string }[];
    }) =>
      createElement(
        'select',
        { id: 'workspace-select', value: value ?? '', onChange() {} },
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
    Typography: { Title: 'h2', Paragraph: 'p', Text: 'span' }
  }
});

test('browser signals mask cached data, revoke saved scope without fallback, and never log out another actor', async () => {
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
  let visible = true;
  Object.defineProperty(document, 'visibilityState', {
    get: () => (visible ? 'visible' : 'hidden')
  });
  dom.window.sessionStorage.setItem('gpustack.ossWorkspace.v1.7', 'org:8');
  let logouts = 0;
  const root = (await import('react-dom/client')).createRoot(
    document.getElementById('app')!
  );
  const { default: Workspace } = await import('../index');
  const target = document.getElementById('app')!;
  const tuple = ['/v2/users/me', '/v2/users/me/organizations'];
  const locate = () => document.getElementById('workspace-select')!;
  const dispatchVisibility = () =>
    document.dispatchEvent(new dom.window.Event('visibilitychange'));
  const dispatchFocus = () =>
    dom.window.dispatchEvent(new dom.window.Event('focus'));
  const relay = () =>
    dom.window.dispatchEvent(
      new dom.window.StorageEvent('storage', {
        key: 'gpustack:userInfo',
        newValue: JSON.stringify({ id: 99999 }),
        storageArea: dom.window.localStorage
      })
    );
  try {
    await act(async () =>
      root.render(
        createElement(
          StrictMode,
          null,
          createElement(Workspace, {
            actor: { id: 7, is_admin: true },
            allowPlatform: true,
            onLogout: () => logouts++,
            onNavigationScope() {},
            children: 'Legacy Outlet'
          })
        )
      )
    );
    assert.deepEqual(
      calls.map(([path]) => path),
      [...tuple, '/v2/my-models?page=1&perPage=20']
    );
    assert.match(target.textContent!, /Old A model/);
    locate().focus();
    membership = false;
    await act(async () => {
      visible = false;
      dispatchVisibility();
      dispatchFocus();
    });
    assert.equal(calls.length, 3, 'no background request');
    assert.doesNotMatch(target.textContent!, /Old A model/);
    assert.equal(document.activeElement, locate(), 'stable chooser focus');
    await act(async () => {
      visible = true;
      dispatchVisibility();
      dispatchFocus();
    });
    assert.equal(calls.length, 5, 'one eligibility pair coalesced');
    assert.match(target.textContent!, /workspace.removed/);
    assert.doesNotMatch(target.textContent!, /Old A model|Legacy Outlet/);
    assert.equal(
      dom.window.sessionStorage.getItem('gpustack.ossWorkspace.v1.7'),
      'org:8'
    );
    membership = true;
    currentAdmin = false;
    row = 'Fresh A model';
    await act(async () => dispatchFocus());
    assert.deepEqual(calls.at(-1), ['/v2/my-models?page=1&perPage=20', '8']);
    assert.match(target.textContent!, /Fresh A model/);
    const focusedHeading = target.querySelector('h2')!;
    focusedHeading.tabIndex = -1;
    focusedHeading.focus();
    row = 'Revalidated A model';
    await act(async () => dispatchFocus());
    assert.notEqual(
      document.activeElement,
      focusedHeading,
      'the stale heading node was discarded'
    );
    assert.equal(
      document.activeElement,
      target.querySelector('h2'),
      'restore heading focus without moving the chooser'
    );
    assert.match(target.textContent!, /Revalidated A model/);
    assert.doesNotMatch(target.textContent!, /Fresh A model/);
    assert.doesNotMatch(locate().textContent!, /workspace.platform/);
    currentId = 9;
    await act(async () => relay());
    assert.deepEqual(
      calls.at(-1),
      ['/v2/users/me', null],
      'misbound actor does not even fetch memberships'
    );
    assert.match(target.textContent!, /workspace.sessionChanged/);
    assert.doesNotMatch(
      target.textContent!,
      /Revalidated A model|Fresh A model|Old A model|Legacy Outlet/
    );
    assert.equal(logouts, 0);
  } finally {
    await act(async () => root.unmount());
    dom.window.close();
    for (const [key, desc] of descriptors) {
      if (desc) Object.defineProperty(globalThis, key, desc);
      else Reflect.deleteProperty(globalThis, key);
    }
  }
});
