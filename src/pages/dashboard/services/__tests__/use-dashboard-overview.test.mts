import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { after, mock, test } from 'node:test';
import { act, createElement, useRef, useState } from 'react';
import type { DashboardOverview } from '../../config/types';

const dom = new JSDOM('<div id="root"></div>');
Object.defineProperties(globalThis, {
  window: { configurable: true, value: dom.window },
  document: { configurable: true, value: dom.window.document },
  IS_REACT_ACT_ENVIRONMENT: { configurable: true, value: true }
});
after(() => dom.window.close());

const requests: {
  signal: AbortSignal;
  resolve: (value: DashboardOverview) => void;
  reject: (error: Error) => void;
}[] = [];
mock.module('ahooks', {
  namedExports: {
    useMemoizedFn: (fn: (...args: any[]) => any) => {
      const latest = useRef(fn);
      latest.current = fn;
      return useState(
        () =>
          (...args: any[]) =>
            latest.current(...args)
      )[0];
    }
  }
});
mock.module('@umijs/max', {
  namedExports: {
    request: (_url: string, options: { signal: AbortSignal }) =>
      new Promise<DashboardOverview>((resolve, reject) =>
        requests.push({ signal: options.signal, resolve, reject })
      )
  }
});
const { default: useDashboardOverview } =
  await import('../use-dashboard-overview.ts');
const { createRoot } = await import('react-dom/client');

function response(tokens: number): DashboardOverview {
  const counts = {
    input_tokens: tokens,
    input_cached_tokens: 0,
    output_tokens: 0,
    total_tokens: tokens,
    api_requests: 1,
    active_users: 1
  };
  return {
    period: '7d',
    timezone: 'UTC',
    start: '2026-10-21T00:00:00Z',
    end: '2026-10-27T14:32:00Z',
    previous_start: '2026-10-14T00:00:00Z',
    previous_end: '2026-10-20T14:32:00Z',
    generated_at: '2026-10-27T14:32:00Z',
    current: counts,
    previous: counts,
    today: counts,
    lifetime: counts,
    buckets: [],
    routes_by_tokens: [],
    routes_by_requests: [],
    route_count: 0,
    users_by_tokens: [],
    users_by_requests: [],
    active_models: [],
    clusters: [{ id: 3, name: 'Cluster A' }],
    unassigned_cluster_requests: 0
  };
}

test('a late response cannot restore values from a different cluster', async (t) => {
  requests.length = 0;
  let state!: ReturnType<typeof useDashboardOverview>;
  function Harness() {
    state = useDashboardOverview();
    return null;
  }
  const root = createRoot(document.getElementById('root')!);
  t.after(async () => {
    await act(async () => root.unmount());
  });
  await act(async () => root.render(createElement(Harness)));
  await act(async () => requests[0].resolve(response(10)));
  assert.equal(state.data?.current.total_tokens, 10);
  await act(async () => {
    void state.load({ period: '7d', cluster_id: 7 });
  });
  assert.equal(state.data?.current.total_tokens, 10);
  assert.equal(state.loading, true);
  await act(async () => {
    void state.load({ period: '7d', cluster_id: 8 });
  });
  assert.equal(requests[1].signal.aborted, true);
  await act(async () => requests[2].resolve(response(20)));
  await act(async () => requests[1].resolve(response(999)));
  assert.equal(state.filters.cluster_id, 8);
  assert.equal(state.data?.current.total_tokens, 20);
});

test('errors clear values and retry recovers while preserving filter options', async (t) => {
  requests.length = 0;
  let state!: ReturnType<typeof useDashboardOverview>;
  function Harness() {
    state = useDashboardOverview();
    return null;
  }
  const root = createRoot(document.getElementById('root')!);
  t.after(async () => {
    await act(async () => root.unmount());
  });
  await act(async () => root.render(createElement(Harness)));
  await act(async () => requests[0].resolve(response(10)));
  await act(async () => {
    void state.load({ period: '24h' });
  });
  await act(async () => requests[1].reject(new Error('unavailable')));
  assert.equal(state.data, null);
  assert.equal(state.error, true);
  assert.equal(state.options.clusters[0].name, 'Cluster A');
  await act(async () => {
    void state.load(state.filters);
  });
  await act(async () => requests[2].resolve(response(30)));
  assert.equal(state.error, false);
  assert.equal(state.data?.current.total_tokens, 30);
});

test('refresh retains the mounted snapshot while pending and replaces it on success', async (t) => {
  requests.length = 0;
  let state!: ReturnType<typeof useDashboardOverview>;
  function Harness() {
    state = useDashboardOverview();
    return null;
  }
  const root = createRoot(document.getElementById('root')!);
  t.after(async () => {
    await act(async () => root.unmount());
  });
  await act(async () => root.render(createElement(Harness)));
  assert.equal(state.loading, true);
  assert.equal(state.data, null);
  await act(async () => requests[0].resolve(response(10)));
  const snapshot = state.data;
  await act(async () => {
    void state.load(state.filters);
  });
  assert.equal(state.loading, true);
  assert.strictEqual(state.data, snapshot);
  assert.equal(state.error, false);
  await act(async () => requests[1].resolve(response(20)));
  assert.equal(state.loading, false);
  assert.equal(state.data?.current.total_tokens, 20);
});

