import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
const { categoryOptions } = await import('../config/categories.ts');
const moduleMock = (file: string, exports: any) =>
  mock.module(new URL(file, import.meta.url).href, exports);
let admin = true;
let availability = { category: 'llm', failed: false, loading: false };
let button: any;
const navigate = mock.fn();
const setCluster = mock.fn();
const empty = () => null;
const children = ({ children }: any) => children;
mock.module('@umijs/max', {
  namedExports: {
    useIntl: () => ({ formatMessage: ({ id }: any) => id }),
    useAccess: () => ({ canSeeOrgAdmin: admin }),
    useNavigate: () => navigate
  }
});
mock.module('jotai', { namedExports: { useAtom: () => [null, setCluster] } });
mock.module('ahooks', { namedExports: { useMemoizedFn: (fn: any) => fn } });
mock.module('@ant-design/icons', {
  namedExports: { ExportOutlined: empty, InfoCircleOutlined: empty }
});
mock.module('@tokenflash/core-ui', { namedExports: { IconFont: empty } });
mock.module('antd', {
  namedExports: {
    Button: ({ href, children }: any) => createElement('a', { href }, children),
    Typography: { Text: children },
    Flex: children
  }
});
moduleMock('../../../atoms/clusters.ts', {
  namedExports: { clusterSessionAtom: {} }
});
moduleMock('../../playground/style/params-container.module.less', {
  defaultExport: {}
});
moduleMock('../../playground/config/model-availability.ts', {
  namedExports: { useModelAvailability: () => availability }
});
moduleMock('../../_components/inventory-empty.tsx', {
  defaultExport: (props: any) => {
    button = props;
    return null;
  }
});
const { default: ModelAvailabilityHint } =
  await import('../../playground/components/model-availability-hint.tsx');
const { default: useNoResourceResult } =
  await import('../hooks/use-no-resource-result.tsx');

test('playground links to the matching task only for managers with a confirmed empty list', () => {
  const render = () =>
    renderToStaticMarkup(createElement(ModelAvailabilityHint, { empty: true }));
  for (const { value: category } of categoryOptions) {
    availability = { category, loading: false, failed: false };
    assert.ok(render().includes('#/models/catalog?category=' + category));
  }
  admin = false;
  assert.ok(!render().includes('/models/catalog'));
  admin = true;
  availability.failed = true;
  assert.ok(!render().includes('/models/catalog'));
});

test('deployment and accessible-model empty states resolve missing clusters and workers before the catalog', () => {
  const deploy = mock.fn();
  function EmptyState(props: any) {
    return useNoResourceResult({
      iconType: 'model',
      title: '',
      defaultContent: {
        subTitle: '',
        noFoundText: '',
        buttonText: 'Deploy',
        onClick: deploy
      },
      ...props
    }).noResourceResult;
  }
  for (const noClusters of [true, false]) {
    renderToStaticMarkup(
      createElement(EmptyState, { noClusters, noWorkers: !noClusters })
    );
    button.onClick();
    assert.deepEqual(setCluster.mock.calls.at(-1).arguments, [
      { firstAddCluster: noClusters, firstAddWorker: !noClusters }
    ]);
    assert.deepEqual(navigate.mock.calls.at(-1).arguments, [
      '/resources/clusters/list'
    ]);
    assert.equal(deploy.mock.callCount(), 0);
  }
  renderToStaticMarkup(createElement(EmptyState, {}));
  button.onClick();
  assert.equal(deploy.mock.callCount(), 1);
});
