import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import test, { mock } from 'node:test';
import { act, createElement } from 'react';
const ORGANIZATIONS_PATH = '/access-control/organizations';

const history = { location: { pathname: ORGANIZATIONS_PATH } };
mock.module('@umijs/max', { namedExports: { history } });

test('organization navigation focuses the settled heading across Umi route remounts only when appropriate', async () => {
  const dom = new JSDOM(
    '<!doctype html><button id="outside">Outside workbench</button><div id="app"></div>',
    { pretendToBeVisual: true }
  );
  const globals = {
    document: dom.window.document,
    window: dom.window,
    IS_REACT_ACT_ENVIRONMENT: true
  };
  const descriptors = new Map(
    Object.keys(globals).map((key) => [
      key,
      Object.getOwnPropertyDescriptor(globalThis, key)
    ])
  );
  for (const [key, value] of Object.entries(globals)) {
    Object.defineProperty(globalThis, key, { value, configurable: true });
  }
  const { document } = dom.window;
  const { createRoot } = await import('react-dom/client');
  const { useOrganizationRouteFocus } =
    await import('../hooks/use-organization-route-focus');
  const appElement = document.querySelector<HTMLDivElement>('#app')!;
  const outside = document.querySelector<HTMLButtonElement>('#outside')!;
  const root = createRoot(appElement);
  const landing = ORGANIZATIONS_PATH;
  const team = `${landing}/7/overview`;
  const denied = `${landing}/9/overview`;

  const Workbench = ({
    pathname,
    busy,
    id
  }: {
    pathname: string;
    busy: boolean;
    id: number;
  }) => {
    const { workbench, heading } = useOrganizationRouteFocus(
      { id, isAdmin: id === 1 },
      pathname,
      busy
    );
    return createElement(
      'div',
      { ref: workbench },
      createElement('button', { id: 'action' }, 'Navigate'),
      busy
        ? null
        : createElement('h3', { ref: heading, tabIndex: -1 }, pathname)
    );
  };
  const render = (key: string, pathname: string, busy: boolean, id = 1) =>
    act(async () => {
      history.location.pathname = pathname;
      root.render(createElement(Workbench, { key, pathname, busy, id }));
    });

  const action = () => document.querySelector<HTMLButtonElement>('#action')!;

  try {
    await render('list', landing, true);
    await render('list', landing, false);
    assert.equal(document.activeElement, document.body, 'no initial autofocus');

    action().focus();
    await render('detail', team, true);
    assert.equal(document.activeElement, document.body);
    await render('detail', team, false);
    assert.equal(document.activeElement?.textContent, team);

    action().focus();
    await render('detail', team, true);
    await render('detail', team, false);
    assert.equal(
      document.activeElement,
      action(),
      'refresh keeps current focus'
    );

    await render('detail', denied, true);
    outside.focus();
    await render('detail', denied, false);
    assert.equal(document.activeElement, outside, 'never steal outside focus');

    action().focus();
    await render('back-to-list', landing, true);
    await render('back-to-list', landing, false);
    assert.equal(document.activeElement?.textContent, landing);

    await render('new-actor', team, true, 2);
    await render('new-actor', team, false, 2);
    assert.equal(
      document.activeElement,
      document.body,
      'no previous-user focus'
    );

    await act(async () => {
      history.location.pathname = '/access-control/users';
      root.render(null);
    });
    await render('return', denied, true, 2);
    await render('return', denied, false, 2);
    assert.equal(document.activeElement, document.body, 'cleared on leaving');
  } finally {
    await act(async () => {
      history.location.pathname = '/access-control/users';
      root.unmount();
    });
    for (const [key, descriptor] of descriptors) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
    dom.window.close();
  }
});
