import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { after, afterEach, mock, test } from 'node:test';
import { act, createElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';

const dom = new JSDOM('<div id="root"></div>', {
  url: 'http://localhost/#/login'
});
Object.defineProperties(globalThis, {
  window: { value: dom.window, configurable: true },
  document: { value: dom.window.document, configurable: true },
  IS_REACT_ACT_ENVIRONMENT: { value: true, configurable: true }
});
after(() => dom.window.close());

const history = { location: { search: '' } };
mock.module('@umijs/max', {
  namedExports: {
    history,
    useIntl: () => ({ formatMessage: ({ id }: { id: string }) => id })
  }
});
let getConfig: () => Promise<unknown>;
const fetchAuthConfig = mock.fn(
  (_options: { signal: AbortSignal; skipErrorHandler: boolean }) => getConfig()
);
mock.module(new URL('../../apis/index.ts', import.meta.url).href, {
  namedExports: { fetchAuthConfig }
});
const { useSSOAuth } = await import('../use-sso-auth.ts');

let result: ReturnType<typeof useSSOAuth>;
let root: Root | undefined;
const localConfig = {
  external_auth: null,
  first_time_setup: false,
  get_initial_password_command: ''
};
const onError = mock.fn((_error: Error) => {});
const onLoading = mock.fn((_value: boolean) => {});
const fetchUserInfo = mock.fn(async () => ({}));
const mount = async (inline = true) => {
  function Harness() {
    result = useSSOAuth({
      fetchUserInfo,
      onError,
      onLoading,
      handleConfigErrorInline: inline
    });
    return null;
  }
  root = createRoot(document.getElementById('root')!);
  await act(async () => root!.render(createElement(Harness)));
};
afterEach(async () => {
  await act(async () => root?.unmount());
  root = undefined;
  history.location.search = '';
  for (const fn of [fetchAuthConfig, onError, onLoading, fetchUserInfo])
    fn.mock.resetCalls();
});

test('configuration errors stay separate from credentials and a retry reads only the public config once', async () => {
  getConfig = async () => {
    throw new Error('502');
  };
  await mount();
  assert.equal(result.configState, 'unavailable');
  assert.equal(
    fetchAuthConfig.mock.calls[0].arguments[0].skipErrorHandler,
    true
  );
  assert.equal(onError.mock.callCount(), 0);
  let finish!: (config: object) => void;
  getConfig = () => new Promise((resolve) => (finish = resolve));
  await act(async () => {
    result.retryConfig();
    result.retryConfig();
  });
  assert.equal(result.configState, 'retrying');
  assert.equal(fetchAuthConfig.mock.callCount(), 2);
  await act(async () => finish({ ...localConfig, first_time_setup: true }));
  assert.equal(result.configState, 'ready');
  assert.equal(result.options.first_time_setup, true);
  await act(async () => result.retryConfig());
  assert.equal(fetchAuthConfig.mock.callCount(), 2);
  assert.equal(fetchUserInfo.mock.callCount(), 0);
  assert.equal(onError.mock.callCount(), 0);
});

test('unavailable or invalid config remains retryable and a valid config without SSO retains its specific error', async () => {
  history.location.search = '?sso=1';
  getConfig = async () => null;
  await mount();
  assert.equal(result.configState, 'unavailable');
  getConfig = async () => '<html>Bad Gateway</html>';
  await act(async () => result.retryConfig());
  assert.equal(result.configState, 'unavailable');
  assert.equal(onError.mock.callCount(), 0);
  getConfig = async () => localConfig;
  await act(async () => result.retryConfig());
  assert.equal(result.configState, 'ready');
  assert.equal(
    onError.mock.calls[0].arguments[0].message,
    'common.sso.noConfig'
  );
  assert.equal(onLoading.mock.calls.at(-1)?.arguments[0], false);
});

test('unmount cancels the read and late SSO configuration cannot trigger navigation or errors', async () => {
  history.location.search = '?sso=1';
  let finish!: (config: object) => void;
  getConfig = () => new Promise((resolve) => (finish = resolve));
  await mount();
  const { signal } = fetchAuthConfig.mock.calls[0].arguments[0];
  await act(async () => root!.unmount());
  root = undefined;
  assert.equal(signal.aborted, true);
  await act(async () => finish(localConfig));
  assert.equal(onLoading.mock.callCount(), 0);
  assert.equal(onError.mock.callCount(), 0);
});

test('custom login consumers retain the original config failure callback', async () => {
  const error = new Error('Service unavailable');
  getConfig = async () => {
    throw error;
  };
  await mount(false);
  assert.equal(onError.mock.callCount(), 1);
  assert.equal(onError.mock.calls[0].arguments[0], error);
});
