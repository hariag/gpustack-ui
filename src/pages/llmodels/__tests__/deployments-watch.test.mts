import { JSDOM } from 'jsdom';
import _ from 'lodash';
import assert from 'node:assert/strict';
import { after, mock, test, type TestContext } from 'node:test';
import {
  act,
  createElement,
  createRef,
  useEffect,
  useRef,
  useState
} from 'react';
import { createRoot } from 'react-dom/client';

const { default: useUpdateChunkedList } = await import(
  new URL(
    './lib/hooks/use-update-chunk-list.es.js',
    import.meta.resolve('@gpustack/core-ui')
  ).href
);

const dom = new JSDOM('<div id="root"></div>');
Object.defineProperties(globalThis, {
  window: { configurable: true, value: dom.window },
  document: { configurable: true, value: dom.window.document },
  navigator: { configurable: true, value: dom.window.navigator },
  HTMLElement: { configurable: true, value: dom.window.HTMLElement },
  Element: { configurable: true, value: dom.window.Element },
  SVGElement: { configurable: true, value: dom.window.SVGElement },
  Node: { configurable: true, value: dom.window.Node },
  IS_REACT_ACT_ENVIRONMENT: { configurable: true, value: true }
});
after(() => dom.window.close());

const EventType = { CREATE: 1, UPDATE: 2, DELETE: 3 };
const empty = () => null;
const mockModule = (path: string, exportsObj: object) =>
  mock.module(new URL(path, import.meta.url).href, exportsObj);

type Subscription = {
  url: string;
  handler: (events: any) => void;
  contentType?: string;
  beforeReconnect?: () => void;
  response?: string;
  cancel: ReturnType<typeof mock.fn>;
};

const subscriptions: Subscription[] = [];
let latestTableListProps: any = null;
let latestTableProviderValue: any = null;
let childrenSnapshot: any[] = [];
const queryModelsList = mock.fn<(...args: any[]) => Promise<any>>();
const queryModelsInstances = mock.fn<(...args: any[]) => Promise<any>>();
const queryRouteTargets = mock.fn<(...args: any[]) => Promise<any>>(
  async () => ({ items: [] })
);

function useLatestCallback(fn: (...args: any[]) => any) {
  const latest = useRef(fn);
  latest.current = fn;
  const [callback] = useState(
    () =>
      (...args: any[]) =>
        latest.current(...args)
  );
  return callback;
}

mock.module('@/config', {
  namedExports: {
    WatchEventType: EventType,
    StatusMaps: {
      success: 'success',
      inactive: 'inactive',
      transitioning: 'transitioning',
      error: 'error',
      warning: 'warning'
    }
  }
});
mock.module('@/config/settings', {
  namedExports: { PaginationKey: { Deployments: 'deployments' } }
});
mock.module('@/hooks/use-pagination-status', {
  namedExports: {
    usePaginationStatus: () => ({
      pagination: { perPage: 2 },
      setPagination() {}
    })
  }
});
mock.module('@/pages/model-routes/apis', {
  namedExports: {
    MODEL_ROUTE_TARGETS: '/model-route-targets',
    queryRouteTargets
  }
});
mock.module('ahooks', {
  namedExports: {
    useMemoizedFn: useLatestCallback,
    useDebounceFn: (fn: (...args: any[]) => any, options: any) => {
      const callback = useLatestCallback(fn);
      const [run] = useState(() => _.debounce(callback, options.wait, options));
      useEffect(() => () => run.cancel(), [run]);
      return { run, cancel: run.cancel };
    }
  }
});
mock.module('@gpustack/core-ui', {
  namedExports: {
    TableProvider: ({ children, value }: any) => {
      latestTableProviderValue = value;
      childrenSnapshot = value.allChildren;
      return createElement('div', null, children);
    },
    useChunkRequest: () => {
      const current = useRef<any>(null);
      return {
        createAxiosToken: () => ({ token: {}, cancel: mock.fn() }),
        setChunkRequest: (config: any) => {
          const subscription = { ...config, cancel: mock.fn() };
          current.current = subscription;
          subscriptions.push(subscription);
          return current;
        }
      };
    },
    useTableMultiSort: () => ({
      sortOrder: [],
      handleMultiSortChange: (order: any) => {
        const list = Array.isArray(order) ? order : [order];
        return list
          .filter((item) => item?.order)
          .map(
            (item) => `${item.order === 'descend' ? '-' : ''}${item.columnKey}`
          );
      }
    }),
    useUpdateChunkedList
  }
});
mock.module('@umijs/max', {
  namedExports: {
    useAccess: () => ({ canSeeOrgAdmin: true })
  }
});
mockModule('../../../plugins/deployments.ts', {
  namedExports: { opensWithoutReplicas: () => false }
});
mockModule('../apis/index.ts', {
  namedExports: {
    MODELS_API: '/models',
    MODEL_INSTANCE_API: '/model-instances',
    queryModelsInstances,
    queryModelsList
  }
});
mockModule('../components/table-list.tsx', {
  defaultExport: (props: any) => {
    latestTableListProps = props;
    return null;
  }
});
mockModule('../config/deploments-context.ts', {
  namedExports: {
    useDeploymentsContext: () => ({
      deploymentResourcesStatus: 'ready',
      refreshDeploymentResources: empty
    })
  }
});

