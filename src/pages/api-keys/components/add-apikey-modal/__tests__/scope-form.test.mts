import assert from 'node:assert/strict';
import { test, mock } from 'node:test';
import { JSDOM } from 'jsdom';
const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'http://localhost/',
  pretendToBeVisual: true
});
const w = dom.window;
for (const k of [
  'window',
  'document',
  'navigator',
  'HTMLElement',
  'Element',
  'Node',
  'SVGElement',
  'ShadowRoot',
  'MutationObserver',
  'getComputedStyle',
  'Event',
  'MouseEvent'
]) {
  Object.defineProperty(globalThis, k, {
    value: k === 'window' ? w : (w as any)[k],
    configurable: true,
    writable: true
  });
}
Object.assign(globalThis, {
  IS_REACT_ACT_ENVIRONMENT: true,
  ResizeObserver: class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
});
w.matchMedia = () =>
  ({
    matches: false,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() {
      return true;
    }
  }) as any;
globalThis.matchMedia = w.matchMedia;
const React = await import('react');
const { createElement: h, act } = React;
const { createRoot } = await import('react-dom/client');
const { Form } = await import('antd');
const core = {
  AlertBlockInfo: ({ message }: any) =>
    h('div', { 'data-warning': true }, message),
  ThemeTag: ({ children }: any) => h('span', { 'data-tag': true }, children),
  SelectPanel: ({ value, onChange }: any) =>
    h(
      'button',
      {
        'data-panel': true,
        'data-value': JSON.stringify(value),
        type: 'button',
        onClick: () => onChange(['fixture-b'])
      },
      'select'
    ),
  useAppUtils: () => ({ getRuleMessage: () => 'required' })
};
mock.module('@tokenflash/core-ui', { namedExports: core });
mock.module('@umijs/max', {
  namedExports: {
    useIntl: () => ({
      formatMessage: ({ id }: any, values: any) =>
        id + (values ? JSON.stringify(values) : '')
    })
  }
});
mock.module(new URL('../../../../llmodels/apis/index.ts', import.meta.url), {
  namedExports: {
    queryMyModels: async () => ({
      items: [{ name: 'fixture-a' }, { name: 'fixture-b' }]
    })
  }
});
const { default: AllowModelsForm } = await import('../allow-models.tsx');
const { normalizeEditScopeState, buildPermissionSubmitFields } =
  await import('../scope-utils.ts');
const run = async (scope: string[], names: string[], fn: any) => {
  const currentData = { scope, allowed_model_names: names };
  let form: any;
  const node = document.createElement('div');
  document.body.appendChild(node);
  const root = createRoot(node);
  function Fixture() {
    const [f] = Form.useForm();
    form = f;
    React.useEffect(() => {
      f.setFieldsValue(normalizeEditScopeState(scope, names));
    }, [f]);
    return h(
      Form,
      {
        form: f,
        preserve: false,
        initialValues: {
          scope: ['inference'],
          allowed_type: 'all',
          allowed_model_names: []
        }
      },
      h(AllowModelsForm, { currentData, action: 'edit' })
    );
  }
  await act(async () => {
    root.render(h(Fixture));
  });
  const check = (s: string) =>
    node.querySelector(
      'input[type=checkbox][value="' + s + '"]'
    ) as HTMLInputElement;
  const toggle = async (s: string) => await act(async () => check(s).click());
  const panel = () => node.querySelector('[data-panel]') as HTMLElement | null;
  const warning = () => node.querySelector('[data-warning]');
  const payload = () => {
    const v = form.getFieldsValue(true);
    return buildPermissionSubmitFields({
      isEdit: true,
      storedScope: scope,
      storedAllowedModelNames: names,
      currentScope: v.scope,
      currentAllowedType: v.allowed_type,
      currentAllowedModelNames: v.allowed_model_names
    });
  };
  try {
    await fn({ node, form, toggle, panel, warning, payload, check });
  } finally {
    await act(async () => root.unmount());
    node.remove();
  }
};
test('real Form legacy combined untouched and narrowing', async () =>
  run(
    ['management', 'inference'],
    ['fixture-a'],
    async ({ node, toggle, panel, warning, payload }: any) => {
      assert.deepEqual(payload(), {});
      assert.equal(panel(), null);
      assert.equal(warning(), null);
      assert.equal(node.querySelector('[data-tag]').textContent, 'fixture-a');
      await toggle('management');
      assert.equal(panel()?.dataset.value, '["fixture-a"]');
      assert.deepEqual(payload(), {
        scope: ['inference'],
        allowed_model_names: ['fixture-a']
      });
    }
  ));
