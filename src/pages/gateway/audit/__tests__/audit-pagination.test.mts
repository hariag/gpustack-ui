import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { act, createElement, Fragment } from 'react';
import { createRoot } from 'react-dom/client';

const empty = () => null;
const passChildren = ({ children }: any) =>
  createElement(Fragment, null, children);
const local = (path: string) => new URL(path, import.meta.url).href;

const paginationStore: Record<string, { perPage?: number }> = {};
const queries: any[] = [];
let tableProps: any;
let searchParams = new URLSearchParams();
let filterBarProps: any;
const exports: any[] = [];

mock.module('@umijs/max', {
  namedExports: {
    useAccess: () => ({ canSeeOrgAdmin: true }),
    useIntl: () => ({ formatMessage: ({ id }: any) => id }),
    useSearchParams: () => [searchParams],
    useNavigate: () => empty
  }
});
mock.module('antd', {
  namedExports: {
    Button: ({ children, onClick }: any) =>
      createElement('button', { onClick }, children),
    Tabs: ({ items, activeKey }: any) =>
      items.find((item: any) => item.key === activeKey)?.children ?? null,
    Flex: passChildren
  }
});
mock.module('@ant-design/icons', {
  namedExports: { ArrowRightOutlined: empty }
});
mock.module('ahooks', {
  namedExports: { useMemoizedFn: (fn: unknown) => fn }
});
mock.module('@tokenflash/core-ui', {
  namedExports: {
    ThemeTag: ({ children, onClose }: any) =>
      createElement('button', { onClick: onClose }, children),
    Table: (props: any) => {
      tableProps = props;
      return null;
    }
  }
});
mock.module(local('../../../../config/settings.ts'), {
  namedExports: {
    PaginationKey: { UsageDetails: 'UsageDetails' }
  }
});
mock.module(local('../../../../hooks/use-pagination-status.ts'), {
  namedExports: {
    usePaginationStatus: (key: string) => ({
      pagination: paginationStore[key] || {},
      setPagination: (val: { perPage: number }) => {
        if (!key) return;
        paginationStore[key] = { ...paginationStore[key], ...val };
      }
    })
  }
});
mock.module(local('../../../_components/page-box.tsx'), {
  defaultExport: passChildren
});
mock.module(local('../../../usage/apis/usage-details.ts'), {
  namedExports: {
    USAGE_DETAILS_EXPORT: '/export',
    USAGE_DETAILS_EXPORT_ESTIMATE: '/estimate'
  }
});
mock.module(local('../../../usage/services/use-export-usage.ts'), {
  defaultExport: () => ({
    exporting: false,
    estimating: false,
    exportWithPreflight: (p: any) => exports.push(p)
  })
});
mock.module(local('../management-tab.tsx'), { defaultExport: empty });
mock.module(local('../components/filter-bar.tsx'), {
  defaultExport: (props: any) => {
    filterBarProps = props;
    return null;
  }
});
mock.module(local('../hooks/use-columns.tsx'), { defaultExport: () => [] });
mock.module(local('../services/use-query.ts'), {
  defaultExport: () => ({
    detailData: { items: [], pagination: { total: 40 } },
    loading: false,
    fetchData: (params: any) => {
      queries.push(params);
    }
  })
});
mock.module(local('../services/use-query-meta.ts'), {
  defaultExport: () => ({
    detailData: {},
    fetchData: empty
  })
});

const { default: Audit } = await import('../index.tsx');
const { auditQueryString } =
  await import('../../../usage/components/audit-link.tsx');

const mount = async () => {
  const dom = new JSDOM('<div id="root"></div>');
  Object.assign(globalThis, {
    window: dom.window,
    document: dom.window.document,
    IS_REACT_ACT_ENVIRONMENT: true
  });
  const root = createRoot(document.getElementById('root')!);
  await act(async () => root.render(createElement(Audit)));
  return async () => {
    await act(async () => root.unmount());
    dom.window.close();
  };
};

test('Audit list persists pageSize across unmount and remount', async () => {
  delete paginationStore.UsageDetails;
  queries.length = 0;

  const unmountFirst = await mount();
  try {
    assert.equal(tableProps.tableName, 'UsageDetails');
    assert.equal(tableProps.pagination.pageSize, 20);
    assert.equal(queries.at(-1).perPage, 20);

    await act(async () => tableProps.pagination.onChange(2, 50));
    assert.equal(paginationStore.UsageDetails?.perPage, 50);
    assert.equal(queries.at(-1).page, 1);
    assert.equal(queries.at(-1).perPage, 50);
  } finally {
    await unmountFirst();
  }

  const unmountSecond = await mount();
  try {
    assert.equal(tableProps.pagination.pageSize, 50);
    assert.equal(tableProps.pagination.hideOnSinglePage, false);
    assert.equal(queries.at(-1).perPage, 50);
  } finally {
    await unmountSecond();
    delete paginationStore.UsageDetails;
  }
});

test('Audit pagination names both directions without replacing page links or changing disabled state', async () => {
  const unmount = await mount();
  try {
    const { itemRender } = tableProps.pagination;
    const button = createElement('button', { disabled: true, type: 'button' });
    const prev = itemRender(1, 'prev', button);
    const next = itemRender(2, 'next', button);
    assert.equal(prev.props['aria-label'], 'usage.chart.previousPage');
    assert.equal(next.props['aria-label'], 'usage.chart.nextPage');
    assert.equal(prev.props.disabled, true);
    assert.equal(next.props.type, 'button');
    assert.equal(itemRender(2, 'page', button), button);
    assert.equal(itemRender(5, 'jump-next', '…'), '…');
  } finally {
    await unmount();
  }
});

test('Tokens audit link carries exclusion through list, export, and removable chips', async () => {
  queries.length = 0;
  exports.length = 0;
  const dates = { start_date: '2026-12-01', end_date: '2026-12-30' };
  const excluded = ['image_generation', 'video_generation'];
  searchParams = new URLSearchParams(
    auditQueryString({ exclude_operations: excluded }, dates, 'all')
  );
  assert.deepEqual(searchParams.getAll('exclude_operations'), excluded);
  const unmount = await mount();
  try {
    assert.deepEqual(queries.at(-1).exclude_operations, excluded);
    assert.equal(queries.at(-1).operation, undefined);
    await act(async () => filterBarProps.onExport());
    assert.deepEqual(exports.at(-1).exclude_operations, excluded);
    const image = Array.from(document.querySelectorAll('button')).find(
      (b) => b.textContent === 'Image'
    )!;
    assert.ok(image);
    await act(async () => image.click());
    assert.deepEqual(queries.at(-1).exclude_operations, ['video_generation']);
    const video = Array.from(document.querySelectorAll('button')).find(
      (b) => b.textContent === 'Video'
    )!;
    await act(async () => video.click());
    assert.equal(queries.at(-1).exclude_operations, undefined);
  } finally {
    await unmount();
    searchParams = new URLSearchParams();
  }
});

test('positive Media audit link still carries only operation filters', () => {
  const dates = { start_date: '2026-12-01', end_date: '2026-12-30' };
  const search = new URLSearchParams(
    auditQueryString(
      {
        operations: ['image_generation'],
        exclude_operations: ['video_generation']
      },
      dates,
      'all'
    )
  );
  assert.deepEqual(search.getAll('operation'), ['image_generation']);
  assert.deepEqual(search.getAll('exclude_operations'), []);
});