const { default: Deployments } = await import('../deployments.tsx');

const makeModel = (id: number, overrides: Record<string, any> = {}) => ({
  id,
  name: `model-${id}`,
  replicas: 1,
  ready_replicas: 1,
  created_at: `2026-12-30T00:00:${String(id).padStart(2, '0')}Z`,
  ...overrides
});

const makePage = (
  items: any[],
  total = items.length,
  page = 1,
  perPage = 2
) => ({
  items,
  pagination: {
    total,
    totalPage: Math.max(1, Math.ceil(total / perPage)),
    page,
    perPage
  }
});

const findModelWatch = () =>
  subscriptions.filter((sub) => sub.url.startsWith('/models')).at(-1)!;

test('Deployments shows newly created rows on CREATE, preserves pagination & pd_revision_status on replay, and cancels pending refetch when hidden', async (t: TestContext) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: Date.now() });
  subscriptions.length = 0;
  latestTableListProps = null;
  queryModelsList.mock.resetCalls();
  queryModelsInstances.mock.resetCalls();

  const pdSummary = { revision: 2, ready: 1, total: 1 };
  const m1 = makeModel(1, {
    disaggregation: { mode: 'prefill_decode' },
    pd_revision_status: pdSummary,
    pd_membership_update: 'restart'
  });
  const m2 = makeModel(2);
  const m3 = makeModel(3);
  const offPage = makeModel(0);
  let currentPage = makePage([m2, m1], 3, 1, 2);

  queryModelsList.mock.mockImplementation(async () => currentPage);
  queryModelsInstances.mock.mockImplementation(async () => ({ items: [] }));

  const pageRef = createRef<any>();
  const root = createRoot(document.getElementById('root')!);
  t.after(async () => {
    await act(async () => root.unmount());
  });
  const advance = async (ms: number) => {
    await act(async () => t.mock.timers.tick(ms));
  };
  const emit = async (subscription: Subscription, events: any[]) => {
    await act(async () => {
      subscription.response =
        (subscription.response || '') +
        events.map((event) => JSON.stringify(event) + '\n\n').join('');
      subscription.handler(subscription.response);
    });
  };

  await act(async () =>
    root.render(createElement(Deployments, { ref: pageRef }))
  );
  await advance(1000);

  const watch = findModelWatch();
  assert.ok(watch);
  assert.equal(watch.contentType, 'text');
  assert.deepEqual(
    latestTableListProps.dataSource.map((r: any) => r.id),
    [2, 1]
  );
  assert.equal(latestTableListProps.total, 3);

  // Replay of existing + off-page rows must not duplicate or leak off-page rows,
  // and must preserve calculated pd_revision_status when watch omits it.
  await emit(watch, [
    { type: EventType.CREATE, data: m2 },
    {
      type: EventType.CREATE,
      data: makeModel(1, {
        disaggregation: { mode: 'prefill_decode' },
        ready_replicas: 2
      })
    },
    { type: EventType.CREATE, data: offPage }
  ]);
  assert.deepEqual(
    latestTableListProps.dataSource.map((r: any) => r.id),
    [2, 1]
  );
  assert.equal(latestTableListProps.dataSource[1].ready_replicas, 2);
  assert.deepEqual(
    latestTableListProps.dataSource[1].pd_revision_status,
    pdSummary
  );
  assert.equal(
    latestTableListProps.dataSource[1].pd_membership_update,
    'restart'
  );
  await advance(1000);
  assert.deepEqual(
    latestTableListProps.dataSource.map((r: any) => r.id),
    [2, 1]
  );
  assert.equal(latestTableListProps.total, 3);

  // Newly created deployment via API appears with updated total.
  currentPage = makePage([m3, m2], 4, 1, 2);
  const callsBeforeCreate = queryModelsList.mock.callCount();
  await emit(watch, [{ type: EventType.CREATE, data: m3 }]);
  await advance(1000);
  assert.equal(queryModelsList.mock.callCount(), callsBeforeCreate + 1);
  assert.deepEqual(
    latestTableListProps.dataSource.map((r: any) => r.id),
    [3, 2]
  );
  assert.equal(latestTableListProps.total, 4);

  // Hiding the page cancels pending CREATE refetch; resuming fetches before reconnecting watch.
  const callsBeforeHide = queryModelsList.mock.callCount();
  await emit(watch, [{ type: EventType.CREATE, data: makeModel(4) }]);
  await act(async () => pageRef.current.cancelRequestsOnPageInactive());
  await advance(1500);
  assert.equal(queryModelsList.mock.callCount(), callsBeforeHide);

  currentPage = makePage([makeModel(4), m3], 5, 1, 2);
  await act(async () => {
    await pageRef.current.resumeRequestsOnPageActive();
  });
  assert.equal(queryModelsList.mock.callCount(), callsBeforeHide + 1);
  assert.deepEqual(
    latestTableListProps.dataSource.map((r: any) => r.id),
    [4, 3]
  );
  assert.equal(latestTableListProps.total, 5);
});

