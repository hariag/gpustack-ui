import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { after, afterEach, mock, test } from 'node:test';
import React, { act, createElement } from 'react';

const dom = new JSDOM('<!doctype html><div id="root"></div>');
Object.defineProperties(globalThis, {
  window: { configurable: true, value: dom.window },
  document: { configurable: true, value: dom.window.document },
  React: { configurable: true, value: React },
  IS_REACT_ACT_ENVIRONMENT: { configurable: true, value: true }
});
mock.module(new URL('../summary.module.less', import.meta.url).href, {
  defaultExport: {}
});
mock.module(
  new URL('../../components/usage-hint.module.less', import.meta.url).href,
  { defaultExport: {} }
);
const empty = () => null;
const wrapper = ({ children }: any) => createElement('div', null, children);
const resourceMeta = {
  creators: [],
  instances: [],
  volumes: [],
  organizations: [] as { value: number; label: string }[],
  user_groups: [] as { value: number; label: string }[]
};
const userIdentity = { value: { user_name: 'alice' }, current: { user_id: 7 } };
let tokenMeta: any = { users: [{ label: 'alice', identity: userIdentity }] };
let filterBar: any;
let data: Record<string, any> = {};
let plugin: any;
const summaryQuery = mock.fn(async (_params: any) => ({}));
const tokenQuery = mock.fn(async (_params: any) => ({}));
const mediaQuery = mock.fn(async (_params: any) => ({}));
const resourceQuery = mock.fn(async (_params: any) => ({}));
const storageQuery = mock.fn(async (_params: any) => ({}));

mock.module('@umijs/max', {
  namedExports: {
    useAccess: () => ({ canSeeOrgAdmin: true }),
    useIntl: () => ({ formatMessage: ({ id }: any) => id }),
    useModel: () => ({ initialState: { currentUser: { id: 7 } } })
  }
});
mock.module('@gpustack/core-ui', { namedExports: { CardWrapper: wrapper } });
mock.module('antd', { namedExports: { Col: wrapper, Row: wrapper } });
mock.module(new URL('../../../../plugins/index.ts', import.meta.url).href, {
  namedExports: { getGPUStackPlugin: () => plugin }
});
mock.module(
  new URL('../../../../hooks/use-cool-colors.ts', import.meta.url).href,
  {
    namedExports: { useCoolAccents: () => () => [] }
  }
);
mock.module(
  new URL('../../../../hooks/use-user-settings.ts', import.meta.url).href,
  {
    defaultExport: () => ({ isDarkTheme: false })
  }
);
mock.module(new URL('../../../../utils/index.ts', import.meta.url).href, {
  namedExports: { formatLargeNumber: String }
});
for (const path of ['bar-chart', 'pie-chart']) {
  mock.module(
    new URL(`../../../_components/${path}/index.tsx`, import.meta.url).href,
    {
      defaultExport: () => createElement('div', { 'data-chart': path })
    }
  );
}
mock.module(
  new URL('../../components/resource-filter-bar.tsx', import.meta.url).href,
  {
    defaultExport: (props: any) => {
      filterBar = props;
      return null;
    }
  }
);
mock.module(new URL('../../hooks/use-resource-meta.ts', import.meta.url).href, {
  defaultExport: () => resourceMeta
});
mock.module(
  new URL('../../services/use-query-meta-data.ts', import.meta.url).href,
  {
    defaultExport: () => ({ detailData: tokenMeta, fetchData: empty })
  }
);
mock.module(
  new URL('../services/use-query-timeseries-data.ts', import.meta.url).href,
  {
    defaultExport: (option?: { key?: string }) => ({
      detailData:
        data[
          option?.key === 'mediaTimeSeries'
            ? 'mediaTimeSeries'
            : 'use-query-timeseries-data'
        ] ?? {},
      loading: false,
      fetchData: option?.key === 'mediaTimeSeries' ? mediaQuery : tokenQuery
    })
  }
);
for (const [path, fetchData] of [
  ['use-query-usage-summary', summaryQuery],
  ['use-query-resource-breakdown', resourceQuery],
  ['use-query-storage-breakdown', storageQuery]
] as const) {
  mock.module(new URL(`../services/${path}.ts`, import.meta.url).href, {
    defaultExport: () => ({
      detailData: data[path] ?? {},
      loading: false,
      fetchData
    })
  });
}
const { createRoot } = await import('react-dom/client');
const { default: SummaryTab } = await import('../index.tsx');
let root: ReturnType<typeof createRoot>;
const mount = async () => {
  root = createRoot(document.getElementById('root')!);
  await act(async () => root.render(createElement(SummaryTab)));
};
afterEach(async () => {
  await act(async () => root?.unmount());
  plugin = undefined;
  data = {};

  tokenMeta = { users: [{ label: 'alice', identity: userIdentity }] };
  resourceMeta.organizations = [];
  resourceMeta.user_groups = [];
  for (const query of [
    summaryQuery,
    tokenQuery,
    mediaQuery,
    resourceQuery,
    storageQuery
  ]) {
    query.mock.resetCalls();
  }
});
after(() => dom.window.close());

