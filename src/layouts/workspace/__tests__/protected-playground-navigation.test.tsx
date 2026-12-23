import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { ProtectedPlaygroundNavigation } from '../protected-playground-navigation';

const authority = { actorId: 11, organizationId: 32, sessionEpoch: 1 };
const t = (key: string) => key;
const render = (
  props: Partial<Parameters<typeof ProtectedPlaygroundNavigation>[0]>
) =>
  renderToStaticMarkup(
    <ProtectedPlaygroundNavigation
      authority={authority}
      t={t}
      retryLabel="retry"
      onRefresh={() => {}}
      onOpen={() => {}}
      {...props}
    />
  );

test('no discovery control or model navigation without scoped authority', () => {
  assert.equal(render({ authority: undefined }), '');
  assert.equal(
    render({
      authority: undefined,
      catalog: { model: 'hidden', failed: false }
    }),
    ''
  );
});

test('empty and unconfirmed catalog states make a read-only retry reachable', () => {
  for (const state of [false, true]) {
    const html = render({ catalog: { failed: state } });
    assert.match(html, /role="status"/);
    assert.match(html, state ? /unavailable/ : /noModel/);
    assert.match(html, /aria-label="title: retry"/);
    assert.doesNotMatch(html, /disabled=""/);
    assert.doesNotMatch(html, />title</);
  }
});

test('in-flight refresh keeps the retry disabled and a confirmed model opens the page', () => {
  const loading = render({});
  assert.match(loading, /loading/);
  assert.match(loading, /disabled=""/);
  assert.doesNotMatch(loading, />title</);
  const ready = render({
    catalog: { model: 'synthetic/eligible', failed: false }
  });
  assert.match(ready, />title</);
  assert.doesNotMatch(ready, /title: retry|synthetic\/eligible/);
  const failed = render({ catalog: { model: 'stale', failed: true } });
  assert.match(failed, /unavailable/);
  assert.doesNotMatch(failed, />title<|stale/);
});