test('an injected overview request receives only the common filter lifecycle', async (t) => {
  let state!: ReturnType<typeof useDashboardOverview>;
  let received: { filters: unknown; signal: AbortSignal } | undefined;
  const query = async (filters: unknown, signal: AbortSignal) => {
    received = { filters, signal };
    return response(55);
  };
  function Harness() {
    state = useDashboardOverview(query);
    return null;
  }
  const root = createRoot(document.getElementById('root')!);
  t.after(async () => {
    await act(async () => root.unmount());
  });
  await act(async () => root.render(createElement(Harness)));
  assert.deepEqual(received?.filters, { period: '7d' });
  assert.equal(state.data?.current.total_tokens, 55);
  await act(async () => {
    await state.load({ period: '30d', cluster_id: 3 });
  });
  assert.deepEqual(received?.filters, { period: '30d', cluster_id: 3 });
});

test('the legacy dashboard can open on recent usage without overriding an explicit empty week', async (t) => {
  requests.length = 0;
  let state!: ReturnType<typeof useDashboardOverview>;
  function Harness() {
    state = useDashboardOverview();
    return null;
  }
  const root = createRoot(document.getElementById('root')!);
  t.after(async () => {
    await act(async () => root.unmount());
  });
  const then = new Date();
  then.setDate(then.getDate() - 12);
  const date = [
    then.getFullYear(),
    String(then.getMonth() + 1).padStart(2, '0'),
    String(then.getDate()).padStart(2, '0')
  ].join('-');
  const row = {
    date,
    model_id: 1,
    request_count: 2,
    prompt_token_count: 3,
    completion_token_count: 7
  };
  const respond = async (index: number) => {
    await act(async () =>
      requests[index].reject(
        Object.assign(new Error('missing'), { status: 404 })
      )
    );
    await act(async () => {
      requests[index + 1].resolve({ resource_counts: {} } as any);
      requests[index + 2].resolve({ items: [] } as any);
      requests[index + 3].resolve({ items: [row] } as any);
    });
  };
  await act(async () => root.render(createElement(Harness)));
  await respond(0);
  assert.equal(state.filters.period, '30d');
  assert.equal(state.data?.current.total_tokens, 10);
  await act(async () => {
    void state.load({ period: '7d' });
  });
  await respond(4);
  assert.equal(state.filters.period, '7d');
  assert.equal(state.data?.legacy?.hasUsage, false);
});

test('only a missing overview falls back to daily usage, omitting user details when scoped', async (t) => {
  requests.length = 0;
  let state!: ReturnType<typeof useDashboardOverview>;
  function Harness() {
    state = useDashboardOverview();
    return null;
  }
  const root = createRoot(document.getElementById('root')!);
  t.after(async () => {
    await act(async () => root.unmount());
  });
  await act(async () => root.render(createElement(Harness)));
  const notFound = Object.assign(new Error('missing'), {
    response: { status: 404 }
  });
  await act(async () => requests[0].reject(notFound));
  assert.equal(requests.length, 4);
  const now = new Date();
  const date = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0')
  ].join('-');
  const history = (value: number) => [
    { timestamp: Math.floor(now.getTime() / 1000), value }
  ];
  const summary = {
    resource_counts: {
      worker_count: 9,
      model_count: 5,
      model_instance_count: 6,
      cluster_count: 2,
      gpu_count: 24
    },
    model_usage: {
      prompt_token_history: history(11),
      completion_token_history: history(12),
      api_request_history: history(3)
    },
    active_models: [
      { id: 7, name: 'model', token_count: 880, instance_count: 1 }
    ]
  };
  const row = {
    date,
    model_id: 7,
    request_count: 2,
    user_id: 5,
    user_name: 'One',
    prompt_token_count: 13,
    completion_token_count: 14,
    prompt_cached_token_count: 3
  };
  await act(async () => {
    requests[1].resolve(summary as any);
    requests[2].resolve({ items: [{ id: 10, name: 'A' }] } as any);
    requests[3].resolve({
      items: [row, row, { ...row, date: '2000-01-01' }]
    } as any);
  });
  assert.equal(state.data?.current.total_tokens, 54);
  assert.equal(state.data?.current.input_cached_tokens, 6);
  assert.equal(state.data?.current.active_users, 1);
  assert.equal(state.data?.buckets.at(-1)?.api_requests, 4);
  assert.equal(state.data?.resources?.gpus.total, 24);
  assert.equal(state.data?.active_models[0].period_token_count, 54);
  assert.equal(state.data?.active_models[0].token_count, 880);
  assert.equal(state.data?.routes_by_tokens[0].name, 'model');
  assert.equal(state.data?.users_by_tokens[0].name, 'One');
  await act(async () => {
    void state.load({ period: '30d', cluster_id: 10 });
  });
  await act(async () => requests[4].reject(notFound));
  assert.equal(requests.length, 7);
  await act(async () => {
    requests[5].resolve(summary as any);
    requests[6].resolve({ items: [{ id: 10, name: 'A' }] } as any);
  });
  assert.equal(state.data?.buckets.length, 30);
  assert.equal(state.data?.current.total_tokens, 23);
  assert.equal(state.data?.legacy?.hasUsers, false);
  assert.equal(state.data?.legacy?.hasCache, false);
  assert.equal(state.data?.routes_by_tokens.length, 0);
  assert.equal(state.data?.active_models[0].period_token_count, null);
  await act(async () => {
    void state.load({ period: '7d' });
  });
  await act(async () =>
    requests[7].reject(
      Object.assign(new Error('denied'), { response: { status: 403 } })
    )
  );
  assert.equal(requests.length, 8);
  assert.equal(state.error, true);
  assert.equal(state.data, null);
});