test('empty overview shows one message per section and keeps reported zeros', async () => {
  data = {
    'use-query-usage-summary': {
      total_tokens: 0,
      input_tokens: 0,
      output_tokens: 0,
      unit_hours: 0,
      distribution: [],
      storage_gb_days: 0
    },
    'use-query-timeseries-data': { items: [] },
    'use-query-resource-breakdown': { items: [] },
    'use-query-storage-breakdown': { items: [] }
  };
  await mount();
  assert.equal(document.querySelectorAll('[role="status"]').length, 3);
  assert.equal(document.querySelectorAll('[data-chart]').length, 0);
  assert.equal(
    document.body.textContent?.match(/usage\.hint\.noUsage/g)?.length,
    3
  );
  assert.match(document.body.textContent || '', /0 h/);
});
test('unavailable metrics do not look like successful zero responses', async () => {
  await mount();
  assert.equal(
    document.body.textContent?.match(/usage\.hint\.unavailable/g)?.length,
    3
  );
  assert.doesNotMatch(document.body.textContent || '', /0 h/);
});
test('a live distribution remains visible when its trend is missing', async () => {
  data = {
    'use-query-usage-summary': {
      total_tokens: 19,
      input_tokens: 16,
      output_tokens: 3
    }
  };
  await mount();
  assert.equal(document.querySelectorAll('[data-chart="pie-chart"]').length, 1);
  assert.equal(document.querySelectorAll('[data-chart="bar-chart"]').length, 0);
  assert.match(document.body.textContent || '', /usage\.hint\.unavailable/);
});
test('a nonzero summary without plotted detail is distinct from zero usage', async () => {
  data = {
    'use-query-usage-summary': { unit_hours: 1, distribution: [] },
    'use-query-resource-breakdown': { items: [] }
  };
  await mount();
  assert.match(document.body.textContent || '', /usage\.hint\.noPlots/);
  assert.doesNotMatch(document.body.textContent || '', /usage\.hint\.noUsage/);
});

const DEFAULT_MEDIA_OPERATIONS = [
  'image_generation',
  'video_generation',
  'audio_speech',
  'audio_transcription'
];

test('summary forwards both metadata sources to the option extension', async () => {
  const options = [{ value: 4, label: 'testa' }];
  const resolveOptions = mock.fn(() => ({ organizations: options }));
  plugin = { usage: { summaryFilterOptions: resolveOptions } };
  await mount();
  assert.deepEqual(filterBar.organizationOptions, options);
  assert.deepEqual(resolveOptions.mock.calls.at(-1)?.arguments, [
    { resourceMeta, tokenMeta }
  ]);
});