test('Deployments restores watch streams on Retry after a transient filter or resume fetch failure', async (t: TestContext) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: Date.now() });
  subscriptions.length = 0;
  latestTableListProps = null;
  queryModelsList.mock.resetCalls();
  queryModelsInstances.mock.resetCalls();
  queryRouteTargets.mock.resetCalls();

  const m1 = makeModel(1);
  const m2 = makeModel(2);
  const m3 = makeModel(3);
  let shouldFail = false;
  let currentPage = makePage([m1], 1, 1, 2);

  queryModelsList.mock.mockImplementation(async () => {
    if (shouldFail) throw new Error('Network Error');
    return currentPage;
  });
  queryModelsInstances.mock.mockImplementation(async () => ({ items: [] }));

  const pageRef = createRef<any>();
  const root = createRoot(document.getElementById('root')!);
  t.after(async () => {
    await act(async () => root.unmount());
  });
  const advance = async (ms: number) => {
    await act(async () => t.mock.timers.tick(ms));
  };
  const emit = async (subscription: Subscription, events: any[]) => {
    await act(async () => {
      subscription.response =
        (subscription.response || '') +
        events.map((event) => JSON.stringify(event) + '\n\n').join('');
      subscription.handler(subscription.response);
    });
  };

  await act(async () =>
    root.render(createElement(Deployments, { ref: pageRef }))
  );
  await advance(1000);
  assert.equal(
    subscriptions.filter((sub) => sub.url.startsWith('/models')).length,
    1
  );

  // 1. Transient failure on filter change keeps models watch closed until Retry succeeds.
  shouldFail = true;
  await act(async () => {
    await latestTableListProps.handleCategoryChange(['llm']);
  });
  assert.equal(latestTableListProps.loadError, 'failed');
  assert.equal(
    subscriptions.filter((sub) => sub.url.startsWith('/models')).length,
    1
  );

  shouldFail = false;
  await act(async () => {
    await latestTableListProps.handleSearch();
  });
  assert.equal(latestTableListProps.loadError, undefined);
  assert.equal(
    subscriptions.filter((sub) => sub.url.startsWith('/models')).length,
    2
  );

  // Recreated models watch handles live CREATE events.
  currentPage = makePage([m2, m1], 2, 1, 2);
  await emit(findModelWatch(), [{ type: EventType.CREATE, data: m2 }]);
  await advance(1000);
  assert.deepEqual(
    latestTableListProps.dataSource.map((r: any) => r.id),
    [2, 1]
  );

  // 2. Transient failure on resume skips streams until Retry recovers active streams.
  await act(async () => {
    latestTableListProps.onExpandedRowsChange(true);
    await Promise.resolve();
    await Promise.resolve();
  });
  await act(async () => pageRef.current.cancelRequestsOnPageInactive());
  shouldFail = true;
  const instancesBeforeResume = queryModelsInstances.mock.callCount();
  const instanceWatchesBeforeResume = subscriptions.filter(
    (sub) => sub.url === '/model-instances'
  ).length;
  const modelWatchesBeforeResume = subscriptions.filter((sub) =>
    sub.url.startsWith('/models')
  ).length;
  const targetsBeforeResume = queryRouteTargets.mock.callCount();
  await act(async () => {
    await pageRef.current.resumeRequestsOnPageActive();
  });
  assert.equal(latestTableListProps.loadError, 'failed');
  assert.equal(queryModelsInstances.mock.callCount(), instancesBeforeResume);
  assert.equal(
    subscriptions.filter((sub) => sub.url === '/model-instances').length,
    instanceWatchesBeforeResume
  );
  assert.equal(
    subscriptions.filter((sub) => sub.url.startsWith('/models')).length,
    modelWatchesBeforeResume
  );
  assert.equal(queryRouteTargets.mock.callCount(), targetsBeforeResume);

  shouldFail = false;
  await act(async () => {
    await latestTableListProps.handleSearch();
  });
  assert.equal(
    queryModelsInstances.mock.callCount(),
    instancesBeforeResume + 1
  );
  assert.equal(
    subscriptions.filter((sub) => sub.url === '/model-instances').length,
    instanceWatchesBeforeResume + 1
  );
  assert.equal(
    subscriptions.filter((sub) => sub.url.startsWith('/models')).length,
    modelWatchesBeforeResume + 1
  );
  assert.ok(queryRouteTargets.mock.callCount() > targetsBeforeResume);

  currentPage = makePage([m3, m2], 3, 1, 2);
  await emit(findModelWatch(), [{ type: EventType.CREATE, data: m3 }]);
  await advance(1000);
  assert.deepEqual(
    latestTableListProps.dataSource.map((r: any) => r.id),
    [3, 2]
  );
  assert.equal(latestTableListProps.total, 3);
});

