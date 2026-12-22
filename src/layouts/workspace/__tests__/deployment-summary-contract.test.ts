import assert from 'node:assert/strict';
import { test } from 'node:test';
import { workspaceChoices } from '../contract';
import {
  projectDeploymentSummary,
  readDeploymentSummary,
  resolveDeploymentSummaryAccess
} from '../deployment-summary-contract';

const model = {
  id: 99,
  name: 'observed only',
  owner_principal_id: 32,
  backend: 'Dynamo',
  desired_replicas: null,
  ready_replicas: 0
};
const owner = { value: 'org:32', id: 32, label: 'A', role: 'owner' as const };
const member = { value: 'org:32', id: 32, label: 'A', role: 'member' as const };

test('only effective Owner or independently verified admin in an explicit Org is admitted', () => {
  assert.deepEqual(resolveDeploymentSummaryAccess(owner, false), {
    organizationId: 32
  });
  assert.equal(resolveDeploymentSummaryAccess(member, false), undefined);
  assert.deepEqual(resolveDeploymentSummaryAccess(member, true), {
    organizationId: 32
  });
  assert.equal(
    resolveDeploymentSummaryAccess(
      { value: 'personal', id: 32, label: 'Personal', role: 'owner' },
      true
    ),
    undefined
  );
  assert.equal(
    resolveDeploymentSummaryAccess(
      { value: 'platform', label: 'Platform' },
      true
    ),
    undefined
  );
  assert.equal(
    resolveDeploymentSummaryAccess({ ...owner, value: 'org:99' }, true),
    undefined
  );
  assert.equal(resolveDeploymentSummaryAccess(undefined, true), undefined);
  // /me/organizations returns the effective role, including group inheritance.
  const choices = workspaceChoices(
    [
      { role: 'owner', organization: { id: 42, is_personal: true } },
      {
        role: 'owner',
        organization: { id: 32, name: 'Group-granted A', is_personal: false }
      }
    ],
    { id: 42, is_admin: false },
    'Personal',
    'Platform'
  );
  assert.deepEqual(resolveDeploymentSummaryAccess(choices[1], false), {
    organizationId: 32
  });
});

test('only the allowlisted fields and same-Org ownership can enter state', () => {
  assert.deepEqual(projectDeploymentSummary({ items: [model] }, 32), [
    {
      id: 99,
      name: 'observed only',
      backend: 'Dynamo',
      desired: null,
      ready: 0
    }
  ]);
  assert.throws(() =>
    projectDeploymentSummary(
      { items: [{ ...model, owner_principal_id: 99 }] },
      32
    )
  );
  assert.throws(() =>
    projectDeploymentSummary({ items: [{ ...model, env: {} }] }, 32)
  );
  assert.throws(() =>
    projectDeploymentSummary(
      { items: [{ ...model, backend: 'custom Raw' }] },
      32
    )
  );
  assert.throws(() =>
    projectDeploymentSummary(
      { items: [{ ...model, ready_replicas: undefined }] },
      32
    )
  );
  assert.throws(() =>
    projectDeploymentSummary({ items: [{ ...model, ready_replicas: -1 }] }, 32)
  );
});

test('one narrow GET only; denial and stale return never issue broad fallback', async () => {
  const seen: [RequestInfo | URL, RequestInit | undefined][] = [];
  let complete!: (response: Response) => void;
  const send: typeof fetch = (path, options) => {
    seen.push([path, options]);
    return new Promise((resolve) => {
      complete = resolve;
    });
  };
  const controller = new AbortController();
  const promise = readDeploymentSummary(
    send,
    { organizationId: 32 },
    controller.signal
  );
  const [path, options] = seen[0];
  assert.equal(path, '/v2/models/workspace-summary?page=1&perPage=50');
  assert.equal(options?.method, 'GET');
  assert.equal(options?.redirect, 'error');
  assert.equal(options?.credentials, 'same-origin');
  assert.equal(options?.cache, 'no-store');
  assert.equal(options?.signal, controller.signal);
  assert.equal(new Headers(options?.headers).get('X-Organization-Id'), '32');
  controller.abort();
  complete(Response.json({ items: [model] }));
  await assert.rejects(promise, { name: 'AbortError' });
  await assert.rejects(
    readDeploymentSummary(send, { organizationId: 32 }, controller.signal),
    { name: 'AbortError' }
  );
  const denied: typeof fetch = async (p, init) => {
    seen.push([p, init]);
    return new Response(null, { status: 403 });
  };
  await assert.rejects(
    readDeploymentSummary(
      denied,
      { organizationId: 32 },
      new AbortController().signal
    )
  );
  assert.deepEqual(
    seen.map(([p]) => p),
    [path, path]
  );
});
