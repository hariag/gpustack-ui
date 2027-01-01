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

const id = 'DeepSeek-V4.1-Flash-1214';
const provider = { external_provider: true, external_provider_names: ['DS'] };
test('selected provider badge names the provider but keeps the exact routed id', () => {
  const [item] = chatOptions([{ id, meta: provider }], 'External');
  assert.equal(item.label, 'DS · DeepSeek');
  assert.equal(item.value, id);
  assert.equal(usesProvider([item], id), true);
  assert.equal(
    chatOptions([{ id: 'org/' + id, meta: provider }], 'External')[0].label,
    'DS · org/DeepSeek'
  );
  assert.equal(
    chatOptions(
      [{ id, meta: { ...provider, external_provider_names: [] } }],
      'External'
    )[0].label,
    'External · ' + id
  );
});

test('model versions stay distinct, and provider labels follow live metadata', () => {
  const rows = [id, 'DeepSeek-V3', 'DeepSeek'].map((value) => ({
    id: value,
    meta: provider
  }));
  assert.deepEqual(
    chatOptions(rows, 'External').map((o) => o.label),
    rows.map((r) => 'DS · ' + r.id)
  );
  const meta = {
    ...provider,
    external_provider_names: ['New', 'New', 'Cloud']
  };
  assert.equal(
    chatOptions([{ id, meta }], 'External')[0].label,
    'New / Cloud · DeepSeek'
  );
});
