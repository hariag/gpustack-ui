import assert from 'node:assert/strict';
import { mock, test } from 'node:test';

const renderRecipe = mock.fn(async () => ({
  backend: 'vLLM',
  backend_parameters: ['--max-num-seqs=64'],
  fields: {},
  env: {}
}));
mock.module(new URL('../../../apis/recipes.ts', import.meta.url).href, {
  namedExports: {
    queryRecipe: mock.fn(),
    evaluateRecipe: async () => ({
      variants: [
        { name: 'first', fit: 'matched' },
        { name: 'selected', fit: 'incompatible' }
      ]
    }),
    renderRecipe
  }
});
const { pickDefault } = await import('../pick-default.ts');

const detail = {
  revision: 'rev',
  variants: ['first', 'selected'].map((name) => ({
    name,
    backend: 'vLLM',
    features: ['tool'],
    default_features: [],
    default_modes: {}
  })),
  features: [{ name: 'tool', backend: 'vLLM' }]
};
const preferred = {
  recipeId: 'model',
  backend: 'vLLM',
  variant: 'selected',
  choices: { tool: { enabled: true, mode: null } },
  advanced: ['--max-num-seqs']
};

test('the cluster renders the builder selection with its features and tuning even when another variant fits better', async () => {
  const { picked } = await pickDefault('model', detail, {
    clusterId: 7,
    preferred
  });
  assert.deepEqual(renderRecipe.mock.calls.at(-1)?.arguments, [
    'model',
    {
      cluster_id: 7,
      variant: 'selected',
      revision: 'rev',
      features: preferred.choices
    }
  ]);
  assert.deepEqual(picked?.rendered.backend_parameters, ['--max-num-seqs=256']);
  assert.equal(picked?.fit, 'incompatible');
  assert.equal(picked?.adjusted, true);
  assert.deepEqual(picked?.selection, preferred);
});

test('builder choices cannot land on a different configuration', async () => {
  const count = renderRecipe.mock.callCount();
  for (const mismatch of [
    { variant: 'missing' },
    { backend: 'SGLang' },
    { recipeId: 'other' }
  ]) {
    const result = await pickDefault('model', detail, {
      clusterId: 7,
      preferred: { ...preferred, ...mismatch }
    });
    assert.equal(result.missingSelection, true);
    assert.equal(result.picked, undefined);
    assert.equal(result.options.length, 2);
  }
  assert.equal(renderRecipe.mock.callCount(), count);
});

test('direct deployment from the list retains the variant defaults', async () => {
  const { picked } = await pickDefault('model', detail, {
    clusterId: 7,
    preferred: 'first'
  });
  assert.deepEqual(picked?.selection.choices, {
    tool: { enabled: false, mode: null }
  });
  assert.equal(picked?.adjusted, false);
  assert.deepEqual(picked?.rendered.backend_parameters, ['--max-num-seqs=64']);
});

test('a named deployment never substitutes an available variant for a missing one', async () => {
  const count = renderRecipe.mock.callCount();
  const missing = await pickDefault('model', detail, {
    clusterId: 8,
    preferred: 'removed'
  });
  assert.equal(missing.missingSelection, true);
  assert.equal(missing.picked, undefined);
  assert.equal(missing.options.length, 2);
  assert.equal(renderRecipe.mock.callCount(), count);
  const explicit = await pickDefault('model', detail, {
    clusterId: 8,
    preferred: 'selected'
  });
  assert.equal(explicit.picked?.variant.name, 'selected');
  assert.equal(explicit.picked?.fit, 'incompatible');
  const automatic = await pickDefault('model', detail, { clusterId: 8 });
  assert.equal(automatic.picked?.variant.name, 'first');
});

test('a list row keeps its checkpoint and revision while using current feature defaults', async () => {
  const rowVariant = {
    ...detail.variants[0],
    repo_id: 'org/chosen',
    origin: { source: 'custom', custom_recipe_id: 2, revision: 1 }
  };
  const choice = {
    recipeId: 'model',
    variant: rowVariant.name,
    backend: rowVariant.backend,
    rowVariant,
    choices: {}
  };
  const pick = (variant: any) =>
    pickDefault(
      'model',
      { ...detail, variants: [variant] },
      {
        clusterId: 8,
        preferred: choice
      }
    );
  const count = renderRecipe.mock.callCount();
  for (const change of [
    { repo_id: 'org/other' },
    { backend: 'SGLang' },
    { origin: { ...rowVariant.origin, revision: 2 } },
    { origin: { ...rowVariant.origin, custom_recipe_id: 3 } }
  ]) {
    assert.equal(
      (await pick({ ...rowVariant, ...change })).missingSelection,
      true
    );
  }
  assert.equal(renderRecipe.mock.callCount(), count);
  const { picked } = await pick(rowVariant);
  assert.deepEqual(picked?.selection.choices, {
    tool: { enabled: false, mode: null }
  });
  assert.equal(picked?.adjusted, false);
});
