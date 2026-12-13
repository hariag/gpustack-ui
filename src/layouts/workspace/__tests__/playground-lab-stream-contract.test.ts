import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  createWorkspacePlaygroundLab,
  WorkspacePlaygroundLabError,
  type LabAuthority,
  type LabResult
} from '../playground-lab-contract';

const scope: LabAuthority = {
  kind: 'organization',
  organizationId: 42,
  actorId: 2,
  sessionEpoch: 0
};
const models = () =>
  Response.json({
    organization_id: 42,
    items: [{ id: 'b/shared', label: 'model' }]
  });
const wire = (...lines: unknown[]) =>
  lines.map((x) => JSON.stringify(x)).join(String.fromCharCode(10)) +
  String.fromCharCode(10);
const delta = ['delta', 42, 'b/shared', 0, 'first'];
const done = ['finish', 42, 'b/shared', 1, 26, 11];
test('existing storage and buffered route unchanged by default', async () => {
  const calls: Array<[string, RequestInit]> = [];
  const l = createWorkspacePlaygroundLab({
    enabled: true,
    transport: async (p, q) => {
      calls.push([p, q]);
      return p.endsWith('/models')
        ? models()
        : Response.json({
            organization_id: 42,
            model_id: 'b/shared',
            text: 'complete',
            usage: { input_tokens: 2, output_tokens: 1 }
          });
    }
  });
  l.enter(scope);
  await l.models();
  const r = await l.chat('b/shared', 'test', () =>
    assert.fail('unexpected partial')
  );
  assert.equal(r.value.text, 'complete');
  assert.ok(calls[1][0].endsWith('/chat'));
  assert.equal(
    new Headers(calls[1][1].headers).get('Accept'),
    'application/json'
  );
});
test('explicit opt-in retains same origin, pinned org and original bytes', async () => {
  const calls: Array<[string, RequestInit]> = [];
  const l = createWorkspacePlaygroundLab({
    enabled: true,
    streamEnabled: true,
    transport: async (p, q) => {
      calls.push([p, q]);
      return p.endsWith('/models')
        ? models()
        : new Response(wire(delta, done), {
            headers: { 'content-type': 'application/x-ndjson' }
          });
    }
  });
  l.enter(scope);
  await l.models();
  const parts: Array<LabResult<string>> = [];
  const r = await l.chat('b/shared', 'test', (p) => {
    assert.ok(l.isCurrent(p));
    parts.push(p);
  });
  assert.ok(calls[1][0].endsWith('/chat-stream'));
  assert.equal(calls[1][1].credentials, 'same-origin');
  assert.equal(calls[1][1].mode, 'same-origin');
  assert.equal(calls[1][1].redirect, 'error');
  assert.equal(calls[1][1].cache, 'no-store');
  assert.equal(
    new Headers(calls[1][1].headers).get('Accept'),
    'application/x-ndjson'
  );
  assert.equal(new Headers(calls[1][1].headers).get('X-Organization-Id'), '42');
  assert.deepEqual(JSON.parse(String(calls[1][1].body)), {
    model: 'b/shared',
    prompt: 'test'
  });
  assert.equal(parts.length, 1);
  assert.equal(parts[0].lease, r.lease);
  assert.deepEqual(r.value, {
    modelId: 'b/shared',
    text: 'first',
    inputTokens: 26,
    outputTokens: 11
  });
});
test('missing streaming endpoint does not fall back and model allowlist remains enforced', async () => {
  const calls: string[] = [];
  const l = createWorkspacePlaygroundLab({
    enabled: true,
    streamEnabled: true,
    transport: async (p) => {
      calls.push(p);
      return p.endsWith('/models')
        ? models()
        : new Response('', { status: 404 });
    }
  });
  l.enter(scope);
  await l.models();
  await assert.rejects(
    l.chat('a/other', 'test'),
    (e) => e instanceof WorkspacePlaygroundLabError && e.reason === 'invalid'
  );
  await assert.rejects(
    l.chat('b/shared', 'test'),
    (e) =>
      e instanceof WorkspacePlaygroundLabError && e.reason === 'unavailable'
  );
  assert.deepEqual(calls, [
    '/v2/workspace-playground-lab/models',
    '/v2/workspace-playground-lab/chat-stream'
  ]);
});
test('partial lease becomes stale and blocks queued text/commit after scope transition', async () => {
  let c!: ReadableStreamDefaultController<Uint8Array>;
  let signal: AbortSignal | null | undefined;
  const l = createWorkspacePlaygroundLab({
    enabled: true,
    streamEnabled: true,
    transport: async (p, q) => {
      if (p.endsWith('/models')) return models();
      signal = q.signal;
      return new Response(
        new ReadableStream<Uint8Array>({
          start(ctl) {
            c = ctl;
          }
        }),
        { headers: { 'content-type': 'application/x-ndjson' } }
      );
    }
  });
  l.enter(scope);
  await l.models();
  const parts: Array<LabResult<string>> = [];
  const closing = l.chat('b/shared', 'test', (p) => {
    parts.push(p);
    l.enter({ ...scope, organizationId: 43 });
  });
  await new Promise((r) => setImmediate(r));
  c.enqueue(
    new TextEncoder().encode(
      wire(
        delta,
        ['delta', 42, 'b/shared', 1, 'never'],
        ['finish', 42, 'b/shared', 2, 26, 11]
      )
    )
  );
  await assert.rejects(
    closing,
    (e) => e instanceof WorkspacePlaygroundLabError && e.reason === 'stale'
  );
  assert.equal(parts.length, 1);
  assert.equal(l.isCurrent(parts[0]), false);
  assert.equal(signal?.aborted, true);
});
