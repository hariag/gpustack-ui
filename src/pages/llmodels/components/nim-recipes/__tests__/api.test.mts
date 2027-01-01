import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
const calls: any[] = [];
mock.module('@umijs/max', {
  namedExports: {
    request: async (url: string, options: any) => {
      calls.push({ url, ...options });
      return { items: [] };
    }
  }
});
const api = await import('../../../apis/nim-recipes.ts');

test('import, validate, publish, inspect and disable are separate operations, never creating a deployment', async () => {
  const url =
    'https://raw.githubusercontent.com/org/project/' +
    'a'.repeat(40) +
    '/recipe.yaml';
  const draft = {
    name: 'qwen',
    version: 'v2',
    engine: 'sglang' as const,
    content: 'tp: 4'
  };
  await api.importRecipeURL(url);
  await api.validateRecipe(draft);
  await api.publishRecipe(draft);
  await api.listRecipes();
  await api.loadRecipe('test/123');
  await api.toggleRecipe('test/123', true);
  assert.deepEqual(
    calls.map((c) => c.url),
    [
      '/model-catalog/external/recipe-import',
      '/nim-recipes/validate',
      '/nim-recipes',
      '/nim-recipes',
      '/nim-recipes/test%2F123',
      '/nim-recipes/test%2F123'
    ]
  );
  assert.deepEqual(
    calls.map((c) => c.method),
    ['POST', 'POST', 'POST', 'GET', 'GET', 'PUT']
  );
  assert.deepEqual(calls[0].data, { url });
  assert.deepEqual(calls[5].data, { disabled: true });
  assert.deepEqual(calls[2].data, draft);
});
