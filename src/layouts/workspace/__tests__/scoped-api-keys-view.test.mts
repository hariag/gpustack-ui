import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import test, { mock } from 'node:test';
import { act, createElement } from 'react';

const pending: {
  scope: string | null;
  page: string | null;
  signal?: AbortSignal | null;
  finish: (response: Response) => void;
}[] = [];
const transport: typeof fetch = (path, init) =>
  new Promise((finish) => {
    pending.push({
      scope: new Headers(init?.headers).get('X-Organization-Id'),
      page: new URL(String(path), 'https://fixture.test').searchParams.get(
        'page'
      ),
      signal: init?.signal,
      finish
    });
  });

mock.module('@umijs/max', {
  namedExports: {
    useIntl: () => ({ formatMessage: ({ id }: { id: string }) => id })
  }
});
mock.module('@/utils/install-fetch', {
  namedExports: { getNativeManagementFetch: () => transport }
});
mock.module('@gpustack/core-ui', {
  namedExports: {
    FormDrawer: () => null,
    DeleteModal: () => null,
    AutoTooltip: ({ children }: { children: React.ReactNode }) => children,
    NoResult: ({ title }: { title: string }) => createElement('p', {}, title),
    Table: ({
      dataSource,
      columns
    }: {
      dataSource: Record<string, string>[];
      columns: { title: string; dataIndex: string }[];
    }) =>
      createElement(
        'table',
        null,
        createElement(
          'thead',
          null,
          createElement(
            'tr',
            null,
            columns.map((c) =>
              createElement('th', { key: c.dataIndex }, c.title)
            )
          )
        ),
        createElement(
          'tbody',
          null,
          dataSource.map((row) =>
            createElement(
              'tr',
              { key: row.id },
              columns.map((c) =>
                createElement('td', { key: c.dataIndex }, row[c.dataIndex])
              )
            )
          )
        )
      )
  }
});
mock.module('antd', {
  namedExports: {
    Alert: ({ title, action }: { title: string; action: React.ReactNode }) =>
      createElement('aside', { role: 'alert' }, title, action),
    Button: 'button',
    Card: 'div',
    Flex: 'div',
    Grid: { useBreakpoint: () => ({ sm: true }) },
    Pagination: ({ onChange }: { onChange: (page: number) => void }) =>
      createElement('button', { onClick: () => onChange(2) }, 'Page 2'),
    Typography: { Title: 'h2', Paragraph: 'p' }
  }
});

function response(page: number, total: number, scope: number, name: string) {
  return Response.json({
    pagination: { page, perPage: 50, total },
    items: [{ id: 1, name, owner_principal_id: scope, value: 'secret-value' }]
  });
}

test('paging clears old rows and aborts outstanding reads on a workspace switch', async () => {
  const dom = new JSDOM('<!doctype html><div id="app"></div>', {
    pretendToBeVisual: true,
    url: 'http://localhost/'
  });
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
  for (const [key, value] of Object.entries(globals))
    Object.defineProperty(globalThis, key, { value, configurable: true });

  const { createRoot } = await import('react-dom/client');
  const { default: View } = await import('../scoped-api-keys');
  const target = dom.window.document.getElementById('app')!;
  const root = createRoot(target);
  const show = (id: number) =>
    act(async () => root.render(createElement(View, { id })));
  const click = (label = 'workspace.retry') =>
    act(async () =>
      [...target.querySelectorAll('button')]
        .find((button) => button.textContent === label)!
        .click()
    );

  try {
    await show(7);
    await act(async () => pending[0].finish(response(1, 51, 7, 'A first')));
    assert.match(
      target.querySelector('table')!.textContent!,
      /common.table.name.*A first/
    );
    assert.doesNotMatch(target.textContent!, /secret-value/);

    await click('Page 2');
    assert.doesNotMatch(target.textContent!, /A first/);
    assert.equal(
      target.querySelector('section')?.getAttribute('aria-busy'),
      'true'
    );
    await show(8);
    assert.equal(pending[1].signal?.aborted, true);
    assert.deepEqual(
      pending.map(({ scope, page }) => [scope, page]),
      [
        ['7', '1'],
        ['7', '2'],
        ['8', '1']
      ]
    );
    await act(async () => pending[2].finish(response(1, 51, 8, 'B first')));
    await act(async () => pending[1].finish(response(2, 51, 7, 'A late')));
    assert.match(target.textContent!, /B first/);
    assert.doesNotMatch(target.textContent!, /A late|secret-value/);

    await click('Page 2');
    await act(async () =>
      pending[3].finish(new Response(null, { status: 403 }))
    );
    assert.match(
      target.querySelector('[role=alert]')?.textContent ?? '',
      /workspace.unavailable/
    );
    assert.doesNotMatch(target.textContent!, /B first/);
    assert.equal(pending.length, 4, 'denial does not request a broader scope');
    await click();
    assert.equal(pending.length, 5);
    assert.deepEqual([pending[4].scope, pending[4].page], ['8', '2']);
    await act(async () => pending[4].finish(response(2, 51, 8, 'B 51st')));
    assert.match(target.textContent!, /B 51st/);
  } finally {
    await act(async () => root.unmount());
    dom.window.close();
    for (const [key, desc] of descriptors) {
      if (desc) Object.defineProperty(globalThis, key, desc);
      else Reflect.deleteProperty(globalThis, key);
    }
  }
});