test('summary composes plugin token filters with the selected user and clears them', async () => {
  const identity = { value: {}, current: { route_id: 21 } };
  const buildFilters = mock.fn(
    ({
      selectedOrganizations,
      selectedUserGroups
    }: {
      selectedOrganizations: number[];
      selectedUserGroups: number[];
    }) =>
      selectedOrganizations.length || selectedUserGroups.length
        ? { routes: [{ identity }] }
        : {}
  );
  plugin = { usage: { summaryTokenFilters: buildFilters } };
  await mount();
  await act(async () => filterBar.onUsersChange([7]));
  await act(async () => filterBar.onOrganizationsChange([4]));
  await act(async () => filterBar.onUserGroupsChange([12]));
  assert.deepEqual(buildFilters.mock.calls.at(-1)?.arguments, [
    {
      selectedOrganizations: [4],
      selectedUserGroups: [12]
    }
  ]);
  assert.deepEqual(tokenQuery.mock.calls.at(-1)?.arguments[0].filters, {
    users: [{ identity: userIdentity }],
    routes: [{ identity }],
    exclude_operations: DEFAULT_MEDIA_OPERATIONS
  });
  assert.deepEqual(
    summaryQuery.mock.calls.at(-1)?.arguments[0].organization_ids,
    [4]
  );
  assert.deepEqual(
    summaryQuery.mock.calls.at(-1)?.arguments[0].exclude_operations,
    DEFAULT_MEDIA_OPERATIONS
  );
  assert.deepEqual(resourceQuery.mock.calls.at(-1)?.arguments[0].filters, {
    creator_ids: [7],
    organization_ids: [4],
    user_group_ids: [12]
  });
  await act(async () => filterBar.onOrganizationsChange([]));
  await act(async () => filterBar.onUserGroupsChange([]));
  assert.deepEqual(tokenQuery.mock.calls.at(-1)?.arguments[0].filters, {
    users: [{ identity: userIdentity }],
    exclude_operations: DEFAULT_MEDIA_OPERATIONS
  });
});

test('summary works without filter extensions', async () => {
  await mount();
  assert.deepEqual(filterBar.organizationOptions, []);
  assert.deepEqual(tokenQuery.mock.calls.at(-1)?.arguments[0].filters, {
    exclude_operations: DEFAULT_MEDIA_OPERATIONS
  });
  await act(async () => filterBar.onUsersChange([7]));
  assert.deepEqual(tokenQuery.mock.calls.at(-1)?.arguments[0].filters, {
    users: [{ identity: userIdentity }],
    exclude_operations: DEFAULT_MEDIA_OPERATIONS
  });
});

for (const value of [undefined, null]) {
  test(`summary retains resource options when plugin fields are ${value}`, async () => {
    resourceMeta.organizations = [{ value: 4, label: 'testa' }];
    resourceMeta.user_groups = [{ value: 12, label: 'engineering' }];
    plugin = {
      usage: {
        summaryFilterOptions: () => ({
          organizations: value,
          user_groups: value
        })
      }
    };
    await mount();
    assert.deepEqual(filterBar.organizationOptions, resourceMeta.organizations);
    assert.deepEqual(filterBar.userGroupOptions, resourceMeta.user_groups);
  });
}

test('summary respects explicitly empty plugin option arrays', async () => {
  resourceMeta.organizations = [{ value: 4, label: 'testa' }];
  resourceMeta.user_groups = [{ value: 12, label: 'engineering' }];
  plugin = {
    usage: {
      summaryFilterOptions: () => ({ organizations: [], user_groups: [] })
    }
  };
  await mount();
  assert.deepEqual(filterBar.organizationOptions, []);
  assert.deepEqual(filterBar.userGroupOptions, []);
});

test('summary queries media breakdown by date and operation when backend supports media', async () => {
  tokenMeta = {
    users: [{ label: 'alice', identity: userIdentity }],
    operations: [{ key: 'image_generation', label: 'Image Generation' }],
    group_bys: [
      { key: 'date', label: 'Date' },
      { key: 'operation', label: 'Operation' }
    ]
  };
  await mount();
  assert.equal(mediaQuery.mock.calls.length, 1);
  assert.deepEqual(mediaQuery.mock.calls[0]?.arguments[0].group_by, [
    'date',
    'operation'
  ]);
  assert.deepEqual(mediaQuery.mock.calls[0]?.arguments[0].filters.operations, [
    'image_generation',
    'video_generation',
    'audio_speech',
    'audio_transcription'
  ]);
});