test('a successful background PD refresh restores the models watch when it supersedes a pending filter read', async (t: TestContext) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: Date.now() });
  subscriptions.length = 0;
  latestTableListProps = null;
  queryModelsList.mock.resetCalls();
  queryModelsInstances.mock.resetCalls();
  const initial = makeModel(1, { disaggregation: { mode: 'prefill_decode' } });
  const filtered = makeModel(2);
  queryModelsList.mock.mockImplementation(async () => makePage([initial]));
  queryModelsInstances.mock.mockImplementation(async () => ({ items: [] }));
  const root = createRoot(document.getElementById('root')!);
  t.after(async () => {
    await act(async () => root.unmount());
  });
  await act(async () => root.render(createElement(Deployments)));
  await act(async () => t.mock.timers.tick(1000));
  const watch = findModelWatch();
  await act(async () => {
    watch.handler(
      JSON.stringify({
        type: EventType.UPDATE,
        data: initial,
        changed_fields: { pd_revision_state: ['old', 'new'] }
      }) + '\n\n'
    );
  });
  let resolve!: (value: any) => void;
  const slow = new Promise<any>((done) => {
    resolve = done;
  });
  let next = true;
  queryModelsList.mock.mockImplementation(async () => {
    if (next) {
      next = false;
      return slow;
    }
    return makePage([filtered]);
  });
  let pending!: Promise<void>;
  await act(async () => {
    pending = latestTableListProps.handleCategoryChange(['llm']);
  });
  await act(async () => t.mock.timers.tick(350));
  await act(async () => {
    resolve(makePage([filtered]));
    await pending;
  });
  assert.equal(watch.cancel.mock.callCount() > 0, true);
  assert.notEqual(findModelWatch(), watch);
  assert.match(findModelWatch().url, /categories=llm/);
  assert.deepEqual(
    latestTableListProps.dataSource.map((row: any) => row.id),
    [2]
  );
});

