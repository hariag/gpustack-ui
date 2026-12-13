import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { resolvePlaygroundLabAuthority } from '../playground-lab-access';
import { createWorkspacePlaygroundLab } from '../playground-lab-contract';
import { selectWorkspacePlaygroundEntry } from '../playground-lab-entry';

const workbench = { workbench: 'true' };
const dedicated = {
  ...workbench,
  dedicatedIngress: 'true',
  protocol: 'https:'
};
const member = {
  value: 'org:42',
  id: 42,
  label: 'Consumer',
  role: 'member'
} as const;
const authority = resolvePlaygroundLabAuthority(true, member, 2, 0)!;
const wire =
  [
    ['delta', 42, 'provider/model', 0, 'First'],
    ['finish', 42, 'provider/model', 1, 3, 2]
  ]
    .map((line) => JSON.stringify(line))
    .join('\n') + '\n';
const models = () =>
  Response.json({
    organization_id: 42,
    items: [{ id: 'provider/model', label: 'Test model' }]
  });

test('both transports are off unless explicitly selected by the OSS workbench build', () => {
  for (const flags of [
    {},
    workbench,
    { ...workbench, labStreaming: 'true' },
    { ...dedicated, dedicatedIngress: '1' },
    { ...dedicated, dedicatedIngress: 'TRUE' },
    { ...dedicated, workbench: 'false', lab: 'true' },
    { ...dedicated, enterprise: 'true', lab: 'true', labStreaming: 'true' }
  ])
    assert.equal(selectWorkspacePlaygroundEntry(flags), undefined);
});

test('dedicated takes precedence over legacy flags, and insecure or unknown origins cannot downgrade', () => {
  const both = { ...dedicated, lab: 'true', labStreaming: 'true' };
  assert.equal(selectWorkspacePlaygroundEntry(dedicated), 'dedicated-stream');
  assert.equal(selectWorkspacePlaygroundEntry(both), 'dedicated-stream');
  for (const protocol of ['http:', 'file:', undefined]) {
    assert.equal(
      selectWorkspacePlaygroundEntry({ ...both, protocol }),
      undefined
    );
  }
  assert.equal(
    selectWorkspacePlaygroundEntry({
      ...workbench,
      lab: 'true',
      protocol: 'http:'
    }),
    'lab-json'
  );
  assert.equal(
    selectWorkspacePlaygroundEntry({
      ...workbench,
      lab: 'true',
      labStreaming: 'true'
    }),
    'lab-stream'
  );
});

test('dedicated browser entry is organization-only, not Personal, Platform, or an unqualified session', async () => {
  const entry = selectWorkspacePlaygroundEntry(dedicated);
  assert.equal(entry, 'dedicated-stream');
  const lab = createWorkspacePlaygroundLab({
    entry,
    transport: async () => assert.fail('no request before qualifying')
  });
  for (const scope of [
    undefined,
    { value: 'personal', id: 2, label: 'Personal' },
    { value: 'platform', label: 'Platform' },
    { ...member, role: undefined }
  ]) {
    lab.enter(resolvePlaygroundLabAuthority(true, scope, 2, 0) ?? null);
    await assert.rejects(lab.models(), { reason: 'unavailable' });
  }
  assert.equal(
    resolvePlaygroundLabAuthority(true, { ...member, role: 'owner' }, 2, 0)
      ?.organizationId,
    42
  );
  assert.equal(authority.organizationId, 42);
});

test('dedicated uses the exact same-origin model and streaming routes as a pair', async () => {
  const calls: Array<[string, RequestInit]> = [];
  const lab = createWorkspacePlaygroundLab({
    entry: selectWorkspacePlaygroundEntry(dedicated),
    transport: async (path, init) => {
      calls.push([path, init]);
      return init.method === 'GET'
        ? models()
        : new Response(wire, {
            headers: { 'content-type': 'application/x-ndjson' }
          });
    }
  });
  lab.enter(authority);
  await lab.models();
  const chunks: string[] = [];
  const reply = await lab.chat('provider/model', 'Hi', (delta) => {
    assert.equal(lab.isCurrent(delta), true);
    chunks.push(delta.value);
  });
  assert.deepEqual(
    calls.map(([path, request]) => [path, request.method]),
    [
      ['/v2/workspace-playground/models', 'GET'],
      ['/v2/workspace-playground/chat-stream', 'POST']
    ]
  );
  for (const [, request] of calls) {
    assert.equal(request.credentials, 'same-origin');
    assert.equal(request.mode, 'same-origin');
    assert.equal(request.redirect, 'error');
    assert.equal(request.cache, 'no-store');
    assert.equal(new Headers(request.headers).get('X-Organization-Id'), '42');
    assert.equal(new Headers(request.headers).get('Authorization'), null);
  }
  assert.equal(
    new Headers(calls[1][1].headers).get('Accept'),
    'application/x-ndjson'
  );
  assert.deepEqual(chunks, ['First']);
  assert.deepEqual(reply.value, {
    modelId: 'provider/model',
    text: 'First',
    inputTokens: 3,
    outputTokens: 2
  });
});

for (const status of [401, 403, 404, 503]) {
  test(`dedicated HTTP ${status} does not retry via any legacy route`, async () => {
    const calls: string[] = [];
    const lab = createWorkspacePlaygroundLab({
      entry: selectWorkspacePlaygroundEntry({
        ...dedicated,
        lab: 'true',
        labStreaming: 'true'
      }),
      transport: async (path) => {
        calls.push(path);
        return calls.length === 1 ? models() : new Response('', { status });
      }
    });
    lab.enter(authority);
    const approved = await lab.models();
    await assert.rejects(lab.chat('provider/model', 'Hi'), {
      reason: status === 401 || status === 403 ? 'denied' : 'unavailable'
    });
    if (status === 401 || status === 403)
      assert.equal(lab.isCurrent(approved), false);
    assert.deepEqual(calls, [
      '/v2/workspace-playground/models',
      '/v2/workspace-playground/chat-stream'
    ]);
  });
}

test('withdrawn dedicated models endpoint never attempts the legacy endpoint', async () => {
  const calls: string[] = [];
  const lab = createWorkspacePlaygroundLab({
    entry: selectWorkspacePlaygroundEntry({ ...dedicated, lab: 'true' }),
    transport: async (path) => {
      calls.push(path);
      return new Response('', { status: 404 });
    }
  });
  lab.enter(authority);
  await assert.rejects(lab.models(), { reason: 'unavailable' });
  await assert.rejects(lab.chat('provider/model', 'Hi'), { reason: 'invalid' });
  assert.deepEqual(calls, ['/v2/workspace-playground/models']);
});
