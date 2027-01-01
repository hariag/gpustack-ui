import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  automaticComparisons,
  chatOptions,
  providerErrorKey,
  usesProvider
} from '../provider-routing';

const external = {
  id: 'org/DS',
  meta: { external_provider: true, n_ctx: 64000 }
};
const local = { id: 'org/qwen' };
const models = [external, local, { id: 'llm' }, { ...external, id: 'mixed' }];
const options = chatOptions(models, '外部服务商');

test('local chat is the default and external identities keep the published route value', () => {
  assert.deepEqual(
    options.map((o) => o.value),
    ['org/qwen', 'llm', 'org/DS', 'mixed']
  );
  assert.equal(models[0].id, 'org/DS');
  assert.equal(options[2].label, '外部服务商 · org/DS');
  assert.equal(options[2].meta?.n_ctx, 64000);
  assert.equal(options[0].label, 'org/qwen');
  assert.equal(usesProvider(options, 'org/DS'), true);
  assert.equal(usesProvider(options, 'org/qwen'), false);
  assert.equal(usesProvider(options, 'DS'), false);
});

test('comparison never preselects an external provider, even with vacant columns', () => {
  assert.deepEqual(automaticComparisons(options), options.slice(0, 2));
  const only = chatOptions([external], 'External');
  assert.equal(only[0].value, 'org/DS');
  assert.deepEqual(automaticComparisons(only), []);
  assert.deepEqual(chatOptions([], 'External'), []);
});

test('provider failures use the same messages for HTTP and stream errors', () => {
  for (const [code, name] of [
    [401, 'credential'],
    [402, 'balance'],
    [403, 'denied'],
    [404, 'model'],
    [429, 'rate'],
    [504, 'timeout'],
    [502, 'failed'],
    [422, 'params']
  ]) {
    const error = { code, type: 'provider_error' };
    for (const shape of [error, { error }, { data: { error }, error: true }]) {
      assert.equal(providerErrorKey(shape), 'playground.provider.' + name);
    }
  }
  assert.equal(providerErrorKey({ data: { error: { code: 401 } } }), undefined);
  assert.equal(providerErrorKey(null), undefined);
});
