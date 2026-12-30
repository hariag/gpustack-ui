import assert from 'node:assert/strict';
import { mock, test } from 'node:test';

let response: unknown;
let requestError: unknown;
const request = mock.fn(async (_url: string, _options: any) => {
  if (requestError) throw requestError;
  return response;
});
mock.module('@umijs/max', { namedExports: { request } });
const { queryPriorityClasses, deletePriorityClass } =
  await import('../apis/index.ts');
const params = { page: 1, perPage: 10 };

test('a missing class endpoint disables priority controls', async () => {
  requestError = { response: { status: 404 } };
  const token = {};
  const result = await queryPriorityClasses(params, { token });
  assert.equal(result.unsupported, true);
  assert.deepEqual(result.items, []);
  assert.equal(result.pagination.total, 0);
  assert.deepEqual(request.mock.calls.at(-1)!.arguments, [
    '/request-priority-classes',
    { method: 'GET', params, cancelToken: token, ignoreNotFound: true }
  ]);
});

test('an empty page on a supported server stays editable', async () => {
  requestError = null;
  response = { items: [], pagination: { ...params, total: 0, totalPage: 0 } };
  assert.equal(await queryPriorityClasses(params), response);
});

test('auth, permission, server and network errors still propagate', async () => {
  for (const status of [401, 403, 500, undefined]) {
    requestError = status ? { response: { status } } : new Error('offline');
    await assert.rejects(
      queryPriorityClasses(params),
      (err) => err === requestError
    );
  }
});

test('a 404 when deleting a class is still an error', async () => {
  requestError = { response: { status: 404 } };
  await assert.rejects(deletePriorityClass(3), (err) => err === requestError);
  assert.deepEqual(request.mock.calls.at(-1)!.arguments, [
    '/request-priority-classes/3',
    { method: 'DELETE' }
  ]);
});
