import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import test from 'node:test';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { providerTargetCategoryValidationKey } from '../target-category';

test('real Ant Design form rejects stale decision targets on submit and restores valid state when switching back', async () => {
  const dom = new JSDOM('<div id="root"></div>');
  const saved = new Map<string, PropertyDescriptor | undefined>();
  const install = (key: string, value: unknown) => {
    saved.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, {
      value,
      configurable: true,
      writable: true
    });
  };
  const win = dom.window;
  install('window', win);
  install('document', win.document);
  install('HTMLElement', win.HTMLElement);
  install('Element', win.Element);
  install('SVGElement', win.SVGElement);
  install('getComputedStyle', win.getComputedStyle.bind(win));
  install('IS_REACT_ACT_ENVIRONMENT', true);
  Object.defineProperty(win, 'matchMedia', {
    value: () => ({
      matches: false,
      addListener() {},
      removeListener() {},
      addEventListener() {},
      removeEventListener() {}
    })
  });
  const { Form } = await import('antd');
  const root = createRoot(win.document.getElementById('root')!);
  let form: ReturnType<typeof Form.useForm>[0];
  let submitted: { targets?: unknown[]; categories?: string[] } | null = null;
  const lastSubmission = () => submitted;
  let errors: any[] = [];
  const FieldRegistrar = () => null;
  const sources = [
    { value: 12, providerType: 'tokenflash-lb-typesafe' },
    { value: 13, providerType: 'openai' }
  ];
  const decision = {
    provider_id: 12,
    weight: 100,
    overridden_model_name: 'synthetic-decision'
  };
  const compatible = {
    provider_id: 13,
    weight: 100,
    overridden_model_name: 'synthetic-llm'
  };

  const Fixture = () => {
    [form] = Form.useForm();
    return createElement(
      Form,
      {
        form,
        initialValues: { categories: ['decision'], targets: [decision] },
        onFinish: (values: any) => {
          submitted = values;
        },
        onFinishFailed: (failure: any) => {
          errors = failure.errorFields;
        }
      },
      createElement(
        Form.Item,
        { name: 'categories' },
        createElement(FieldRegistrar)
      ),
      createElement(
        Form.Item,
        { name: 'fallback_target' },
        createElement(FieldRegistrar)
      ),
      createElement(
        Form.Item,
        {
          name: 'targets',
          trigger: '',
          rules: [
            {
              validator: (_rule: unknown, targets: any[]) => {
                const key = providerTargetCategoryValidationKey(
                  (field) => form.getFieldValue(field),
                  sources,
                  targets || []
                );
                return key ? Promise.reject(key) : Promise.resolve();
              }
            }
          ]
        },
        createElement(FieldRegistrar)
      )
    );
  };
  const submit = async () => {
    submitted = null;
    errors = [];
    await act(async () => {
      form.submit();
    });
  };
  const set = async (key: string, value: unknown) => {
    await act(async () => form.setFieldValue(key, value));
  };
  try {
    await act(async () => root.render(createElement(Fixture)));
    await submit();
    assert.deepEqual(lastSubmission()?.categories, ['decision']);
    assert.deepEqual(lastSubmission()?.targets, [decision]);

    await set('categories', ['llm', 'decision']);
    await submit();
    assert.equal(submitted, null);
    assert.deepEqual(errors[0]?.errors, [
      'routes.form.target.categoryIncompatible'
    ]);
    assert.deepEqual(form!.getFieldValue('targets'), [decision]);

    await set('categories', ['decision']);
    await submit();
    assert.deepEqual(lastSubmission()?.targets, [decision]);

    await set('categories', ['llm', 'decision']);
    await set('targets', [compatible]);
    await set('fallback_target', decision);
    await submit();
    assert.equal(submitted, null);
    assert.deepEqual(errors[0]?.errors, [
      'routes.form.target.categoryIncompatible'
    ]);
    await set('fallback_target', undefined);
    await submit();
    assert.deepEqual(lastSubmission()?.categories, ['llm', 'decision']);
    assert.deepEqual(lastSubmission()?.targets, [compatible]);
  } finally {
    await act(async () => root.unmount());
    win.close();
    for (const [key, descriptor] of saved) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
  }
});
