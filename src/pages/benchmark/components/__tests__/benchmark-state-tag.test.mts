import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

mock.module('@tokenflash/core-ui', {
  namedExports: {
    StatusTag: ({ statusValue }: any) =>
      createElement(
        'span',
        null,
        [statusValue.status, statusValue.text, statusValue.message].join('|')
      )
  }
});
mock.module('@umijs/max', {
  namedExports: { useIntl: () => ({ formatMessage: ({ id }: any) => id }) }
});
mock.module(new URL('../../config/index.ts', import.meta.url).href, {
  namedExports: {
    BenchmarkStatus: {
      completed: 'success',
      running: 'progress',
      stopped: 'stopped',
      error: 'error'
    },
    BenchmarkStatusLabelMap: {
      completed: 'Completed',
      running: 'Running',
      stopped: 'Stopped'
    },
    BenchmarkStatusValueMap: {
      Completed: 'completed',
      Running: 'running',
      Stopped: 'stopped',
      Error: 'error'
    }
  }
});
const { default: Tag } = await import('../benchmark-state-tag');
const tag = (state: string, state_message?: string) =>
  renderToStaticMarkup(createElement(Tag, { data: { state, state_message } }));
test('a completed run with missing result files is visible on the list and detail header', () => {
  assert.match(
    tag('completed', 'Result sync failed: unavailable'),
    /error\|benchmark.state.syncFailed\|Result sync failed: unavailable/
  );
  assert.match(tag('completed'), /success\|Completed/);
  assert.match(
    tag('completed', 'Some requests timed out'),
    /success\|Completed/
  );
  assert.match(tag('running'), /progress\|Running/);
});
