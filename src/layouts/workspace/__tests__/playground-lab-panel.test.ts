import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { act, createElement, StrictMode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import type { LabAuthority, LabTransport } from '../playground-lab-contract';
import type { PlaygroundEntry } from '../playground-lab-entry';
import { rememberSubmission } from '../playground-lab-recovery';

const window = new JSDOM('<!doctype html><div id="fixture"></div>', {
  url: 'http://127.0.0.1/',
  pretendToBeVisual: true
}).window;

// JSDOM does not perform layout; Ant Design still installs observers.
class TestResizeObserver implements ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
Object.defineProperty(window, 'ResizeObserver', { value: TestResizeObserver });

Object.defineProperties(globalThis, {
  ResizeObserver: { value: TestResizeObserver, configurable: true },
  window: { value: window, configurable: true },
  document: { value: window.document, configurable: true },
  navigator: { value: window.navigator, configurable: true },
  HTMLElement: { value: window.HTMLElement, configurable: true },
  SVGElement: { value: window.SVGElement, configurable: true },
  Element: { value: window.Element, configurable: true },
  ShadowRoot: { value: window.ShadowRoot, configurable: true },
  MutationObserver: { value: window.MutationObserver, configurable: true },
  getComputedStyle: { value: window.getComputedStyle, configurable: true },
  IS_REACT_ACT_ENVIRONMENT: { value: true, configurable: true }
});

window.matchMedia = (media) => ({
  matches: false,
  media,
  onchange: null,
  addListener() {},
  removeListener() {},
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent: () => true
});

const Panel = require('../playground-lab')
  .default as typeof import('../playground-lab').default;
const element = window.document.getElementById('fixture')!;
const originalFetch = globalThis.fetch;
let root: Root | undefined;

const a: LabAuthority = {
  kind: 'organization',
  organizationId: 32,
  actorId: 12,
  sessionEpoch: 1
};
const b: LabAuthority = { ...a, organizationId: 33 };
const format = (key: string) => key;

function button(text: string) {
  const el = [...element.querySelectorAll('button')].find(
    (e) => e.textContent?.trim() === text
  );
  assert.ok(el, 'expected button ' + text);
  return el;
}

async function render(
  authority: LabAuthority,
  transport: LabTransport,
  entry: PlaygroundEntry = 'lab-json'
) {
  root ??= createRoot(element);
  await act(async () => {
    root?.render(
      createElement(
        StrictMode,
        null,
        createElement(Panel, { authority, t: format, transport, entry })
      )
    );
  });
}

function defer() {
  let send!: (r: Response) => void;
  const promise = new Promise<Response>((resolve) => {
    send = resolve;
  });
  return { promise, send };
}

afterEach(async () => {
  const previous = root;
  root = undefined;
  try {
    await act(async () => previous?.unmount());
  } finally {
    globalThis.fetch = originalFetch;
    window.sessionStorage.clear();
  }
});

test('opening the panel is inert; explicit load is scoped and cancel aborts it', async () => {
  const calls: Array<{
    path: string;
    selector: string | null;
    signal: AbortSignal | null | undefined;
  }> = [];
  const waiting = defer();
  let ambientCalls = 0;
  globalThis.fetch = async () => {
    ambientCalls++;
    throw new Error('global fetch must not handle workspace requests');
  };
  const transport: LabTransport = async (path, init) => {
    calls.push({
      path: String(path),
      selector: new Headers(init?.headers).get('X-Organization-Id'),
      signal: init?.signal
    });
    return waiting.promise;
  };
  await render(a, transport);
  assert.equal(calls.length, 0);
  assert.equal(button('playgroundLabSend').disabled, true);
  await act(async () => button('playgroundLabModels').click());
  assert.equal(calls.length, 1);
  assert.equal(calls[0].path, '/v2/workspace-playground-lab/models');
  assert.equal(calls[0].selector, '32');
  assert.equal(ambientCalls, 0);
  await act(async () => button('playgroundLabCancel').click());
  assert.equal(calls[0].signal?.aborted, true);
  await act(async () => {
    waiting.send(
      Response.json({
        organization_id: 32,
        items: [{ id: 'a/model', label: 'A only' }]
      })
    );
  });
  assert.equal(button('playgroundLabSend').disabled, true);
  assert.doesNotMatch(element.textContent ?? '', /A only/);
});

test('changing the qualified organization unmounts old requests and shows only the new catalog state', async () => {
  const waiting = defer();
  const requests: Array<RequestInit | undefined> = [];
  const transport: LabTransport = async (_path, init) => {
    requests.push(init);
    if (new Headers(init?.headers).get('X-Organization-Id') === '32')
      return waiting.promise;
    return Response.json({ organization_id: 33, items: [] });
  };
  await render(a, transport);
  await act(async () => button('playgroundLabModels').click());
  await render(b, transport);
  assert.equal(requests[0]?.signal?.aborted, true);
  assert.equal(requests.length, 1);
  await act(async () => button('playgroundLabModels').click());
  assert.equal(requests.length, 2);
  await act(async () => {
    waiting.send(
      Response.json({
        organization_id: 32,
        items: [{ id: 'a/model', label: 'A only' }]
      })
    );
  });
  assert.match(element.textContent ?? '', /playgroundLabEmpty/);
  assert.doesNotMatch(element.textContent ?? '', /A only/);
  assert.equal(button('playgroundLabSend').disabled, true);
});

test('server denial blocks reload and send until a new qualification epoch', async () => {
  let requests = 0;
  const transport: LabTransport = async () => {
    requests++;
    return new Response(null, { status: 401 });
  };
  await render(a, transport);
  await act(async () => button('playgroundLabModels').click());
  assert.match(element.textContent ?? '', /playgroundLabDenied/);
  assert.equal(button('playgroundLabModels').disabled, true);
  assert.equal(button('playgroundLabSend').disabled, true);
  assert.equal(requests, 1);
  await render({ ...a, sessionEpoch: 2 }, transport);
  assert.doesNotMatch(element.textContent ?? '', /playgroundLabDenied/);
  assert.equal(button('playgroundLabModels').disabled, false);
  assert.equal(requests, 1);
});

test('changing the configured ingress destroys the previous lease without prefetching', async () => {
  const waiting = defer();
  const calls: Array<[string, AbortSignal | null | undefined]> = [];
  const transport: LabTransport = async (path, init) => {
    calls.push([path, init.signal]);
    return calls.length === 1
      ? waiting.promise
      : Response.json({ organization_id: 32, items: [] });
  };
  await render(a, transport);
  await act(async () => button('playgroundLabModels').click());
  await render(a, transport, 'dedicated-stream');
  assert.equal(calls.length, 1);
  assert.equal(calls[0][1]?.aborted, true);
  await act(async () =>
    waiting.send(
      Response.json({
        organization_id: 32,
        items: [{ id: 'a/model', label: 'Previously configured only' }]
      })
    )
  );
  await act(async () => button('playgroundLabModels').click());
  assert.deepEqual(
    calls.map(([path]) => path),
    ['/v2/workspace-playground-lab/models', '/v2/workspace-playground/models']
  );
  assert.match(element.textContent ?? '', /playgroundLabEmpty/);
  assert.doesNotMatch(element.textContent ?? '', /Previously configured only/);
});

test('recovery panel checks only on click after refresh and does not announce a stale result', async () => {
  const ref = '39ef9b29-13c2-4358-918a-d33ed7847ef6';
  assert.ok(rememberSubmission(() => window.sessionStorage, a, ref));
  const waiting = defer();
  const requests: Array<[string, RequestInit]> = [];
  const transport: LabTransport = async (path, init) => {
    requests.push([path, init]);
    if (requests.length === 2) return waiting.promise;
    return Response.json({ status: 'engine_confirmed' });
  };
  await render(a, transport, 'dedicated-recovery');
  assert.equal(requests.length, 0);
  await act(async () => button('playgroundLabCheckSubmission').click());
  assert.match(element.textContent ?? '', /playgroundLabEngineConfirmed/);
  assert.equal(requests[0][0], '/v2/workspace-playground/submission-status');
  assert.equal(requests[0][1].method, 'GET');
  assert.equal(requests[0][1].body, undefined);
  assert.equal(
    new Headers(requests[0][1].headers).get('X-Workspace-Submission-Id'),
    ref
  );
  await render({ ...a, sessionEpoch: 2 }, transport, 'dedicated-recovery');
  assert.doesNotMatch(
    element.textContent ?? '',
    /playgroundLabEngineConfirmed/
  );
  assert.equal(requests.length, 1);
  await act(async () => button('playgroundLabCheckSubmission').click());
  await render(b, transport, 'dedicated-recovery');
  assert.equal(requests[1][1].signal?.aborted, true);
  await act(async () =>
    waiting.send(Response.json({ status: 'execution_unconfirmed' }))
  );
  assert.doesNotMatch(element.textContent ?? '', /playgroundLabUnconfirmed/);
  await act(async () => button('playgroundLabCheckSubmission').click());
  assert.match(element.textContent ?? '', /playgroundLabNoSubmission/);
  assert.equal(requests.length, 2);
});
