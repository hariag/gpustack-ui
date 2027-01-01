import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';

const calls: any[] = [];
let edit: (e: any) => void;
const receipt = 'a'.repeat(64);
const wrap = ({ children }: any) => createElement('div', null, children);
const empty = () => null;
mock.module('@umijs/max', {
  namedExports: {
    useIntl: () => ({ locale: 'zh-CN', formatMessage: ({ id }: any) => id }),
    request: async (url: string, options: any) => {
      calls.push({ url, options });
      return {
        slug: options.data.slug,
        call_id: options.data.call_id,
        receipt_id: receipt,
        text: 'Documentation'
      };
    }
  }
});
mock.module('@ant-design/icons', { namedExports: { SendOutlined: empty } });
mock.module('../../index.module.less', { defaultExport: {} });
mock.module('../common.tsx', {
  namedExports: {
    State: empty,
    Source: empty,
    ServiceMark: empty,
    Network: empty
  }
});
mock.module('antd', {
  namedExports: {
    Alert: ({ title }: any) => createElement('div', null, title),
    Button: ({ children, onClick, disabled }: any) =>
      createElement('button', { onClick, disabled }, children),
    Flex: wrap,
    Input: {
      TextArea: ({ onChange }: any) => {
        edit = onChange;
        return createElement('textarea');
      }
    }
  }
});
mock.module('@tokenflash/core-ui', {
  namedExports: {
    SectionTitle: wrap,
    GSDrawer: wrap,
    ColumnWrapper: wrap,
    CopyButton: ({ text }: any) => createElement('output', null, text),
    useSubmitLock: () => ({
      guard: (f: any) => f(),
      run: (f: any) => f(),
      loading: false
    })
  }
});
const { default: Drawer } = await import('../service-drawer.tsx');

test('unavailable services cannot run, and permitted searches link to the server receipt', async () => {
  const dom = new JSDOM('<div id="root"></div>');
  const saved = {
    document: globalThis.document,
    window: globalThis.window,
    IS_REACT_ACT_ENVIRONMENT: (globalThis as any).IS_REACT_ACT_ENVIRONMENT
  };
  Object.assign(globalThis, {
    document: dom.window.document,
    window: dom.window,
    IS_REACT_ACT_ENVIRONMENT: true
  });
  const el = dom.window.document.querySelector('#root')!;
  const root = createRoot(el);
  let opened = '';
  const item = {
    slug: 'docs',
    name: 'Docs',
    endpoint: 'https://docs.example.org/mcp',
    category: '开发文档'
  };
  const tool = {
    slug: 'docs',
    tool: 'search',
    revision: 4,
    enabled: true,
    allowed: true
  };
  const render = async (availability: string, allowed: boolean) => {
    const props: any = {
      item: { ...item, availability },
      data: { scope_id: 8, tools: [{ ...tool, allowed }] },
      onHistory: (id: string) => {
        opened = id;
      },
      onRefresh: () => {},
      onManage: () => {}
    };
    await act(async () => root.render(createElement(Drawer, props)));
  };
  const button = (id: string) =>
    Array.from(el.querySelectorAll('button')).find(
      (b) => b.textContent === 'gateway.mcp.' + id
    )!;
  try {
    await render('restricted', true);
    assert.equal(el.querySelector('textarea'), null);
    assert.ok(button('manage').disabled);
    await render('available', false);
    assert.equal(el.querySelector('textarea'), null);
    await render('available', true);
    assert.ok(button('send').disabled);
    act(() => edit({ target: { value: 'password=private' } }));
    assert.ok(button('send').disabled);
    act(() => edit({ target: { value: 'streaming response' } }));
    await act(async () => button('send').click());
    assert.equal(calls.length, 1);
    assert.equal(calls[0].options.data.revision, 4);
    assert.equal(calls[0].options.data.scope_id, 8);
    assert.equal(calls[0].options.data.query, 'streaming response');
    assert.equal(el.querySelector('output')?.textContent, receipt);
    act(() => button('history').click());
    assert.equal(opened, receipt);
    Object.assign(item, {
      network: 'offline',
      endpoint: 'builtin://oee',
      example: '85 95 98'
    });
    await render('available', true);
    act(() => button('fillExample').click());
    await act(async () => button('runLocal').click());
    assert.equal(calls[1].options.data.query, '85 95 98');
    assert.ok(el.textContent?.includes('gateway.mcp.localNote'));
  } finally {
    act(() => root.unmount());
    Object.assign(globalThis, saved);
    dom.window.close();
  }
});
