import assert from 'node:assert/strict';
import { afterEach, mock, test } from 'node:test';

const display = mock.fn(
  (_notice: { key?: string; content: { props: { errMsg: string } } }) => {}
);
const getIntl = () => ({
  formatMessage: ({ id }: { id: string }, { status }: { status: number }) =>
    id + '/' + status
});
mock.module('@umijs/max', {
  namedExports: { getIntl, history: { push: mock.fn() } }
});
mock.module('antd', { namedExports: { message: { error: display } } });
mock.module(new URL('../atoms/user.ts', import.meta.url).href, {
  namedExports: { userAtom: {} }
});
mock.module(new URL('../atoms/utils/index.ts', import.meta.url).href, {
  namedExports: { clearAtomStorage: mock.fn() }
});
mock.module(
  new URL('../pages/_components/error-message-content.tsx', import.meta.url)
    .href,
  { defaultExport: () => null }
);
mock.module(new URL('../pages/login/apis/index.ts', import.meta.url).href, {
  namedExports: {
    AUTH_CONFIG_API: '/auth/config',
    resetSchedulerValidation: mock.fn()
  }
});
const { requestConfig } = await import('../request-config.tsx');
const failure = (
  status: number,
  method = 'get',
  data: unknown = '',
  options = {},
  message = 'Request failed with status code ' + status
) => {
  requestConfig.errorConfig!.errorHandler!(
    { message, response: { status, config: { method }, data } } as any,
    options
  );
  return display.mock.calls.at(-1)?.arguments[0];
};
afterEach(() => display.mock.resetCalls());

test('concurrent reads with the same gateway status replace one localized notice', () => {
  for (const status of [502, 503, 504]) {
    const node = failure(status, 'get', '<html>proxy</html>');
    const cluster = failure(status, 'GET');
    assert.equal(node?.key, 'read-unavailable-' + status);
    assert.equal(cluster?.key, node?.key);
    assert.equal(
      node?.content.props.errMsg,
      'common.request.readUnavailable/' + status
    );
  }
  assert.equal(
    new Set(display.mock.calls.map((c) => c.arguments[0].key)).size,
    3
  );
});

test('preserves actionable error messages, including structured FastAPI details', () => {
  for (const [data, expected] of [
    [{ detail: 'Capacity unavailable' }, 'Capacity unavailable'],
    [
      {
        detail: [
          { loc: ['body', 'type'], msg: 'Wrong type' },
          { loc: ['body', 'name'], msg: 'Invalid name' }
        ]
      },
      'Invalid name'
    ],
    [{ error: { message: 'Provider unavailable' } }, 'Provider unavailable'],
    [{ message: 'Unable to reach gateway' }, 'Unable to reach gateway']
  ] as const) {
    const notice = failure(503, 'GET', data);
    assert.equal(notice?.key, undefined);
    assert.equal(notice?.content.props.errMsg, expected);
  }
  const custom = failure(502, 'GET', {}, {}, 'A specific client error');
  assert.equal(custom?.key, undefined);
  assert.equal(custom?.content.props.errMsg, 'A specific client error');
});

test('write operations, permission denials and skipped probes keep their handling', () => {
  failure(502, 'GET', {}, { skipErrorHandler: true });
  failure(404, 'GET', {}, { ignoreNotFound: true });
  assert.equal(display.mock.callCount(), 0);
  for (const method of ['POST', 'put', 'PATCH', 'DELETE']) {
    assert.equal(failure(502, method)?.key, undefined);
  }
  assert.equal(failure(403)?.key, undefined);
  assert.equal(display.mock.callCount(), 5);
});
