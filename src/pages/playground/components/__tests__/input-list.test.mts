import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import test, { mock } from 'node:test';
import { act, forwardRef, createElement as h, useRef, useState } from 'react';
import type { MultimodalDocumentItem } from '../../utils/multimodal-input';

const empty = () => null;
const local = (file: string) => new URL(file, import.meta.url).href;
mock.module('@umijs/max', {
  namedExports: {
    useIntl: () => ({
      formatMessage: ({ id }: { id: string }, values?: { index: number }) =>
        values ? id + ' ' + values.index : id
    })
  }
});
mock.module('@tokenflash/core-ui', {
  namedExports: { ImageURLInput: empty, ThumbImage: empty, IconFont: empty }
});
mock.module('@ant-design/icons', {
  namedExports: {
    CloseCircleFilled: empty,
    DeleteOutlined: empty,
    SendOutlined: empty
  }
});
mock.module('antd', {
  namedExports: {
    Button: ({ onClick, disabled, 'aria-label': name }: any) =>
      h('button', { 'aria-label': name, onClick, disabled }),
    Flex: ({ children }: any) => h('div', null, children),
    Input: {
      TextArea: forwardRef<HTMLTextAreaElement, any>((props, ref) =>
        h('textarea', {
          ref,
          'aria-label': props['aria-label'],
          value: props.value,
          onChange: props.onChange
        })
      )
    },
    Tooltip: ({ children }: any) => children,
    Typography: { Text: empty },
    message: {}
  }
});
mock.module(local('../single-image-upload-button.tsx'), {
  defaultExport: empty
});
for (const path of [
  '../../style/input-list.less',
  '../multimodal-row-input.module.less',
  '../../rerank/components/rerank-query-input.module.less'
]) {
  mock.module(local(path), { defaultExport: {} });
}
const { default: InputList } = await import('../input-list.tsx');
const { default: Query } =
  await import('../../rerank/components/rerank-query-input.tsx');

test('Clearing keeps the row, deletion follows its neighbor, and the empty list gives focus back to Add', async () => {
  const dom = new JSDOM('<div id="root"></div>');
  Object.assign(globalThis, {
    window: dom.window,
    document: dom.window.document,
    IS_REACT_ACT_ENVIRONMENT: true
  });
  const { createRoot } = await import('react-dom/client');
  const root = createRoot(document.getElementById('root')!);
  const sample = [-1, -2].map((uid) => ({
    uid,
    name: 'draft',
    role: 'user',
    content: String(uid),
    imgs: [{ uid, dataUrl: 'sample' }]
  }));
  let snapshot: MultimodalDocumentItem[] = [];
  function Harness() {
    const ref = useRef<{ handleAdd: () => void }>(null);
    const addButtonRef = useRef<HTMLButtonElement>(null);
    const [docs, setDocs] = useState<MultimodalDocumentItem[]>(sample);
    const [query, setQuery] = useState('example');
    snapshot = docs;
    return h(
      'div',
      null,
      h('button', {
        ref: addButtonRef,
        'aria-label': 'add',
        onClick: () => ref.current?.handleAdd()
      }),
      h(InputList, { ref, addButtonRef, textList: docs, onChange: setDocs }),
      h(Query, {
        value: query,
        imgs: [],
        onClear: () => setQuery(''),
        onChange: setQuery,
        onSubmit: empty,
        onUploadImages: empty,
        onDeleteImage: empty
      })
    );
  }
  const press = async (name: string) => {
    const button = document.querySelector<HTMLButtonElement>(
      'button[aria-label="' + name + '"]'
    );
    assert.ok(button, name);
    await act(async () => {
      button.focus();
      button.click();
    });
  };
  const focused = () => document.activeElement?.getAttribute('aria-label');
  try {
    await act(async () => root.render(h(Harness)));
    await press('playground.document.clear 1');
    assert.equal(focused(), 'playground.document.label 1');
    assert.equal(snapshot.length, 2);
    assert.equal(snapshot[0].content, '');
    assert.deepEqual(snapshot[0].imgs, []);
    assert.deepEqual(snapshot[1], sample[1]);
    await press('add');
    assert.equal(focused(), 'playground.document.label 3');
    await press('playground.document.delete 3');
    assert.equal(focused(), 'playground.document.label 2');
    await press('playground.document.delete 1');
    assert.equal(focused(), 'playground.document.label 1');
    assert.equal(snapshot[0].uid, -2);
    await press('playground.document.delete 1');
    assert.equal(focused(), 'add');
    await press('playground.rerank.clearQuery');
    assert.equal(focused(), 'playground.rerank.query');
    assert.equal((document.activeElement as HTMLTextAreaElement).value, '');
  } finally {
    await act(async () => root.unmount());
    dom.window.close();
  }
});
