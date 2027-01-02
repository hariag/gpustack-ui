import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';

const calls: { url: string; options: any }[] = [];
const rows = [
  {
    slug: 'reference',
    title: 'Reference guide',
    summary: 'Device setup',
    product: 'NIM',
    prerequisites: ['One GPU'],
    steps: ['Check version', 'Review settings'],
    prompt: 'Describe the plan',
    source: 'https://docs.nvidia.com/example',
    kind: 'recipe'
  },
  {
    slug: 'skill',
    title: 'Second item',
    summary: 'Skill',
    product: 'NeMo',
    prerequisites: [],
    steps: [],
    prompt: 'Compare results',
    source: 'javascript:invalid',
    kind: 'skill'
  }
];
let locale = 'en-US';
mock.module('@umijs/max', {
  namedExports: {
    useIntl: () => ({ locale, formatMessage: ({ id }: any) => id }),
    request: async (url: string, options: any) => {
      calls.push({ url, options });
      return { items: rows };
    }
  }
});
const wrap = ({ children }: any) => createElement('div', null, children);
const empty = () => null;
const choice = ({ options, onChange }: any) =>
  createElement(
    'div',
    null,
    options.map(({ value }: any) =>
      createElement(
        'button',
        { key: value, onClick: () => onChange(value) },
        value
      )
    )
  );
mock.module('@/assets/providers-logo/nvidia.svg', {
  defaultExport: 'nvidia.svg'
});
mock.module('@/components/toolbar-config-provider', { defaultExport: wrap });
const downloads: { blob: Blob; filename: string }[] = [];
mock.module('@/utils/download-stream', {
  namedExports: {
    downloadFile: (blob: Blob, filename: string) =>
      downloads.push({ blob, filename })
  }
});
mock.module('../nvidia-recipes.module.less', { defaultExport: {} });
mock.module('@ant-design/icons', {
  namedExports: {
    ArrowRightOutlined: empty,
    ExportOutlined: empty,
    DownloadOutlined: empty,
    FileTextOutlined: empty,
    ExperimentOutlined: empty,
    CheckCircleOutlined: empty
  }
});
mock.module('antd', {
  namedExports: {
    Alert: ({ title }: any) => createElement('div', null, title),
    Button: ({ children, onClick }: any) =>
      createElement('button', { onClick }, children),
    Flex: wrap,
    Col: wrap,
    Row: wrap,
    Segmented: choice,
    Skeleton: empty,
    Empty: empty
  }
});
mock.module('@tokenflash/core-ui', {
  namedExports: {
    SectionTitle: wrap,
    BaseSelect: choice,
    GSDrawer: wrap,
    ColumnWrapper: wrap,
    CopyButton: ({ text }: any) => createElement('output', null, text)
  }
});
const { default: Recipes } = await import('../nvidia-recipes.tsx');

test('NVIDIA library filters by product, opens read-only details and only makes GET requests', async () => {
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
  const click = (label: string) => {
    const button = Array.from(el.querySelectorAll('button')).find(
      (b) => b.textContent === label
    );
    assert.ok(button, label);
    act(() => {
      button.click();
    });
  };
  try {
    await act(async () => root.render(createElement(Recipes)));
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, '/gateway/mcp/recipes');
    assert.equal(calls[0].options.params.language, 'en');
    assert.ok(el.textContent?.includes('Second item'));
    assert.equal(el.querySelectorAll('a').length, 1);
    click('NIM');
    assert.ok(!el.textContent?.includes('Second item'));
    click('gateway.mcp.viewRecipe');
    assert.ok(el.textContent?.includes('One GPU'));
    assert.deepEqual(
      Array.from(el.querySelectorAll('output')).map((n) => n.textContent),
      [
        'Describe the plan',
        '1. Check version\n2. Review settings',
        'Describe the plan'
      ]
    );
    assert.equal(el.querySelectorAll('input,textarea,form').length, 0);
    click('gateway.mcp.downloadGuide');
    assert.equal(downloads.length, 1);
    assert.equal(downloads[0].filename, 'TokenFlash-NVIDIA-reference.md');
    const markdown = await downloads[0].blob.text();
    for (const text of [
      'Reference guide',
      'One GPU',
      '1. Check version',
      'Describe the plan',
      'https://docs.nvidia.com/example',
      'gateway.mcp.guideNotice'
    ]) {
      assert.ok(markdown.includes(text), text);
    }
    assert.equal(calls.length, 1);
    for (const [tag, language] of [
      ['zh-CN', 'zh'],
      ['ja-JP', 'ja'],
      ['ko-KR', 'ko'],
      ['fr-FR', 'zh']
    ]) {
      const before = calls.length;
      locale = tag;
      await act(async () => root.render(createElement(Recipes)));
      assert.equal(calls.length, before + 1);
      assert.equal(calls[before].url, '/gateway/mcp/recipes');
      assert.deepEqual(calls[before].options.params, { language });
    }
    assert.ok(calls.every(({ options }) => options.method === 'GET'));
  } finally {
    act(() => root.unmount());
    Object.assign(globalThis, saved);
    dom.window.close();
  }
});
