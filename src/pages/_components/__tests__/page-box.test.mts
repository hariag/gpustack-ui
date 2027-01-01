import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { act, createContext, createElement, useContext } from 'react';
import { createRoot } from 'react-dom/client';

const HeaderSlotContext = createContext<any>(null);
const RouteContext = createContext<any>({ title: 'API Keys' });

mock.module('@/layouts/extraRender', {
  namedExports: { ExtraContent: () => createElement('div', null, 'extra') }
});

mock.module('@ant-design/icons', {
  namedExports: {
    MenuFoldOutlined: () => null,
    MenuUnfoldOutlined: () => null,
    RightOutlined: () => null
  }
});
mock.module('@ant-design/pro-components', {
  namedExports: {
    PageContainer: ({ children }: any) =>
      createElement('div', { 'data-testid': 'page-container' }, children),
    RouteContext
  }
});

mock.module('@tokenflash/core-ui', {
  namedExports: {
    HeaderSlotContext,
    HeaderLeft: () => null,
    HeaderRight: () => null,
    usePageContentStyle: () => {},
    useOverlayScroller: () => ({
      initialize: () => ({})
    })
  }
});

mock.module('@/hooks/use-user-settings', {
  defaultExport: () => ({
    userSettings: { collapsed: false },
    setUserSettings: () => {}
  })
});
mock.module('@umijs/max', {
  namedExports: {
    useLocation: () => ({ pathname: '/access-control/api-keys' }),
    useIntl: () => ({ formatMessage: ({ id }: any) => id })
  }
});

mock.module('antd', {
  namedExports: {
    Flex: ({ children }: any) => createElement('div', null, children),
    Button: (props: any) =>
      createElement(
        'button',
        { 'aria-label': props['aria-label'] },
        props.children
      ),
    Divider: () => createElement('span', { className: 'divider' })
  }
});

mock.module('../styles/page-box.less', {
  defaultExport: {
    containerWrapper: 'containerWrapper',
    title: 'title',
    left: 'left',
    leftSlot: 'leftSlot',
    defaultTitle: 'defaultTitle',
    right: 'right',
    rightSlot: 'rightSlot',
    divider: 'divider',
    contentWrapper: 'contentWrapper',
    footerSlot: 'footerSlot'
  }
});

const { default: PageBox, PageContainerInner } =
  await import('../page-box.tsx');

test('PageContainerInner mounts footerSlot after contentWrapper and exposes both via HeaderSlotContext', () => {
  const dom = new JSDOM(
    '<!doctype html><html><body><div id="root"></div></body></html>'
  );
  const prevWindow = globalThis.window;
  const prevDocument = globalThis.document;
  const prevAct = (globalThis as any).IS_REACT_ACT_ENVIRONMENT;

  (globalThis as any).window = dom.window;
  (globalThis as any).document = dom.window.document;
  (globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;

  let observedSlot: any = null;
  const Probe = () => {
    observedSlot = useContext(HeaderSlotContext);
    return createElement('div', { 'data-testid': 'page-child' }, 'rows');
  };

  const mountNode = dom.window.document.getElementById('root')!;
  const root = createRoot(mountNode);

  try {
    act(() => {
      root.render(
        createElement(PageContainerInner, null, createElement(Probe))
      );
    });

    const contentEl = mountNode.querySelector('.contentWrapper');
    const footerEl = mountNode.querySelector('.footerSlot');
    const childEl = mountNode.querySelector('[data-testid="page-child"]');

    assert.ok(
      mountNode.querySelector('button[aria-label="common.button.collapse"]')
    );
    assert.ok(contentEl, 'contentWrapper should render');
    assert.ok(footerEl, 'footerSlot should render');
    assert.equal(
      contentEl.nextElementSibling,
      footerEl,
      'footerSlot should sit directly after contentWrapper'
    );
    assert.equal(observedSlot?.contentEl, contentEl);
    assert.equal(observedSlot?.footerEl, footerEl);
    assert.equal(contentEl.contains(childEl), true);
    assert.equal(footerEl.contains(childEl), false);
  } finally {
    act(() => {
      root.unmount();
    });
    (globalThis as any).window = prevWindow;
    (globalThis as any).document = prevDocument;
    (globalThis as any).IS_REACT_ACT_ENVIRONMENT = prevAct;
  }
});

test('only a reset focuses the visible search input and it stays scoped to its list', () => {
  const dom = new JSDOM('<input id="outside"><div id="root"></div>');
  const saved = {
    window: globalThis.window,
    document: globalThis.document,
    IS_REACT_ACT_ENVIRONMENT: (globalThis as any).IS_REACT_ACT_ENVIRONMENT
  };
  Object.assign(globalThis, {
    window: dom.window,
    document: dom.window.document,
    IS_REACT_ACT_ENVIRONMENT: true
  });
  const root = createRoot(document.getElementById('root')!);
  const focused: string[] = [];
  const configure = (input: HTMLInputElement | null) => {
    if (!input) return;
    Object.defineProperty(input, 'getClientRects', {
      configurable: true,
      value: () => (input.hidden ? [] : [{}])
    });
    input.focus = () => {
      focused.push(input.id);
    };
  };
  const render = (filterKey: number) =>
    act(() => {
      root.render(
        createElement(
          PageBox,
          { filterKey },
          createElement('input', {
            id: 'checkbox',
            type: 'checkbox',
            ref: configure
          }),
          createElement('input', {
            id: 'hidden',
            hidden: true,
            ref: configure
          }),
          createElement('input', {
            id: 'query',
            key: filterKey,
            ref: configure
          }),
          createElement('input', { id: 'other', ref: configure })
        )
      );
    });
  try {
    render(0);
    assert.deepEqual(focused, []);
    render(1);
    render(1);
    assert.deepEqual(focused, ['query']);
    document.getElementById('outside')!.focus();
    render(2);
    assert.deepEqual(focused, ['query']);
  } finally {
    act(() => root.unmount());
    dom.window.close();
    Object.assign(globalThis, saved);
  }
});
