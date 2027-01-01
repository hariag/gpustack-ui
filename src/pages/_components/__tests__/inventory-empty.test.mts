import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const icon = () => null;
let latest: any;

mock.module('@ant-design/icons', {
  namedExports: {
    ClearOutlined: icon,
    ExclamationCircleOutlined: icon,
    ReloadOutlined: icon,
    SearchOutlined: icon
  }
});
mock.module('@umijs/max', {
  namedExports: { useIntl: () => ({ formatMessage: ({ id }: any) => id }) }
});
mock.module('@tokenflash/core-ui', {
  namedExports: {
    NoResult(props: any) {
      latest = props;
      return createElement(
        'div',
        null,
        props.title,
        props.subTitle,
        props.onClick && props.buttonText
      );
    }
  }
});
mock.module(new URL('../feature-figure.module.less', import.meta.url).href, {
  defaultExport: {}
});

const { default: InventoryEmpty } = await import('../inventory-empty.tsx');

function render(options: any) {
  return renderToStaticMarkup(
    createElement(InventoryEmpty, {
      title: 'No accessible models',
      noFoundText: 'No matching models',
      subTitle: 'Create your first model',
      buttonText: 'Deploy',
      loadend: true,
      dataSource: [],
      ...options
    })
  );
}

test('filters never offer deployment and the reset callback receives no click event', () => {
  for (const filters of [
    { search: 'missing' },
    { categories: ['llm'] },
    { state: 'ready' }
  ]) {
    const onReset = mock.fn();
    const onClick = mock.fn();
    const text = render({ filters, onReset, onClick });
    assert.match(text, /No matching models/);
    assert.match(text, /noresult.filter.clear/);
    assert.doesNotMatch(text, /accessible|Deploy/);
    assert.equal(latest.buttonIcon.props['aria-hidden'], 'true');
    latest.onClick({ type: 'click' });
    assert.deepEqual(onReset.mock.calls[0].arguments, []);
    assert.equal(onClick.mock.callCount(), 0);
    assert.equal(latest.filters, undefined);
  }
});

test('the initial ready-only filter can explain how to reveal other states without suggesting a keyword', () => {
  const onReset = mock.fn();
  const props = {
    filters: { state: 'ready' },
    noFoundText: 'No models are ready',
    filterHint: 'Clear the filter to see all states',
    onReset
  };
  const text = render(props);
  assert.match(text, /No models are ready/);
  assert.match(text, /Clear the filter to see all states/);
  assert.doesNotMatch(text, /noresult.filter.hint|Deploy/);
  assert.equal(latest.filterHint, undefined);
  latest.onClick();
  assert.equal(onReset.mock.callCount(), 1);
  assert.doesNotMatch(
    render({ ...props, loadError: 'failed' }),
    /see all states/
  );
});

test('an empty unfiltered list retains its original creation action', () => {
  const onClick = mock.fn();
  const text = render({
    filters: {
      page: 1,
      perPage: 10,
      sort_by: '-name',
      categories: [],
      search: '',
      cluster_id: 0
    },
    onClick
  });
  assert.match(text, /No accessible models/);
  assert.match(text, /Deploy/);
  assert.doesNotMatch(text, /noresult.filter/);
  latest.onClick();
  assert.equal(onClick.mock.callCount(), 1);
});

test('load errors take precedence over filters and forbidden data offers no action', () => {
  const props = {
    filters: { search: 'unknown' },
    onRetry: mock.fn(),
    onReset: mock.fn(),
    onClick: mock.fn()
  };
  const failure = render({ ...props, loadError: 'failed' });
  assert.match(failure, /noresult.load.failed/);
  assert.match(failure, /common.button.retry/);
  assert.doesNotMatch(failure, /matching|accessible|Deploy|filter.clear/);
  assert.equal(latest.buttonIcon.props['aria-hidden'], 'true');
  latest.onClick();
  assert.equal(props.onRetry.mock.callCount(), 1);
  const forbidden = render({ ...props, loadError: 'forbidden' });
  assert.match(forbidden, /noresult.load.forbidden/);
  assert.equal(latest.onClick, undefined);
  assert.equal(props.onReset.mock.callCount(), 0);
  assert.equal(props.onClick.mock.callCount(), 0);
});
