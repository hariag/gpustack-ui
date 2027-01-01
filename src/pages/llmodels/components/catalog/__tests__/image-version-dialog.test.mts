import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';

let input: any;
let modal: any;
const passthrough = ({ children }: any) => children;
mock.module('@umijs/max', {
  namedExports: { useIntl: () => ({ formatMessage: ({ id }: any) => id }) }
});
mock.module('antd', {
  namedExports: {
    Modal: (props: any) => {
      modal = props;
      return props.children;
    },
    Input: (props: any) => {
      input = props;
      return null;
    },
    Flex: passthrough,
    Typography: { Text: passthrough }
  }
});
const { default: Dialog } = await import('../image-version-dialog.tsx');
const { deploymentTarget } = await import('../external-catalog.ts');

test('the version dialog never forwards latest, and Enter forwards exactly the displayed reference', async () => {
  const dom = new JSDOM('<div id="root"></div>');
  Object.assign(globalThis, {
    window: dom.window,
    document: dom.window.document,
    IS_REACT_ACT_ENVIRONMENT: true
  });
  const root = createRoot(document.getElementById('root')!);
  const onConfirm = mock.fn();
  const repository = 'nvcr.io/nim/nvidia/cosmos3';
  const target = deploymentTarget({
    source: 'nvcr',
    id: 'c3',
    name: 'Cosmos3',
    image_name: repository + ':latest'
  });
  assert.equal(target?.kind, 'version');
  try {
    await act(async () =>
      root.render(
        createElement(Dialog, { target, onCancel: () => {}, onConfirm })
      )
    );
    assert.equal(modal.okButtonProps.disabled, true);
    for (const bad of ['latest', 'other/name:1.0', 'a'.repeat(129)]) {
      await act(async () => input.onChange({ target: { value: bad } }));
      assert.equal(input['aria-invalid'], true);
      input.onPressEnter();
      modal.onOk();
      assert.equal(onConfirm.mock.callCount(), 0);
    }
    await act(async () => input.onChange({ target: { value: '2.0.1' } }));
    assert.equal(modal.okButtonProps.disabled, false);
    assert.ok(document.body.textContent?.includes(repository + ':2.0.1'));
    input.onPressEnter();
    assert.equal(onConfirm.mock.callCount(), 1);
    assert.equal(
      onConfirm.mock.calls[0].arguments[0].image.image,
      repository + ':2.0.1'
    );
    assert.equal(target.item.image_name, repository + ':latest');
  } finally {
    await act(async () => root.unmount());
    dom.window.close();
  }
});
