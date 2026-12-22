import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import React, { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { matchPath } from 'react-router-dom';
import ts from 'typescript';
import { hideEmptyMenuGroups } from '../hide-empty-menu-groups';

// Render the real host layout, isolating Umi's generated runtime and UI libraries.
const source = readFileSync(new URL('../index.tsx', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    jsx: ts.JsxEmit.React,
    esModuleInterop: true
  }
}).outputText;

function renderLayout(
  mode?: string,
  options: {
    hasGpuServiceCluster?: boolean;
    menuData?: Array<{ key?: string; path?: string; children?: any[] }>;
    signedIn?: boolean;
    mustChangePassword?: boolean;
    storedMustChangePassword?: boolean;
    pathname?: string;
    env?: Record<string, string>;
    narrow?: boolean;
    workspaceAuthority?: 'platform' | 'organization' | 'blocked';
    route?: any;
  } = {}
) {
  const mounted: string[] = [];
  const effects: Array<() => unknown> = [];
  let probes = 0;
  const navigated: string[] = [];
  let loggedOut = false;
  let guardLogout: (() => Promise<void>) | undefined;
  let renderedMenuData: any;
  let menuCollapsed: boolean | undefined;
  let menuRoute: any;
  let matchedAgainst: any;
  const passthrough = ({ children }: any) => children;
  const mark = (name: string) => () => {
    mounted.push(name);
    return h('div', {}, name);
  };
  const plugin = mode
    ? {
        components: {
          ConsoleGuard: ({ children, onLogout, AccessLayout }: any) => {
            guardLogout = onLogout;
            return mode === 'normal'
              ? children
              : AccessLayout
                ? h(AccessLayout, { onLogout }, mode)
                : h('div', {}, mode);
          }
        }
      }
    : undefined;
  const userAtom = {};
  const hasGpuServiceClusterAtom = {};
  const modules: Record<string, any> = {
    react: {
      ...React,
      useEffect: (effect: () => unknown) => {
        effects.push(effect);
      }
    },
    '@/atoms/clusters': { hasGpuServiceClusterAtom },
    '@/atoms/user': { userAtom },
    '@/atoms/route-cache': { routeCacheAtom: {} },
    '@/components/assistant': { default: mark('assistant') },
    '@/components/core-ui-provider-props': {
      getCoreUIProviderProps: () => ({ hooks: {} })
    },
    '@/components/dark-mask': { default: mark('dark-mask') },
    '@/components/plugin-extra-fields': { default: mark('banner') },
    '@/config/route-cachekey': { default: {} },
    '@/config/settings': { DEFAULT_ENTER_PAGE: { login: '/login' } },
    '@/config/theme': {},
    '@/hooks/use-current-user': { default: () => ({ id: 1 }) },
    '@/hooks/use-table-fetch': { default: () => ({}) },
    '@/hooks/use-user-settings': {
      default: () => ({ themeData: {}, userSettings: {} })
    },
    '@/hooks/use-user-settings-storage': { default: () => ({}) },
    '@/pages/dashboard/hooks/use-add-resource': { default: () => ({}) },
    '@/pages/login/apis': {
      logout: async () => {
        loggedOut = true;
      }
    },
    '@/plugins': {
      getGPUStackPlugin: () => plugin,
      canInitializeConsole: async () => mode === 'normal' || mode === undefined
    },
    '@/utils/access-probes': {
      didInitialStateProbe: () => false,
      probeAccessFlags: async () => {
        probes++;
        return {};
      }
    },
    '@/utils/localstore': {},
    '@@/plugin-access': { useAccessMarkedRoutes: () => [options.route ?? {}] },
    '@@/plugin-model': {
      useModel: () => ({
        initialState: {
          currentUser:
            options.signedIn === false
              ? undefined
              : {
                  id: 1,
                  username: 'admin',
                  require_password_change: options.mustChangePassword
                }
        },
        setInitialState() {}
      })
    },
    '@ant-design/pro-components': {
      ProLayout: ({ children, collapsed, menuContentRender, route }: any) => {
        menuCollapsed = collapsed;
        mounted.push('shell');
        menuRoute = route;
        return h(
          'main',
          {},
          menuContentRender({ menuData: options.menuData }),
          children
        );
      }
    },
    '@gpustack/core-ui': { CoreUIProvider: passthrough, IconFont: () => null },
    '@umijs/max': {
      Outlet: mark('route'),
      useLocation: () => ({ pathname: options.pathname ?? '/dashboard' }),
      useNavigate: () => (path: string) => navigated.push(path),
      useIntl: () => ({ formatMessage: ({ id }: any) => id }),
      useAppData: () => ({ clientRoutes: [] }),
      useAccess: () => ({}),
      matchRoutes: (routes: any) => {
        matchedAgainst = routes;
        return [];
      }
    },
    'react-router-dom': { matchPath },
    antd: {
      App: passthrough,
      ConfigProvider: passthrough,
      Flex: passthrough,
      Grid: { useBreakpoint: () => ({ sm: !options.narrow }) },
      Modal: { useModal: () => [null, null] }
    },
    jotai: {
      useAtom: (atom: any) => {
        if (atom === userAtom)
          return [
            { require_password_change: options.storedMustChangePassword }
          ];
        if (atom === hasGpuServiceClusterAtom)
          return [Boolean(options.hasGpuServiceCluster)];
        return [new Map()];
      }
    },
    '../pages/_components/page-box': {
      PageContainerInner: ({ children, assistantActionRef }: any) =>
        h(
          React.Fragment,
          null,
          assistantActionRef &&
            h('span', { 'data-assistant-action-slot': true }),
          children
        )
    },
    './Exception': { default: passthrough },
    './Logo': { LogoIcon: () => null, SLogoIcon: () => null },
    './error-boundary': { default: passthrough },
    './extraRender': {},
    './hide-empty-menu-groups': { hideEmptyMenuGroups },
    './access-layout': {
      default: ({ children }: any) =>
        h('div', { 'data-host-access-layout': true }, children)
    },
    './workspace': {
      default: ({ children }: any) => {
        mounted.push('workspace');
        return options.workspaceAuthority === 'blocked'
          ? null
          : children(options.workspaceAuthority === 'platform');
      }
    },
    './workspace/my-models-contract': { MY_MODELS_PATH: '/models/user-models' },
    './sider-menu': {
      default: (props: any) => {
        renderedMenuData = props.menuData;
        mounted.push('organization-switcher');
        return h('div', {}, 'organization-switcher');
      }
    }
  };
  const exports: any = {};
  runInNewContext(compiled, {
    process: { env: options.env ?? {} },
    React,
    exports,
    require: (id: string) => {
      if (id.endsWith('.css') || id.endsWith('iconfont.js')) return {};
      assert.ok(id in modules, `Missing test dependency: ${id}`);
      return { __esModule: true, ...modules[id] };
    }
  });
  const html = renderToStaticMarkup(h(exports.default));
  return {
    html,
    mounted,
    navigated,
    menuData: () => renderedMenuData,
    menuCollapsed: () => menuCollapsed,
    menuRoute: () => menuRoute,
    matchedAgainst: () => matchedAgainst,
    logout: () => guardLogout!(),
    loggedOut: () => loggedOut,
    probeCount: () => probes,
    runEffects: async () => {
      effects.forEach((effect) => effect());
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    }
  };
}

