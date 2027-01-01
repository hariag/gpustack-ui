import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { act, createElement, Fragment, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const empty = () => null;
const passChildren = ({ children }: any) =>
  createElement(Fragment, null, children);

let segmentedOnChange: ((value: string) => void) | undefined;
let sourceControls: any;
let card: any;
let details: any;
let repository: any;
let nim: any;
let builtin: any;
let query: any;
let urlParams = '';
let initialFilters: any;
let querySource = async () => ({ items: [{ source: 'model_scope' }] });
const navigate = mock.fn();
const clearRows = mock.fn();
const refetch = mock.fn();
const writeAtom = mock.fn();
const rows = [
  { origin: 'builtin', item: { id: 42, name: 'Built in' } },
  ...['model_scope', 'huggingface'].map((origin) => ({
    origin,
    item: {
      source: origin,
      id: 'org/model',
      repo_id: 'org/model',
      name: 'model'
    }
  })),
  {
    origin: 'nvcr',
    item: {
      id: 'nim/org/model',
      name: 'Model',
      source: 'nvcr',
      image_name: 'nvcr.io/nim/org/model:2.1.7'
    }
  }
];
let onBrowse: ((row: any) => void) | undefined;
let pickerProps: any;
let pickerMounts = 0;
let pickerUnmounts = 0;
const openTransitions: boolean[] = [];

const saveScrollHeight = mock.fn();
const restoreScrollHeight = mock.fn();

mock.module(
  new URL('../../_components/feature-figure.module.less', import.meta.url).href,
  { defaultExport: {} }
);
mock.module(
  new URL('../style/model-surface.module.less', import.meta.url).href,
  {
    defaultExport: {}
  }
);
mock.module(
  new URL('../components/catalog/categories.tsx', import.meta.url).href,
  {
    namedExports: {
      __esModule: true,
      default: () => null,
      CatalogView: () => null
    }
  }
);
mock.module(
  new URL('../components/catalog/catalog-item.tsx', import.meta.url).href,
  {
    defaultExport: (props: any) => {
      card = props;
      return null;
    }
  }
);
mock.module('@umijs/max', {
  namedExports: {
    useIntl: () => ({ formatMessage: ({ id }: any) => id }),
    useNavigate: () => navigate,
    useSearchParams: () => [new URLSearchParams(urlParams)]
  }
});
mock.module('jotai', {
  namedExports: { useAtom: () => [null, writeAtom] }
});
mock.module('@ant-design/icons', {
  namedExports: { SearchOutlined: empty }
});
mock.module('antd', {
  namedExports: {
    Button: empty,
    Space: passChildren,
    Segmented: (props: any) => {
      if (props.options[0].value === 'models')
        segmentedOnChange = props.onChange;
      return null;
    },
    message: { success: empty, error: empty }
  }
});
mock.module('@tokenflash/core-ui', {
  namedExports: {
    FilterBar: empty,
    IconFont: empty,
    InfiniteScrollerProvider: passChildren,
    NoResult: empty,
    useBodyScroll: () => ({ saveScrollHeight, restoreScrollHeight })
  }
});

const moduleMock = (path: string, exports: any) =>
  mock.module(new URL(path, import.meta.url).href, exports);

moduleMock('../../../atoms/models.ts', {
  namedExports: {
    modelsExpandKeysAtom: {},
    modelsSessionAtom: {}
  }
});
moduleMock('../../../config/index.ts', {
  namedExports: { PageAction: { CREATE: 'create' } }
});
moduleMock('../../../hooks/use-table-fetch.ts', {
  defaultExport: ({ defaultQueryParams }: any) => {
    initialFilters = defaultQueryParams;
    const [params, setParams] = useState({
      ...defaultQueryParams,
      page: 4,
      search: 'model',
      categories: 'llm'
    });
    query = params;
    return {
      dataSource: {
        dataList: rows,
        loading: false,
        loadend: true,
        totalPage: 4
      },
      queryParams: params,
      fetchData: empty,
      setDataSource: clearRows,
      handleQueryChange: (filters: any) => {
        refetch(filters);
        setParams((state: any) => ({ ...state, ...filters }));
      },
      loadMore: empty,
      handleNameChange: empty
    };
  }
});
moduleMock('../../_components/category-select.tsx', {
  namedExports: { categorySelectRenderProps: {} }
});
let emptyProps: any;
moduleMock('../../_components/inventory-empty.tsx', {
  defaultExport: (props: any) => {
    emptyProps = props;
    return null;
  }
});
moduleMock('../../../utils/localstore/index.ts', {
  namedExports: { IS_FIRST_LOGIN: 'is_first_login', writeState: empty }
});
moduleMock('../../_components/page-box.tsx', {
  namedExports: {
    __esModule: true,
    default: passChildren,
    HeaderLeft: passChildren,
    HeaderRight: passChildren
  }
});
moduleMock('../../_components/source-config/index.tsx', {
  namedExports: { useSourceConfigVisible: () => false }
});
moduleMock('../apis/index.ts', {
  namedExports: {
    createModel: mock.fn(async () => ({ id: 71 })),
    queryCatalogItemSpec: () => querySource(),
    queryCatalogList: mock.fn(async () => ({ items: [] }))
  }
});
moduleMock('../apis/recipes.ts', {
  namedExports: { queryRecipe: mock.fn() }
});
moduleMock('../apis/external-catalog.ts', {
  namedExports: { queryCatalogPage: mock.fn() }
});
moduleMock('../components/catalog/catalog-sources.tsx', {
  defaultExport: (props: any) => {
    sourceControls = props;
    return null;
  }
});
moduleMock('../components/catalog/catalog-details.tsx', {
  defaultExport: (props: any) => {
    details = props;
    useEffect(
      () => () => {
        details = undefined;
      },
      []
    );
    return null;
  }
});
moduleMock('../components/catalog/repository-deployment.tsx', {
  defaultExport: (props: any) => {
    repository = props;
    useEffect(
      () => () => {
        repository = undefined;
      },
      []
    );
    return null;
  }
});
moduleMock('../components/nim-recipes/index.tsx', {
  namedExports: {
    NimDeployDrawer: (props: any) => {
      nim = props;
      return null;
    },
    NimRecipeManager: empty
  }
});
moduleMock('../components/catalog/catalog-list.tsx', {
  defaultExport: ({ dataList, renderItem }: any) => {
    assert.equal(dataList.length, 1);
    return renderItem(dataList[0]);
  }
});
moduleMock('../components/catalog/catalog-source-entry.tsx', {
  defaultExport: empty
});
moduleMock('../components/deployment/deploy-builtin-modal.tsx', {
  defaultExport: (props: any) => {
    builtin = props;
    return null;
  }
});
moduleMock('../components/recipe-management/recipes-view.tsx', {
  defaultExport: (props: any) => {
    onBrowse = props.onBrowse;
    return null;
  }
});
moduleMock('../components/recipe/recipe-picker.tsx', {
  defaultExport: (props: any) => {
    pickerProps = props;
    useEffect(() => {
      pickerMounts += 1;
      return () => {
        pickerUnmounts += 1;
      };
    }, []);
    useEffect(() => {
      openTransitions.push(props.open);
    }, [props.open]);
    return null;
  }
});
moduleMock('../config/index.ts', {
  namedExports: {
    categoryOptions: [],
    modelSourceMap: {
      huggingface_value: 'huggingface',
      modelscope_value: 'model_scope'
    }
  }
});
moduleMock('../config/recipes.ts', {
  namedExports: { recipeCard: () => ({}) }
});

const { default: Catalog } = await import('../catalog.tsx');

test('RecipePicker stays mounted on close so ScrollerModal restores body scroll', async () => {
  const dom = new JSDOM('<div id="root"></div>');
  Object.assign(globalThis, {
    window: dom.window,
    document: dom.window.document,
    IS_REACT_ACT_ENVIRONMENT: true
  });
  const root = createRoot(document.getElementById('root')!);

  try {
    await act(async () => {
      root.render(createElement(Catalog));
    });
    assert.equal(pickerMounts, 1);
    assert.equal(pickerUnmounts, 0);
    assert.equal(pickerProps.open, false);

    await act(async () => {
      segmentedOnChange?.('recipes');
    });
    assert.equal(typeof onBrowse, 'function');

    await act(async () => {
      onBrowse?.({
        recipe_id: 'org/model',
        recipe_title: 'Model',
        variant: { name: 'vllm-h100' }
      });
    });
    assert.equal(pickerMounts, 1);
    assert.equal(pickerUnmounts, 0);
    assert.equal(pickerProps.open, true);
    assert.equal(pickerProps.recipeId, 'org/model');
    assert.equal(pickerProps.browse.variant, 'vllm-h100');

    await act(async () => {
      pickerProps.onCancel();
    });
    assert.equal(pickerMounts, 1);
    assert.equal(pickerUnmounts, 0);
    assert.equal(pickerProps.open, false);
    assert.deepEqual(openTransitions, [false, true, false]);
  } finally {
    await act(async () => root.unmount());
    dom.window.close();
  }
});

test('playground category opens the catalog and Explore waits for the configured hub', async () => {
  const dom = new JSDOM('<div id="root"></div>');
  Object.assign(globalThis, {
    window: dom.window,
    document: dom.window.document,
    IS_REACT_ACT_ENVIRONMENT: true
  });
  const root = createRoot(document.getElementById('root')!);
  const original = querySource;
  let resolve!: (v: { items: { source: string }[] }) => void;
  querySource = () =>
    new Promise((r) => {
      resolve = r;
    });
  urlParams = 'category=embedding';
  try {
    await act(async () => root.render(createElement(Catalog)));
    assert.equal(initialFilters.categories, 'embedding');
    const pending = sourceControls.onExplore();
    resolve({ items: [{ source: 'model_scope' }] });
    await act(async () => {
      await pending;
    });
    assert.deepEqual(writeAtom.mock.calls.at(-1)?.arguments, [
      { source: 'model_scope' }
    ]);
    assert.deepEqual(navigate.mock.calls.at(-1)?.arguments, [
      '/models/deployments'
    ]);
  } finally {
    querySource = original;
    urlParams = '';
    await act(async () => root.unmount());
    dom.window.close();
  }
});

test('Explore opens the enabled HF mirror in the catalog with the existing search and task', async () => {
  const { setPublicHFEndpoint } =
    await import('../components/catalog/hf-endpoint.ts');
  const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost/' });
  Object.assign(globalThis, {
    window: dom.window,
    document: dom.window.document,
    IS_REACT_ACT_ENVIRONMENT: true
  });
  dom.window.localStorage.setItem(
    'tokenflash:userInfo',
    JSON.stringify({ id: 19 })
  );
  const root = createRoot(document.getElementById('root')!);
  const beforeNavigation = navigate.mock.callCount();
  const beforeSession = writeAtom.mock.callCount();
  const original = querySource;
  querySource = async () => ({ items: [{ source: 'huggingface' }] });
  try {
    assert.equal(setPublicHFEndpoint(true), true);
    await act(async () => root.render(createElement(Catalog)));
    assert.equal(sourceControls.source, 'builtin');
    await act(async () => sourceControls.onExplore());
    assert.equal(sourceControls.source, 'huggingface');
    assert.equal(query.page, 1);
    assert.equal(query.search, 'model');
    assert.equal(query.categories, 'llm');
    assert.equal(navigate.mock.callCount(), beforeNavigation);
    assert.equal(writeAtom.mock.callCount(), beforeSession);
  } finally {
    querySource = original;
    await act(async () => root.unmount());
    dom.window.close();
  }
});

test('Explore waits for ModelScope even if the user enabled a public HF mirror', async () => {
  const { setPublicHFEndpoint } =
    await import('../components/catalog/hf-endpoint.ts');
  const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost/' });
  Object.assign(globalThis, {
    window: dom.window,
    document: dom.window.document,
    IS_REACT_ACT_ENVIRONMENT: true
  });
  dom.window.localStorage.setItem(
    'tokenflash:userInfo',
    JSON.stringify({ id: 19 })
  );
  const root = createRoot(document.getElementById('root')!);
  const original = querySource;
  let resolve!: (v: { items: { source: string }[] }) => void;
  querySource = () =>
    new Promise((r) => {
      resolve = r;
    });
  const before = navigate.mock.callCount();
  try {
    assert.equal(setPublicHFEndpoint(true), true);
    await act(async () => root.render(createElement(Catalog)));
    await act(async () => {
      const pending = sourceControls.onExplore();
      resolve({ items: [{ source: 'model_scope' }] });
      await pending;
    });
    assert.equal(sourceControls.source, 'builtin');
    assert.equal(navigate.mock.callCount(), before + 1);
    assert.deepEqual(navigate.mock.calls.at(-1)?.arguments, [
      '/models/deployments'
    ]);
    assert.deepEqual(writeAtom.mock.calls.at(-1)?.arguments, [
      { source: 'model_scope' }
    ]);
  } finally {
    querySource = original;
    await act(async () => root.unmount());
    dom.window.close();
  }
});

test('catalog deep link selects HF with category while unknown sources default to builtin', async () => {
  for (const [source, expected] of [
    ['huggingface', 'huggingface'],
    ['untrusted', 'builtin']
  ]) {
    const dom = new JSDOM('<div id="root"></div>', {
      url: 'http://localhost/'
    });
    Object.assign(globalThis, {
      window: dom.window,
      document: dom.window.document,
      IS_REACT_ACT_ENVIRONMENT: true
    });
    const root = createRoot(document.getElementById('root')!);
    urlParams = 'source=' + source + '&category=embedding';
    try {
      await act(async () => root.render(createElement(Catalog)));
      assert.equal(initialFilters.origin, expected);
      assert.equal(initialFilters.categories, 'embedding');
      assert.equal(sourceControls.source, expected);
    } finally {
      urlParams = '';
      await act(async () => root.unmount());
      dom.window.close();
    }
  }
});

test('switching HF endpoints clears old details and draft, preserves filters and only refetches the HF tab', async () => {
  const { setPublicHFEndpoint } =
    await import('../components/catalog/hf-endpoint.ts');
  const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost/' });
  Object.assign(globalThis, {
    window: dom.window,
    document: dom.window.document,
    IS_REACT_ACT_ENVIRONMENT: true
  });
  dom.window.localStorage.setItem(
    'tokenflash:userInfo',
    JSON.stringify({ id: 19 })
  );
  const root = createRoot(document.getElementById('root')!);
  try {
    await act(async () => root.render(createElement(Catalog)));
    refetch.mock.resetCalls();
    await act(async () => {
      setPublicHFEndpoint(true);
    });
    assert.equal(refetch.mock.callCount(), 0);
    await act(async () => sourceControls.onChange('huggingface'));
    await act(async () => card.onDetails());
    assert.equal(details.row.origin, 'huggingface');
    refetch.mock.resetCalls();
    await act(async () => {
      setPublicHFEndpoint(false);
    });
    assert.equal(details, undefined);
    assert.equal(clearRows.mock.calls.at(-1)?.arguments[0].dataList.length, 0);
    assert.equal(refetch.mock.callCount(), 1);
    assert.equal(query.page, 1);
    assert.equal(query.search, 'model');
    assert.equal(query.categories, 'llm');
    await act(async () => card.onDeploy());
    assert.equal(repository.model.source, 'huggingface');
    await act(async () => {
      setPublicHFEndpoint(true);
    });
    assert.equal(repository, undefined);
  } finally {
    await act(async () => root.unmount());
    dom.window.close();
  }
});

test('catalog keeps filters across hubs and passes the active card to the matching deployment drawer', async () => {
  const dom = new JSDOM('<div id="root"></div>');
  Object.assign(globalThis, {
    window: dom.window,
    document: dom.window.document,
    IS_REACT_ACT_ENVIRONMENT: true
  });
  const root = createRoot(document.getElementById('root')!);
  try {
    await act(async () => root.render(createElement(Catalog)));
    assert.equal(sourceControls.source, 'builtin');
    await act(async () => card.onDeploy());
    assert.equal(builtin.current.id, 42);
    await act(async () => builtin.onCancel());
    assert.equal(query.page, 4);
    await act(async () => emptyProps.onRetry());
    assert.equal(query.page, 1);
    for (const source of ['model_scope', 'huggingface', 'nvcr']) {
      await act(async () => sourceControls.onChange(source));
      assert.equal(query.search, 'model');
      assert.equal(query.categories, 'llm');
      assert.equal(query.page, 1);
      assert.equal(card.row.origin, source);
      await act(async () => card.onDetails());
      assert.equal(details.row.origin, source);
      await act(async () => details.onDeploy(details.row));
      if (source === 'nvcr') {
        assert.equal(nim.image.image, 'nvcr.io/nim/org/model:2.1.7');
        await act(async () => nim.onCancel());
      } else {
        assert.equal(repository.model.name, 'org/model');
        assert.equal(repository.model.source, source);
        await act(async () => repository.onCancel());
      }
    }
  } finally {
    await act(async () => root.unmount());
    dom.window.close();
  }
});