test('summary enables media section when shared usageMeta prop updates asynchronously', async () => {
  const emptyMeta = {
    users: [],
    api_keys: [],
    routes: [],
    organizations: [],
    user_groups: [],
    metrics: [],
    operations: [],
    group_bys: []
  };
  root = createRoot(document.getElementById('root')!);
  await act(async () =>
    root.render(createElement(SummaryTab, { usageMeta: emptyMeta as any }))
  );
  assert.equal(mediaQuery.mock.calls.length, 0);

  await act(async () =>
    root.render(
      createElement(SummaryTab, {
        usageMeta: {
          ...emptyMeta,
          operations: [
            {
              key: 'image_generation',
              label: 'Image Generation',
              domain: 'media'
            }
          ]
        } as any
      })
    )
  );
  assert.equal(mediaQuery.mock.calls.length, 1);
});

test('late media metadata refreshes both token totals and trend with current filters', async () => {
  const emptyMeta = {
    users: [{ label: 'alice', identity: userIdentity }],
    operations: [],
    group_bys: []
  };
  root = createRoot(document.getElementById('root')!);
  await act(async () =>
    root.render(createElement(SummaryTab, { usageMeta: emptyMeta as any }))
  );
  await act(async () => filterBar.onUsersChange([7]));
  const before = summaryQuery.mock.calls.length;
  const computeBefore = resourceQuery.mock.calls.length;
  const mediaOps = [...DEFAULT_MEDIA_OPERATIONS, 'future_3d'];
  const resolvedMeta = {
    ...emptyMeta,
    operations: mediaOps.map((key) => ({ key, label: key, domain: 'media' }))
  };
  await act(async () =>
    root.render(createElement(SummaryTab, { usageMeta: resolvedMeta as any }))
  );
  assert.equal(summaryQuery.mock.calls.length, before + 1);
  assert.deepEqual(
    summaryQuery.mock.calls.at(-1)?.arguments[0].exclude_operations,
    mediaOps
  );
  assert.deepEqual(
    summaryQuery.mock.calls.at(-1)?.arguments[0].creator_ids,
    [7]
  );
  assert.deepEqual(tokenQuery.mock.calls.at(-1)?.arguments[0].filters, {
    users: [{ identity: userIdentity }],
    exclude_operations: mediaOps
  });
  assert.deepEqual(
    mediaQuery.mock.calls.at(-1)?.arguments[0].filters.operations,
    mediaOps
  );
  assert.equal(resourceQuery.mock.calls.length, computeBefore);
  await act(async () =>
    root.render(
      createElement(SummaryTab, {
        usageMeta: {
          ...resolvedMeta,
          operations: [...resolvedMeta.operations].reverse()
        } as any
      })
    )
  );
  assert.equal(summaryQuery.mock.calls.length, before + 1);
});

test('summary updates both domains on subsequent media capability change', async () => {
  const meta = {
    users: [],
    operations: DEFAULT_MEDIA_OPERATIONS.map((key) => ({
      key,
      label: key,
      domain: 'media'
    })),
    group_bys: [
      { key: 'date', label: 'Date' },
      { key: 'operation', label: 'Operation' }
    ]
  };
  root = createRoot(document.getElementById('root')!);
  await act(async () =>
    root.render(createElement(SummaryTab, { usageMeta: meta as any }))
  );
  const ops = [
    ...meta.operations,
    { key: 'future_3d', label: '3D', domain: 'media' }
  ];
  await act(async () =>
    root.render(
      createElement(SummaryTab, {
        usageMeta: { ...meta, operations: ops } as any
      })
    )
  );
  assert.equal(summaryQuery.mock.calls.length, 2);
  assert.equal(mediaQuery.mock.calls.length, 2);
  assert.equal(
    tokenQuery.mock.calls
      .at(-1)
      ?.arguments[0].filters.exclude_operations.at(-1),
    'future_3d'
  );
  assert.equal(
    mediaQuery.mock.calls.at(-1)?.arguments[0].filters.operations.at(-1),
    'future_3d'
  );
});
