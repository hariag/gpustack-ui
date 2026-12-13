import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  readWorkspaceStream,
  WorkspaceStreamInvalid
} from '../playground-lab-stream';

const mime = 'application/x-ndjson';
const expected = { organizationId: 42, modelId: 'b/shared' };
const line = (values: unknown) => JSON.stringify(values) + '\n';
const d = (t = '一行', n = 0, o = 42, m = 'b/shared') =>
  line(['delta', o, m, n, t]);
const finish = (n = 1, i = 26, o = 11) =>
  line(['finish', 42, 'b/shared', n, i, o]);
const enc = new TextEncoder();
const response = (
  body: BodyInit,
  headers: Record<string, string> = {},
  status = 200
) =>
  new Response(body, { status, headers: { 'content-type': mime, ...headers } });
const tick = () => new Promise((resolve) => setImmediate(resolve));
const parse = (
  body: BodyInit,
  on: (value: string) => void = () => {},
  opts: {
    headers?: Record<string, string>;
    status?: number;
    current?: () => void;
  } = {}
) =>
  readWorkspaceStream(
    response(body, opts.headers, opts.status),
    expected,
    opts.current ?? (() => {}),
    on
  );
test('UTF-8 splits at every byte and multiple records in one read', async () => {
  const wire = enc.encode(d('你好🙂 ') + d('done', 1) + finish(2));
  for (let k = 0; k <= wire.length; k++) {
    const split = new ReadableStream({
      start(c) {
        c.enqueue(wire.slice(0, k));
        c.enqueue(wire.slice(k));
        c.close();
      }
    });
    const partial: string[] = [];
    assert.deepEqual(await parse(split, (v) => partial.push(v)), {
      text: '你好🙂 done',
      inputTokens: 26,
      outputTokens: 11
    });
    assert.deepEqual(partial, ['你好🙂 ', 'done']);
  }
});
test('first delta visible before finish, no terminal result before actual EOF', async () => {
  let stream!: ReadableStreamDefaultController<Uint8Array>;
  const body = new ReadableStream<Uint8Array>({
    start(c) {
      stream = c;
    }
  });
  let resolved = false;
  const got: string[] = [];
  const pending = parse(body, (v) => got.push(v)).then((v) => {
    resolved = true;
    return v;
  });
  stream.enqueue(enc.encode(d()));
  await tick();
  assert.deepEqual(got, ['一行']);
  assert.equal(resolved, false);
  stream.enqueue(enc.encode(finish()));
  await tick();
  assert.equal(resolved, false);
  stream.close();
  assert.equal((await pending).text, '一行');
});
const invalidCases: Array<[string, BodyInit, string[]]> = [
  ['no records', '', []],
  ['empty line', '\n', []],
  ['clean EOF without completion', d(), ['一行']],
  ['CR per frame', d().trim() + '\r\n' + finish(), []],
  ['unterminated completion', d() + finish().trim(), ['一行']],
  ['blank after completion', d() + finish() + '\n', ['一行']],
  ['trailing junk after completion', d() + finish() + 'x', ['一行']],
  ['repeated finish', d() + finish() + finish(2), ['一行']],
  ['second delta after finish', d() + finish() + d('late', 2), ['一行']],
  ['wrong org', d('ignore', 0, 43) + finish(), []],
  [
    'wrong model after first valid delta',
    d() + d('ignore', 1, 42, 'a/other') + finish(2),
    ['一行']
  ],
  ['wrong sequence', d('ignore', 1) + finish(2), []],
  ['unknown record', line(['unknown', 42, 'b/shared', 0, 'ignore']), []],
  [
    'unknown extra field',
    line(['delta', 42, 'b/shared', 0, 'ignore', 'extra']),
    []
  ],
  [
    'object schema',
    line({ kind: 'delta', organization_id: 42, text: 'ignore' }),
    []
  ],
  ['no non-space answer', d(' ') + finish(), [' ']],
  ['bad usage count', d() + finish(1, 26, 0), ['一行']],
  ['lone surrogate', d('\ud800') + finish(), []],
  ['overlong record', d('a'.repeat(16 * 1024)) + finish(), []],
  ['leading BOM', '\ufeff' + d() + finish(), []],
  ['invalid UTF-8', new Uint8Array([0xff, 0x0a]), []],
  [
    'record limit',
    Array.from({ length: 256 }, (_, i) => d('x', i)).join('') + finish(256),
    Array(256).fill('x')
  ],
  ['wire limit', d('x') + d('a'.repeat(128 * 1024), 1), []]
];
for (const [label, bad, emissions] of invalidCases) {
  test(label, async () => {
    const observed: string[] = [];
    await assert.rejects(
      parse(bad, (x) => observed.push(x)),
      WorkspaceStreamInvalid
    );
    assert.deepEqual(observed, emissions);
  });
}
test('excess declared bytes and wrong MIME/status rejected', async () => {
  for (const opts of [
    { headers: { 'content-length': '999999' } },
    { headers: { 'content-length': '12' } },
    { headers: { 'content-type': 'application/json' } },
    { status: 503 }
  ]) {
    await assert.rejects(
      parse(d() + finish(), undefined, opts),
      WorkspaceStreamInvalid
    );
  }
});
test('scope lost between records cancels and never emits second delta', async () => {
  let live = true;
  let cancelled = false;
  const error = new Error('workspace generation changed');
  const body = new ReadableStream<Uint8Array>({
    start(c) {
      c.enqueue(enc.encode(d() + d('late', 1) + finish(2)));
    },
    cancel() {
      cancelled = true;
    }
  });
  const observed: string[] = [];
  await assert.rejects(
    parse(
      body,
      (text) => {
        observed.push(text);
        live = false;
      },
      {
        current: () => {
          if (!live) throw error;
        }
      }
    ),
    (failure) => failure === error
  );
  assert.deepEqual(observed, ['一行']);
  assert.equal(cancelled, true);
});
test('scope lost while next read is suspended and at terminal EOF never succeeds', async () => {
  for (const afterFinish of [false, true]) {
    let live = true;
    let c!: ReadableStreamDefaultController<Uint8Array>;
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        c = controller;
      }
    });
    const got: string[] = [];
    const err = new Error('stale');
    const pending = parse(body, (v) => got.push(v), {
      current: () => {
        if (!live) throw err;
      }
    });
    c.enqueue(enc.encode(d() + (afterFinish ? finish() : '')));
    await tick();
    live = false;
    if (afterFinish) c.close();
    else c.enqueue(enc.encode(d('late', 1) + finish(2)));
    await assert.rejects(pending, (failure) => failure === err);
    assert.deepEqual(got, ['一行']);
  }
});
test('network failure after visible first text is not a successful completion', async () => {
  let c!: ReadableStreamDefaultController<Uint8Array>;
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      c = controller;
    }
  });
  const got: string[] = [];
  const pending = parse(body, (v) => got.push(v));
  c.enqueue(enc.encode(d()));
  await tick();
  c.error(new Error('synthetic broken connection'));
  await assert.rejects(pending, WorkspaceStreamInvalid);
  assert.deepEqual(got, ['一行']);
});