for (const mode of ['loading', 'error', 'activation_required', 'restricted']) {
  test(`${mode} prevents the entire console shell from mounting`, () => {
    const result = renderLayout(mode);
    assert.deepEqual(result.mounted, []);
    assert.match(result.html, new RegExp(mode));
  });
}
for (const mode of ['normal', undefined]) {
  test(`${mode ?? 'no plugin'} renders the console shell and route`, () => {
    const result = renderLayout(mode);
    assert.ok(result.mounted.includes('organization-switcher'));
    assert.ok(result.mounted.includes('route'));
    assert.ok(result.mounted.includes('assistant'));
    assert.match(result.html, /data-assistant-action-slot/);
  });
}
for (const [name, auth] of [
  ['signed-out state', { signedIn: false }],
  ['login route', { pathname: '/login' }],
  ['standalone assistant', { pathname: '/assistant' }],
  ['trailing slash standalone assistant', { pathname: '/assistant/' }],
  ['required password change', { mustChangePassword: true }],
  ['stored password change requirement', { storedMustChangePassword: true }]
] as const) {
  test(name + ' hides both the assistant and its header slot', () => {
    const result = renderLayout(undefined, auth);
    assert.ok(!result.mounted.includes('assistant'));
    assert.doesNotMatch(result.html, /data-assistant-action-slot/);
  });
}
test('does not mount the standalone assistant before the required password change', () => {
  const result = renderLayout(undefined, {
    pathname: '/assistant/',
    mustChangePassword: true
  });
  assert.ok(!result.mounted.includes('route'));
  assert.ok(!result.mounted.includes('assistant'));
});

