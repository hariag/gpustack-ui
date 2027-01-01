import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
const { clearTenantScope, setCurrentTenantScope, TENANT_SCOPE_STORAGE_KEY } =
  await import('../../../../../tenant/scope-store.ts');
const { getTenantRequestHeaders } =
  await import('../../../../../tenant/headers.ts');
const { useDraftTenant, captureDraftTenant } =
  await import('../use-draft-tenant.ts');
const { resolvePlan, submitPlan } =
  await import('../../nim-recipes/deployment.ts');

const scope = (id: number) =>
  JSON.stringify({ kind: 'organization', id, name: 'test', role: 'owner' });

test('draft identity uses request scope, survives same-tenant updates and stays invalid after a round trip', async () => {
  const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost/' });
  Object.assign(globalThis, {
    window: dom.window,
    document: dom.window.document,
    IS_REACT_ACT_ENVIRONMENT: true
  });
  const storage = dom.window.localStorage;
  storage.setItem('currentOrganizationId', '199');
  storage.setItem(TENANT_SCOPE_STORAGE_KEY, scope(7));
  let draft!: ReturnType<typeof useDraftTenant>;
  const root = createRoot(dom.window.document.querySelector('#root')!);
  function Probe({ open }: { open: boolean }) {
    draft = useDraftTenant(open);
    return null;
  }
  const render = (open: boolean) =>
    act(async () => root.render(createElement(Probe, { open })));
  try {
    await render(true);
    assert.equal(draft.orgId, 7);
    assert.equal(draft.current(), true);
    assert.equal(getTenantRequestHeaders()['X-Organization-Id'], '7');
    storage.setItem(
      TENANT_SCOPE_STORAGE_KEY,
      scope(7).replace('test', 'renamed')
    );
    assert.equal(draft.current(), true);
    // Emulate a queued storage event for a switch that already reverted.
    await act(async () => {
      dom.window.dispatchEvent(
        new dom.window.StorageEvent('storage', {
          key: TENANT_SCOPE_STORAGE_KEY,
          newValue: scope(9)
        })
      );
    });
    assert.equal(draft.stale, true);
    await act(async () => {
      assert.equal(draft.current(), false);
    });
    await render(false);
    await render(true);
    assert.equal(draft.current(), true);
    storage.setItem(
      TENANT_SCOPE_STORAGE_KEY,
      JSON.stringify({ kind: 'personal', id: 7, name: 'user' })
    );
    await act(async () => {
      assert.equal(draft.current(), false);
    });
    assert.equal(draft.stale, true);
    await render(false);
    await render(true);
    storage.clear();
    await act(async () => {
      assert.equal(draft.current(), false);
    });
    clearTenantScope();
    await render(false);
    await render(true);
    assert.equal(draft.orgId, null);
    assert.equal(draft.current(), true);
    storage.setItem(TENANT_SCOPE_STORAGE_KEY, scope(7));
    await act(async () => {
      assert.equal(draft.current(), false);
    });
  } finally {
    await act(async () => root.unmount());
    clearTenantScope();
    dom.window.close();
  }
});

test('NIM cannot evaluate, save temporary YAML or create after the issuing tenant changes', async () => {
  const org = (id: number) =>
    setCurrentTenantScope(
      { kind: 'organization', id, name: 'tenant', role: 'owner' },
      { emit: false }
    );
  const selected = {
    name: 'deploy',
    image: 'nvcr.io/nim/nvidia/vllm-model-free-nim:2.1.8',
    source: 'model_scope' as const,
    model: 'Qwen/Qwen3-0.6B',
    cluster_id: 1,
    replicas: 1,
    category: 'llm',
    route: true,
    recipeMode: 'library' as const,
    recipeId: 'pin'
  };
  const recipe = {
    id: 'pin',
    owner_principal_id: 4,
    version: '1',
    engine: 'vllm' as const,
    digest: 'a'.repeat(64),
    name: 'name',
    disabled: false,
    temporary: false,
    created_at: '2026'
  };
  let creates = 0,
    snapshots = 0,
    evaluations = 0;
  const api = {
    load: async () => recipe,
    evaluate: async () => {
      evaluations++;
      return { compatible: true };
    },
    temporary: async () => {
      snapshots++;
      return { ...recipe, temporary: true };
    }
  };
  const create = async () => {
    creates++;
    return { id: 11 };
  };
  try {
    org(4);
    const first = captureDraftTenant();
    const switched = async () => {
      org(9);
      return recipe;
    };
    await assert.rejects(
      () => resolvePlan(selected, 4, { ...api, load: switched }, first.valid),
      /stale/
    );
    await assert.rejects(
      () =>
        resolvePlan(
          { ...selected, recipeMode: 'temporary', content: 'test: ok' },
          4,
          api,
          first.valid
        ),
      /stale/
    );
    assert.equal(snapshots, 0);
    assert.equal(evaluations, 0);
    org(4);
    const second = captureDraftTenant();
    const plan = await resolvePlan(selected, 4, api, second.valid);
    await assert.rejects(
      () => submitPlan(plan, 4, switched, create, second.valid),
      /stale/
    );
    assert.equal(creates, 0);
    org(4);
    assert.equal(second.valid(), false);
    const third = captureDraftTenant();
    await submitPlan(plan, 4, api.load, create, third.valid);
    assert.equal(creates, 1);
  } finally {
    clearTenantScope();
  }
});