test('real Form toggle management then restore retained model', async () =>
  run(
    ['inference'],
    ['fixture-a'],
    async ({ toggle, panel, warning, payload }: any) => {
      assert.equal(panel()?.dataset.value, '["fixture-a"]');
      await toggle('management');
      assert.equal(panel(), null);
      assert.ok(warning());
      assert.deepEqual(payload(), {
        scope: ['management', 'inference'],
        allowed_model_names: []
      });
      await toggle('management');
      assert.equal(panel()?.dataset.value, '["fixture-a"]');
      assert.equal(warning(), null);
      assert.deepEqual(payload(), {});
    }
  ));
test('real Form legacy management-only to inference across absent fields', async () =>
  run(
    ['management'],
    ['fixture-a'],
    async ({ toggle, panel, warning, payload }: any) => {
      assert.deepEqual(payload(), {});
      await toggle('management');
      assert.ok(warning());
      await toggle('inference');
      assert.equal(panel()?.dataset.value, '["fixture-a"]');
      assert.deepEqual(payload(), {
        scope: ['inference'],
        allowed_model_names: ['fixture-a']
      });
    }
  ));
test('real Form model selection sent to normal submit helper', async () =>
  run(['inference'], ['fixture-a'], async ({ panel, payload }: any) => {
    await act(async () => panel().click());
    assert.deepEqual(payload(), {
      scope: ['inference'],
      allowed_model_names: ['fixture-b']
    });
  }));
test('destroyed form clears preserved permission fields before a new key', async () => {
  const node = document.createElement('div');
  document.body.appendChild(node);
  const root = createRoot(node);
  let form: any;
  const currentData = {
    scope: ['management'],
    allowed_model_names: ['fixture-a']
  };
  function DrawerFixture({ open, edit }: { open: boolean; edit: boolean }) {
    const [f] = Form.useForm();
    form = f;
    React.useEffect(() => {
      if (open && edit)
        f.setFieldsValue(
          normalizeEditScopeState(
            currentData.scope,
            currentData.allowed_model_names
          )
        );
    }, [f, open, edit]);
    return open
      ? h(
          Form,
          {
            form: f,
            preserve: false,
            clearOnDestroy: true,
            initialValues: {
              scope: ['inference'],
              allowed_type: 'all',
              allowed_model_names: []
            }
          },
          h(AllowModelsForm, {
            currentData: edit ? currentData : null,
            action: edit ? 'edit' : 'create'
          })
        )
      : null;
  }
  try {
    await act(async () =>
      root.render(h(DrawerFixture, { open: true, edit: true }))
    );
    assert.equal(form.getFieldValue('allowed_type'), 'custom');
    assert.deepEqual(form.getFieldValue('allowed_model_names'), ['fixture-a']);
    await act(async () =>
      root.render(h(DrawerFixture, { open: false, edit: false }))
    );
    await act(async () =>
      root.render(h(DrawerFixture, { open: true, edit: false }))
    );
    assert.deepEqual(form.getFieldsValue(true), {
      scope: ['inference'],
      allowed_type: 'all',
      allowed_model_names: []
    });
  } finally {
    await act(async () => root.unmount());
    node.remove();
  }
});