test('Deployments refreshes Ready membership after status-only watch transitions', async (t: TestContext) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: Date.now() });
  subscriptions.length = 0;
  latestTableListProps = null;
  queryModelsList.mock.resetCalls();
  queryModelsInstances.mock.resetCalls();
  const m1 = makeModel(1, { state: 'running' });
  const m2 = makeModel(2, { state: 'running' });
  const m3 = makeModel(3, { state: 'pending', ready_replicas: 0 });
  let filteredPage = makePage([m2, m1], 2, 1, 2);
  queryModelsList.mock.mockImplementation(async (query: any) =>
    query.state === 'ready' ? filteredPage : makePage([m3, m2], 3, 1, 2)
  );
  queryModelsInstances.mock.mockImplementation(async () => ({ items: [] }));
  const pageRef = createRef<any>();
  const root = createRoot(document.getElementById('root')!);
  t.after(async () => {
    await act(async () => root.unmount());
  });
  await act(async () =>
    root.render(createElement(Deployments, { ref: pageRef }))
  );
  await act(async () => t.mock.timers.tick(1000));
  await act(async () => {
    await latestTableListProps.onStatusChange('ready');
  });
  assert.deepEqual(
    latestTableListProps.dataSource.map((r: any) => r.id),
    [2, 1]
  );
  const watch = findModelWatch();
  const calls = queryModelsList.mock.callCount();
  const ready3 = { ...m3, state: 'running', ready_replicas: 1 };
  const errored2 = { ...m2, state: 'error', ready_replicas: 0 };
  filteredPage = makePage([ready3, m1], 2, 1, 2);
  const events = [
    {
      type: EventType.UPDATE,
      data: errored2,
      changed_fields: { state: ['running', 'error'], ready_replicas: [1, 0] }
    },
    {
      type: EventType.UPDATE,
      data: ready3,
      changed_fields: { state: ['pending', 'running'], ready_replicas: [0, 1] }
    }
  ];
  await act(async () => {
    if (watch.contentType === 'text') {
      watch.response =
        (watch.response || '') +
        events.map((e) => JSON.stringify(e) + '\n\n').join('');
      watch.handler(watch.response);
    } else {
      watch.handler(
        events.map((e) => ({ ...e, collection: [e.data], ids: [] }))
      );
    }
  });
  assert.equal(
    latestTableListProps.dataSource.find((row: any) => row.id === 2)?.state,
    'error'
  );
  await act(async () => t.mock.timers.tick(1000));
  assert.equal(queryModelsList.mock.callCount(), calls + 1);
  assert.equal(queryModelsList.mock.calls.at(-1)?.arguments[0].state, 'ready');
  assert.deepEqual(
    latestTableListProps.dataSource.map((r: any) => r.id),
    [3, 1]
  );
  assert.equal(latestTableListProps.total, 2);
});

for (const initialFirst of [true, false]) {
  test(`first filtered list supersedes initial REST and starts a model watch; expanded rows start the instance watch (initial completes ${initialFirst ? 'first' : 'last'})`, async (t: TestContext) => {
    t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: Date.now() });
    subscriptions.length = 0;
    latestTableListProps = null;
    latestTableProviderValue = null;
    queryModelsList.mock.resetCalls();
    queryModelsInstances.mock.resetCalls();

    let resolveInitial!: (value: any) => void;
    let resolveFiltered!: (value: any) => void;
    const first = new Promise<any>((resolve) => {
      resolveInitial = resolve;
    });
    const filtered = new Promise<any>((resolve) => {
      resolveFiltered = resolve;
    });
    queryModelsList.mock.mockImplementation(async (params) =>
      params.search ? filtered : first
    );
    queryModelsInstances.mock.mockImplementation(async () => ({ items: [] }));

    const root = createRoot(document.getElementById('root')!);
    t.after(async () => {
      await act(async () => root.unmount());
    });
    const advance = async (ms: number) => {
      await act(async () => t.mock.timers.tick(ms));
    };

    await act(async () => root.render(createElement(Deployments)));
    assert.equal(latestTableListProps.loading, true);
    await act(async () =>
      latestTableListProps.handleNameChange({ target: { value: 'filtered' } })
    );
    await advance(350);
    assert.equal(queryModelsList.mock.callCount(), 2);

    if (initialFirst) {
      await act(async () => resolveInitial(makePage([makeModel(1)])));
      await act(async () => resolveFiltered(makePage([makeModel(2)])));
    } else {
      await act(async () => resolveFiltered(makePage([makeModel(2)])));
      await act(async () => resolveInitial(makePage([makeModel(1)])));
    }
    await advance(1000);
    assert.deepEqual(
      latestTableListProps.dataSource.map((row: any) => row.id),
      [2]
    );
    assert.equal(
      subscriptions.filter((sub) => sub.url === '/model-instances').length,
      0
    );
    await act(async () => {
      latestTableListProps.onExpandedRowsChange(true);
    });
    const active = subscriptions.filter((sub) => !sub.cancel.mock.callCount());
    const modelWatches = active.filter((sub) => sub.url.startsWith('/models?'));
    const instanceWatches = active.filter(
      (sub) => sub.url === '/model-instances'
    );
    assert.equal(modelWatches.length, 1);
    assert.match(modelWatches[0].url, /search=filtered/);
    assert.equal(instanceWatches.length, 1);

    await act(async () =>
      instanceWatches[0].handler([
        { type: EventType.CREATE, collection: [{ id: 99, model_id: 2 }] }
      ])
    );
    await advance(200);
    assert.ok(
      latestTableProviderValue.allChildren.some((row: any) => row.id === 99)
    );
  });
}