test('the blocked console retains the host logout action', async () => {
  const result = renderLayout('activation_required');
  await result.logout();
  assert.equal(result.loggedOut(), true);
  assert.deepEqual(result.navigated, ['/login']);
});

test('the blocked console receives the shared host access layout', () => {
  assert.match(
    renderLayout('activation_required').html,
    /data-host-access-layout/
  );
});

for (const mode of [
  'activation_required',
  'restricted',
  'loading',
  'error',
  'normal',
  undefined
]) {
  test(`${mode ?? 'no plugin'} gates layout capability requests`, async () => {
    const result = renderLayout(mode);
    await result.runEffects();
    assert.equal(
      result.probeCount(),
      mode === 'normal' || mode === undefined ? 1 : 0
    );
  });
}

test('hides the GPU Service menu group when no qualifying cluster exists', () => {
  const menuData = [
    { key: 'models', path: '/models', children: [{ key: 'deployments' }] },
    {
      key: 'gpuService',
      path: '/gpu-service',
      children: [{ key: 'gpuServiceList' }, { key: 'gpuServiceInstanceTypes' }]
    },
    { key: 'resources', path: '/resources', children: [{ key: 'clusters' }] }
  ];
  const result = renderLayout(undefined, {
    hasGpuServiceCluster: false,
    menuData
  });
  assert.deepEqual(
    result.menuData().map((item: any) => item.key),
    ['models', 'resources']
  );
});

test('preserves accessible GPU Service menu entries when a qualifying cluster exists', () => {
  const menuData = [
    { key: 'models', path: '/models', children: [{ key: 'deployments' }] },
    {
      key: 'gpuService',
      path: '/gpu-service',
      children: [{ key: 'gpuServiceList' }, { key: 'gpuServiceTemplates' }]
    }
  ];
  const result = renderLayout(undefined, {
    hasGpuServiceCluster: true,
    menuData
  });
  assert.deepEqual(result.menuData(), menuData);
});

test('hides empty menu groups from the menu but not from route matching', () => {
  const route = {
    path: '/',
    children: [
      {
        name: 'resources',
        path: '/resources',
        children: [{ name: 'workers', unaccessible: true }]
      }
    ]
  };
  const result = renderLayout(undefined, { route });
  assert.equal(result.menuRoute().children[0].hideInMenu, true);
  assert.equal(result.matchedAgainst(), route.children);
  assert.equal('hideInMenu' in route.children[0], false);
});

for (const workspaceAuthority of [
  'organization',
  'blocked',
  'platform'
] as const) {
  test(
    'OSS workspace gates the upstream Assistant by qualification: ' +
      workspaceAuthority,
    () => {
      const result = renderLayout(undefined, {
        env: { ENABLE_OSS_ORGANIZATION_WORKBENCH: 'true' },
        workspaceAuthority
      });
      assert.ok(result.mounted.includes('workspace'));
      assert.equal(
        result.mounted.includes('assistant'),
        workspaceAuthority === 'platform'
      );
      assert.equal(
        /data-assistant-action-slot/.test(result.html),
        workspaceAuthority === 'platform'
      );
    }
  );
}

test('Enterprise extension preserves the original console when both switches are set', () => {
  const result = renderLayout('normal', {
    env: {
      ENABLE_OSS_ORGANIZATION_WORKBENCH: 'true',
      ENABLE_ENTERPRISE: 'true'
    }
  });
  assert.ok(!result.mounted.includes('workspace'));
  assert.ok(result.mounted.includes('assistant'));
});

test('a required password change short-circuits the opted-in workspace even when returned only by stored account state', () => {
  const result = renderLayout(undefined, {
    env: { ENABLE_OSS_ORGANIZATION_WORKBENCH: 'true' },
    storedMustChangePassword: true
  });
  assert.ok(!result.mounted.includes('workspace'));
  assert.ok(!result.mounted.includes('assistant'));
});

test('a narrow opted-in workspace collapses its rail without changing defaults or Enterprise', () => {
  const oss = { ENABLE_OSS_ORGANIZATION_WORKBENCH: 'true' };
  assert.equal(
    renderLayout(undefined, { narrow: true, env: oss }).menuCollapsed(),
    true
  );
  assert.equal(
    renderLayout(undefined, { narrow: false, env: oss }).menuCollapsed(),
    false
  );
  assert.equal(
    renderLayout(undefined, { narrow: true }).menuCollapsed(),
    false
  );
  assert.equal(
    renderLayout('normal', {
      narrow: true,
      env: { ...oss, ENABLE_ENTERPRISE: 'true' }
    }).menuCollapsed(),
    false
  );
});
