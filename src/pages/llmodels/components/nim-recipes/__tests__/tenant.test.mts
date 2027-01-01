import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';

const local = (path: string) => new URL(path, import.meta.url).href;
const pass = ({ children }: any) => children;
const noop = () => null;
const t = (key: string) => key;
let confirmDisable: () => Promise<void>;
let finish: (values: unknown) => Promise<void>;
const draft = {
  name: 'test',
  version: '1',
  engine: 'vllm',
  content: 'max_model_len: 4096'
};
const record = {
  ...draft,
  id: 'one',
  owner_principal_id: 4,
  digest: 'a'.repeat(64),
  disabled: false
};
const toggleRecipe = mock.fn(async () => record);
const publishRecipe = mock.fn(async () => record);
const validateRecipe = mock.fn(async () => record);
mock.module(local('../../../apis/nim-recipes.ts'), {
  namedExports: {
    listRecipes: async () => ({ owner_principal_id: 4, items: [record] }),
    loadRecipe: async () => record,
    toggleRecipe,
    publishRecipe,
    validateRecipe
  }
});
mock.module(local('../../../../../hooks/use-pagination-status.ts'), {
  namedExports: { usePaginationStatus: () => ({ pagination: { perPage: 10 } }) }
});
mock.module(local('../deploy-drawer.tsx'), {
  namedExports: { NimDeployDrawer: noop }
});
mock.module(local('../shared.tsx'), {
  namedExports: {
    RecipeInput: noop,
    useNimText: () => t,
    engineOptions: [],
    engineName: t,
    showError: async () => ''
  }
});
mock.module('@umijs/max', {
  namedExports: {
    useAccess: () => ({ canSeeOrgAdmin: true }),
    useNavigate: () => noop,
    useIntl: () => ({ formatMessage: ({ id }: any) => id })
  }
});
mock.module('@ant-design/icons', {
  namedExports: {
    PlusOutlined: noop,
    ReloadOutlined: noop,
    SearchOutlined: noop
  }
});
mock.module('@tokenflash/core-ui', {
  namedExports: {
    CommandViewer: noop,
    FormDrawer: pass,
    GSDrawer: pass,
    PageTools: noop,
    Input: { Input: noop },
    ModalFooter: noop,
    SectionTitle: noop,
    Select: noop,
    useAppUtils: () => ({ getRuleMessage: noop }),
    useSubmitLock: () => ({ run: (fn: () => unknown) => fn() }),
    Table: ({ columns, dataSource }: any) =>
      dataSource.length
        ? columns
            .find((c: any) => c.key === 'actions')
            .render(null, dataSource[0])
        : null
  }
});
mock.module('antd', {
  namedExports: {
    Alert: ({ title }: any) => title,
    Button: pass,
    Col: pass,
    Flex: pass,
    Row: pass,
    Input: noop,
    Space: pass,
    Tag: noop,
    Typography: { Text: pass },
    message: { success: noop },
    Form: Object.assign(
      ({ onFinish }: any) => {
        finish = onFinish;
        return null;
      },
      { Item: noop, useForm: () => [{}] }
    ),
    Popconfirm: ({ onConfirm }: any) => {
      confirmDisable = onConfirm;
      return null;
    }
  }
});
const { NimRecipeManager } = await import('../recipe-manager.tsx');
const { RecipeEditor } = await import('../add-recipe-modal.tsx');
test('a confirmation or validated recipe cannot write to another tab’s new organization', async () => {
  const dom = new JSDOM('<main></main>', { url: 'http://localhost/' });
  Object.assign(globalThis, {
    window: dom.window,
    document: dom.window.document,
    IS_REACT_ACT_ENVIRONMENT: true
  });
  const root = createRoot(dom.window.document.querySelector('main')!);
  const change = (id: number) =>
    dom.window.localStorage.setItem(
      'tokenflash:tenant_scope',
      JSON.stringify({ kind: 'organization', role: 'owner', id })
    );
  try {
    change(4);
    await act(async () => root.render(createElement(NimRecipeManager)));
    change(6);
    await act(async () => confirmDisable());
    assert.equal(toggleRecipe.mock.callCount(), 0);
    assert.match(dom.window.document.body.textContent!, /stale/);
    change(4);
    await act(async () =>
      root.render(
        createElement(RecipeEditor, { onCancel: noop, onPublished: noop })
      )
    );
    await act(async () => finish(draft));
    assert.equal(validateRecipe.mock.callCount(), 1);
    change(6);
    await act(async () => finish(draft));
    assert.equal(publishRecipe.mock.callCount(), 0);
    assert.match(dom.window.document.body.textContent!, /nim.stale/);
  } finally {
    await act(async () => root.unmount());
    dom.window.close();
  }
});
