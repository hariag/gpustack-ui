import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  WorkspacePlaygroundLabError,
  createWorkspacePlaygroundLab,
  type LabAuthority
} from '../playground-lab-contract';

const MODELS = '/v2/workspace-playground-lab/models';
const CHAT = '/v2/workspace-playground-lab/chat';
const a: LabAuthority = {
  kind: 'organization',
  organizationId: 32,
  actorId: 12,
  sessionEpoch: 1
};
const b: LabAuthority = { ...a, organizationId: 33 };

function models(organizationId = 32, id = 'team/model') {
  return Response.json({
    organization_id: organizationId,
    items: [{ id, label: 'Approved model' }]
  });
}

function terminal(organizationId = 32, modelId = 'team/model') {
  return Response.json({
    organization_id: organizationId,
    model_id: modelId,
    text: 'A real completion would be returned here.',
    usage: { input_tokens: 26, output_tokens: 11 }
  });
}

function hold() {
  let complete!: (response: Response) => void;
  const wait = new Promise<Response>((resolve) => {
    complete = resolve;
  });
  return { wait, complete };
}

function failure(reason: WorkspacePlaygroundLabError['reason']) {
  return (value: unknown) =>
    value instanceof WorkspacePlaygroundLabError && value.reason === reason;
}

test('off, Personal, Platform and missing scopes issue no request', async () => {
  let hits = 0;
  const transport = async () => {
    hits++;
    return models();
  };
  const off = createWorkspacePlaygroundLab({ transport });
  off.enter(a);
  await assert.rejects(off.models(), failure('unavailable'));
  const lab = createWorkspacePlaygroundLab({ entry: 'lab-json', transport });
  for (const scope of [
    null,
    { ...a, organizationId: a.actorId },
    { ...a, organizationId: 0 },
    { ...a, sessionEpoch: -1 },
    { ...a, kind: 'personal' } as unknown as LabAuthority,
    { ...a, kind: 'platform' } as unknown as LabAuthority
  ]) {
    lab.enter(scope);
    await assert.rejects(lab.models(), failure('unavailable'));
    await assert.rejects(
      lab.chat('team/model', 'prompt'),
      failure('unavailable')
    );
  }
  assert.equal(hits, 0);
});

test('opt-in without the dedicated transport still fails closed', async () => {
  const lab = createWorkspacePlaygroundLab({ entry: 'lab-json' });
  lab.enter(a);
  await assert.rejects(lab.models(), failure('unavailable'));
  await assert.rejects(
    lab.chat('team/model', 'prompt'),
    failure('unavailable')
  );
});

test('browser request options are scoped and never use the legacy endpoint', async () => {
  const requests: Array<[string, RequestInit]> = [];
  const lab = createWorkspacePlaygroundLab({
    entry: 'lab-json',
    transport: async (path, init) => {
      requests.push([path, init]);
      return path === MODELS ? models() : terminal();
    }
  });
  lab.enter(a);
  const m = await lab.models();
  const result = await lab.chat(m.value[0].id, ' Original text. ');
  assert.deepEqual(
    requests.map(([path]) => path),
    [MODELS, CHAT]
  );
  for (const [, init] of requests) {
    const headers = new Headers(init.headers);
    assert.equal(headers.get('X-Organization-Id'), '32');
    assert.equal(headers.has('Authorization'), false);
    assert.equal(init.credentials, 'same-origin');
    assert.equal(init.mode, 'same-origin');
    assert.equal(init.redirect, 'error');
    assert.equal(init.cache, 'no-store');
  }
  assert.equal(requests[0][1].method, 'GET');
  assert.equal(requests[1][1].method, 'POST');
  assert.deepEqual(JSON.parse(String(requests[1][1].body)), {
    model: 'team/model',
    prompt: ' Original text. '
  });
  assert.equal(lab.isCurrent(result), true);
  assert.equal(result.value.inputTokens, 26);
  assert.equal(result.value.outputTokens, 11);
});

test('delayed list from an old organization cannot populate the new context', async () => {
  const slow = hold();
  let oldSignal: AbortSignal | null | undefined;
  const lab = createWorkspacePlaygroundLab({
    entry: 'lab-json',
    transport: async (path, init) => {
      if (new Headers(init.headers).get('X-Organization-Id') === '32') {
        oldSignal = init.signal;
        return slow.wait;
      }
      return path === MODELS ? models(33, 'b/model') : terminal(33, 'b/model');
    }
  });
  lab.enter(a);
  const pending = lab.models();
  lab.enter(b);
  assert.equal(oldSignal?.aborted, true);
  const fresh = await lab.models();
  slow.complete(models());
  await assert.rejects(pending, failure('stale'));
  assert.equal(lab.isCurrent(fresh), true);
  assert.deepEqual(
    fresh.value.map((m) => m.id),
    ['b/model']
  );
  await assert.rejects(
    lab.chat('team/model', 'should not send'),
    failure('invalid')
  );
  assert.equal((await lab.chat('b/model', 'allowed')).value.modelId, 'b/model');
});

