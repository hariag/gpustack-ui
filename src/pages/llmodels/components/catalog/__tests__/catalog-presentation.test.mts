import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const mockFile = (file: string, data: any) =>
  mock.module(new URL(file, import.meta.url).href, data);
const empty = () => null;
const text = ({ children }: any) => children;
const labels: Record<string, string> = {
  'catalog.hub.chooseVersion': '指定版本',
  'catalog.hub.notSupported': '暂不支持',
  'catalog.hub.hfMirrorFiles': '镜像不支持',
  'catalog.hub.hfMirrorFilesHint': '如需部署 GGUF，请关闭 HF_ENDPOINT。',
  'catalog.hub.unclassified': '待识别',
  'catalog.hub.domestic': '国内源',
  'common.source.manage': '管理来源',
  'common.button.deploy': '部署'
};
mock.module('@umijs/max', {
  namedExports: {
    useIntl: () => ({ formatMessage: ({ id }: any) => labels[id] || id })
  }
});
mock.module('@tokenflash/core-ui', {
  namedExports: {
    TemplateCard: ({ header, children, footer }: any) =>
      h('article', null, header, children, footer),
    ThemeTag: text,
    AutoTooltip: text,
    IconFont: empty,
    icons: { Nvidia: 'wide-logo' },
    CopyButton: ({ text }: any) => h('button', { 'data-copy': text }, '复制'),
    useBodyScroll: () => ({
      saveScrollHeight: empty,
      restoreScrollHeight: empty
    })
  }
});
mockFile('../../../../../assets/providers-logo/nvidia.svg', {
  defaultExport: 'square-nvidia.svg'
});
mockFile('../../../../_components/model-tag.tsx', {
  namedExports: { __esModule: true, default: empty, categoryConfig: {} }
});
mockFile('../../../../_components/source-config/index.tsx', {
  defaultExport: empty
});
mockFile('../../../../_components/source-config/drawer.tsx', {
  defaultExport: empty
});
mockFile('../../../../_components/source-config/probe.ts', {
  namedExports: { querySourceProbe: empty }
});
mockFile('../../../config/index.ts', {
  namedExports: { catalogSourceTemplate: '' }
});
mockFile('../../model-mark.tsx', { defaultExport: empty });
mockFile('../../../style/model-surface.module.less', { defaultExport: {} });
mockFile('../catalog-sources.module.less', { defaultExport: {} });
const { default: CatalogItem } = await import('../catalog-item.tsx');
const { default: Sources } = await import('../catalog-sources.tsx');
const { default: Manage } = await import('../catalog-source-entry.tsx');
const render = (element: any) =>
  new JSDOM(renderToStaticMarkup(element)).window.document;

test('NVCR cards show the readable repository and exact version, preserving the full copy target and tooltip', () => {
  for (const [address, path, tag, local] of [
    [
      'tgcr-gz.turing-agi.com/public/nim-base-container/vllm-model-free-nim:3.0.4',
      'nim-base-container/vllm-model-free-nim',
      '3.0.4',
      true
    ],
    [
      'nvcr.io/nim/nvidia/model-free-nim-pb7:2.1.5-pb7.1.1',
      'nvidia/model-free-nim-pb7',
      '2.1.5-pb7.1.1',
      false
    ]
  ] as const) {
    const item = {
      source: 'nvcr',
      id: address,
      image_name: address,
      categories: ['unknown'],
      name: 'NIM'
    };
    const doc = render(
      h(CatalogItem, {
        row: { origin: 'nvcr', item },
        onDetails: empty,
        onDeploy: empty
      })
    );
    const body = doc.body.textContent || '';
    assert.ok(body.includes('待识别'));
    assert.equal(body.includes('国内源'), local);
    assert.ok(body.includes(path));
    assert.ok(body.includes(tag));
    assert.doesNotMatch(body, /unknown|wide-logo|LLM|tgcr-gz|nvcr\.io/);
    assert.equal(
      doc.querySelector('[data-copy]')?.getAttribute('data-copy'),
      address
    );
    assert.ok(doc.querySelector('[title="' + address + '"]'));
    assert.ok(doc.querySelector('img[src="square-nvidia.svg"]'));
  }
});

test('floating and unsupported images get distinct actions while preserving the tag and copy target', () => {
  for (const [image_name, caption, disabled] of [
    ['nvcr.io/nim/nvidia/cosmos3:latest', '指定版本', false],
    ['nvcr.io/nim/nvidia/model-free-nim-pb7:2.1.5-pb7.1.1', '暂不支持', true]
  ] as const) {
    const item = { source: 'nvcr', id: image_name, image_name, name: 'NIM' };
    const doc = render(
      h(CatalogItem, {
        row: { origin: 'nvcr', item },
        onDetails: empty,
        onDeploy: empty
      })
    );
    const action = Array.from(doc.querySelectorAll('button')).find((b) =>
      b.textContent?.includes(caption)
    );
    assert.ok(action);
    assert.equal(action.disabled, disabled);
    assert.ok(doc.body.textContent?.includes(image_name.split(':').pop()!));
    assert.equal(
      doc.querySelector('[data-copy]')?.getAttribute('data-copy'),
      image_name
    );
  }
});

test('only single-file HF cards on the public mirror explain why deployment is disabled', () => {
  for (const [source, mirror, gguf, blocked] of [
    ['huggingface', true, true, true],
    ['huggingface', false, true, false],
    ['huggingface', true, false, false],
    ['model_scope', true, true, false]
  ] as const) {
    const item = {
      id: 'org/model',
      repo_id: 'org/model',
      name: 'model',
      source,
      is_gguf: gguf
    };
    const doc = render(
      h(CatalogItem, {
        row: { origin: source, item },
        hfEndpoint: mirror ? 'https://hf-mirror.com' : '',
        onDetails: empty,
        onDeploy: empty
      })
    );
    const action = doc.querySelector<HTMLButtonElement>('button.ant-btn')!;
    assert.equal(action.disabled, blocked);
    assert.equal(action.textContent?.trim(), blocked ? '镜像不支持' : '部署');
    if (blocked) {
      assert.match(action.title, /GGUF.*HF_ENDPOINT/);
      assert.ok(doc.body.textContent?.includes('GGUF'));
      assert.ok(doc.querySelector('[data-copy="org/model"]'));
    }
  }
});

test('each hub has a secondary external link and a labeled source management button', () => {
  for (const source of ['model_scope', 'huggingface', 'nvcr'] as const) {
    const doc = render(
      h(Sources, { source, onChange: empty, onExplore: empty }, h(Manage))
    );
    assert.equal(doc.querySelectorAll('.ant-segmented-item').length, 4);
    const mirror = doc.querySelector(
      '[role="switch"][aria-label="HF_ENDPOINT"]'
    );
    assert.equal(!!mirror, source === 'huggingface');
    if (mirror) assert.equal(mirror.getAttribute('aria-checked'), 'false');
    assert.ok(doc.querySelector('img[src="square-nvidia.svg"]'));
    assert.ok(
      doc
        .querySelector('button[aria-haspopup="dialog"]')
        ?.textContent?.includes('管理来源')
    );
    assert.ok(
      doc.querySelector('button[aria-haspopup="dialog"] .anticon-setting')
    );
    assert.ok(doc.querySelector('a[target="_blank"][rel~="noopener"]'));
    assert.equal(doc.querySelector('a.ant-btn-primary'), null);
  }
});