test('late instance snapshots cannot replace a newer generation or restart a hidden watch', async (t) => {
  subscriptions.length = 0;
  const pageRef = createRef<any>();
  const root = createRoot(document.getElementById('root')!);
  t.after(async () => {
    await act(async () => root.unmount());
  });
  queryModelsList.mock.mockImplementation(async () => makePage([makeModel(1)]));
  const stale = Promise.withResolvers<any>();
  const hidden = Promise.withResolvers<any>();
  const fresh = [{ id: 2, model_id: 1 }];
  queryModelsInstances.mock.resetCalls();
  queryModelsInstances.mock.mockImplementationOnce(() => stale.promise, 0);
  queryModelsInstances.mock.mockImplementationOnce(
    async () => ({ items: fresh }),
    1
  );
  queryModelsInstances.mock.mockImplementationOnce(() => hidden.promise, 2);
  await act(async () =>
    root.render(createElement(Deployments, { ref: pageRef }))
  );
  const toggle = latestTableListProps.onExpandedRowsChange;
  await act(async () => {
    toggle(true);
    toggle(false);
    toggle(true);
  });
  const watches = () =>
    subscriptions.filter(({ url }) => url === '/model-instances');
  assert.deepEqual(childrenSnapshot, fresh);
  assert.equal(watches().length, 1);
  await act(async () => {
    stale.resolve({ items: [] });
  });
  assert.deepEqual(childrenSnapshot, fresh);
  assert.equal(watches().length, 1);
  await act(async () => {
    toggle(false);
    toggle(true);
    pageRef.current.cancelRequestsOnPageInactive();
    hidden.resolve({ items: [] });
  });
  assert.deepEqual(childrenSnapshot, fresh);
  assert.equal(watches().length, 1);
});

test('watch filters follow partial host and plugin edits and individual clears', async (t) => {
  subscriptions.length = 0;
  const root = createRoot(document.getElementById('root')!);
  t.after(async () => {
    await act(async () => root.unmount());
  });
  queryModelsList.mock.mockImplementation(async () => makePage([]));
  await act(async () => root.render(createElement(Deployments)));
  await act(async () => {
    latestTableListProps.onFilterChange({ scaling_mode: 'autoscaling' });
    latestTableListProps.onFilterChange({ run_mode: 'pool' });
    await latestTableListProps.handleClusterChange(7);
    await latestTableListProps.onStatusChange('running');
  });
  const filters = () =>
    Object.fromEntries(
      new URL(findModelWatch().url, 'https://example.org').searchParams
    );
  const host = { cluster_id: '7', state: 'running' };
  assert.deepEqual(filters(), {
    ...host,
    scaling_mode: 'autoscaling',
    run_mode: 'pool'
  });
  await act(async () => {
    latestTableListProps.onFilterChange({ scaling_mode: undefined });
  });
  assert.deepEqual(filters(), { ...host, run_mode: 'pool' });
  await act(async () => {
    await latestTableListProps.onStatusChange(undefined);
  });
  assert.deepEqual(filters(), { cluster_id: '7', run_mode: 'pool' });
  const params = queryModelsList.mock.calls.at(-1)!.arguments[0];
  assert.equal(params.run_mode, 'pool');
  assert.equal(params.scaling_mode, undefined);
});