test('session change invalidates a completed reply and a pending reply at the same scope', async () => {
  const slow = hold();
  let chats = 0;
  let oldSignal: AbortSignal | null | undefined;
  const lab = createWorkspacePlaygroundLab({
    entry: 'lab-json',
    transport: async (path, init) => {
      if (path === MODELS) return models();
      if (++chats === 1) return terminal();
      oldSignal = init.signal;
      return slow.wait;
    }
  });
  lab.enter(a);
  await lab.models();
  const previous = await lab.chat('team/model', 'first');
  const pending = lab.chat('team/model', 'pending');
  lab.enter({ ...a, sessionEpoch: a.sessionEpoch + 1 });
  assert.equal(lab.isCurrent(previous), false);
  assert.equal(oldSignal?.aborted, true);
  slow.complete(terminal());
  await assert.rejects(pending, failure('stale'));
});

test('late 401 never clears a newer qualified organization', async () => {
  const slow = hold();
  const lab = createWorkspacePlaygroundLab({
    entry: 'lab-json',
    transport: async (_path, init) =>
      new Headers(init.headers).get('X-Organization-Id') === '32'
        ? slow.wait
        : models(33, 'b/model')
  });
  lab.enter(a);
  const old = lab.models();
  lab.enter(b);
  const selected = await lab.models();
  slow.complete(new Response(null, { status: 401 }));
  await assert.rejects(old, failure('stale'));
  assert.equal(lab.isCurrent(selected), true);
});

test('current 401 or 403 clears the active lab without fallback', async () => {
  for (const status of [401, 403]) {
    let calls = 0;
    const lab = createWorkspacePlaygroundLab({
      entry: 'lab-json',
      transport: async (path) => {
        calls++;
        return path === MODELS ? models() : new Response(null, { status });
      }
    });
    lab.enter(a);
    const selected = await lab.models();
    await assert.rejects(lab.chat('team/model', 'denied'), failure('denied'));
    assert.equal(lab.isCurrent(selected), false);
    await assert.rejects(lab.models(), failure('unavailable'));
    assert.equal(calls, 2);
  }
});

test('nonqualified alias, blank input and oversized multibyte prompts do not dispatch', async () => {
  let calls = 0;
  const lab = createWorkspacePlaygroundLab({
    entry: 'lab-json',
    transport: async () => {
      calls++;
      return models();
    }
  });
  lab.enter(a);
  await lab.models();
  for (const [model, prompt] of [
    ['other/team', 'candidate'],
    ['team/model', '   '],
    ['team/model', '界'.repeat(6000)],
    ['team/model', '\u0001'.repeat(4096)]
  ]) {
    await assert.rejects(lab.chat(model, prompt), failure('invalid'));
  }
  assert.equal(calls, 1);
});

test('wrong-scope data and wrong-model completion fail closed', async () => {
  const lab = createWorkspacePlaygroundLab({
    entry: 'lab-json',
    transport: async (path) =>
      path === MODELS ? models() : terminal(32, 'unapproved/other')
  });
  lab.enter(a);
  await lab.models();
  await assert.rejects(lab.chat('team/model', 'prompt'), failure('invalid'));
  lab.enter(b);
  await assert.rejects(lab.models(), failure('invalid'));
  await assert.rejects(lab.chat('team/model', 'prompt'), failure('invalid'));
});

test('oversized streaming body is stopped without an unbounded read', async () => {
  let reads = 0;
  let canceled = false;
  const lab = createWorkspacePlaygroundLab({
    entry: 'lab-json',
    transport: async () =>
      new Response(
        new ReadableStream({
          pull(controller) {
            reads++;
            controller.enqueue(new Uint8Array(128 * 1024 + 1));
            if (reads > 2) controller.close();
          },
          cancel() {
            canceled = true;
          }
        }),
        { headers: { 'content-type': 'application/json' } }
      )
  });
  lab.enter(a);
  await assert.rejects(lab.models(), failure('invalid'));
  assert.equal(canceled, true);
  assert.ok(reads <= 2);
});

test('body still downloading after revocation cannot supply an old completion', async () => {
  let release!: (result: Uint8Array) => void;
  let received!: () => void;
  const announced = new Promise<void>((resolve) => {
    received = resolve;
  });
  const encoding = new TextEncoder();
  const lab = createWorkspacePlaygroundLab({
    entry: 'lab-json',
    transport: async (path) => {
      if (path === MODELS) return models();
      return new Response(
        new ReadableStream<Uint8Array>(
          {
            start(controller) {
              release = (value) => {
                controller.enqueue(value);
                controller.close();
              };
            },
            pull() {
              received();
            }
          },
          { highWaterMark: 0 }
        ),
        { headers: { 'content-type': 'application/json' } }
      );
    }
  });
  lab.enter(a);
  await lab.models();
  const reply = encoding.encode(await terminal().text());
  const pending = lab.chat('team/model', 'prompt');
  await announced;
  lab.enter(null);
  release(reply);
  await assert.rejects(pending, failure('stale'));
});

test('route unavailable or redirect never retries a legacy endpoint', async () => {
  for (const transportError of [false, true]) {
    const paths: string[] = [];
    const lab = createWorkspacePlaygroundLab({
      entry: 'lab-json',
      transport: async (path) => {
        paths.push(path);
        if (transportError) throw new TypeError('redirect refused by browser');
        return new Response(null, { status: 503 });
      }
    });
    lab.enter(a);
    await assert.rejects(lab.models(), failure('unavailable'));
    assert.deepEqual(paths, [MODELS]);
  }
});
