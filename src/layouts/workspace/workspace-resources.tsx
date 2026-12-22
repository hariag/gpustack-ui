import { PaginationKey } from '@/config/settings';
import { ModelStateLabelMap, ModelStateMap } from '@/pages/llmodels/config';
import { getNativeManagementFetch } from '@/utils/install-fetch';
import {
  AutoTooltip,
  NoResult,
  Table as SealTable,
  StatusDot,
  ThemeTag,
  type TableColumnProps
} from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import { Alert, Button, Flex, Grid, Pagination, Tabs, Typography } from 'antd';
import { useCallback, useEffect, useRef, useState } from 'react';
import ModelConfigReview from './model-config-review';
import {
  readWorkspaceResourcePage,
  RESOURCE_PAGE_SIZE,
  type WorkspaceResourceKind
} from './scoped-resource-contract';

const tables = {
  clusters: PaginationKey.WorkspaceVisibleClusters,
  manageableClusters: PaginationKey.WorkspaceManageableClusters,
  callableModels: PaginationKey.WorkspaceCallableModels,
  deployments: PaginationKey.WorkspaceDeployments
};
function ScopedTable({
  scope,
  kind
}: {
  scope: number;
  kind: WorkspaceResourceKind;
}) {
  const { formatMessage, formatNumber } = useIntl();
  const t = (id: string) => formatMessage({ id: `workspace.resources.${id}` });
  const { sm } = Grid.useBreakpoint();
  const [view, setView] = useState<{
    page: number;
    result?: Awaited<ReturnType<typeof readWorkspaceResourcePage>>;
    error?: boolean;
  }>({ page: 1 });
  const current = useRef<AbortController>();
  const load = useCallback(
    async (page: number) => {
      current.current?.abort();
      const request = new AbortController();
      current.current = request;
      setView({ page });
      try {
        // Under StrictMode the throwaway mount aborts before this query starts.
        await Promise.resolve();
        request.signal.throwIfAborted();
        const result = await readWorkspaceResourcePage(
          getNativeManagementFetch(),
          kind,
          scope,
          page,
          request.signal
        );
        if (current.current === request && !request.signal.aborted)
          setView({ page, result });
      } catch {
        if (current.current === request && !request.signal.aborted)
          setView({ page, error: true });
      }
    },
    [scope, kind]
  );
  useEffect(() => {
    void load(1);
    return () => current.current?.abort();
  }, [load]);
  const columns: TableColumnProps[] = [
    {
      title: t('name'),
      key: 'name',
      dataIndex: 'name',
      minWidth: 160,
      hideable: false,
      render: (name) => (
        <AutoTooltip ghost title={name}>
          {name}
        </AutoTooltip>
      )
    },
    {
      title: t('relation'),
      key: 'relation',
      dataIndex: 'relation',
      minWidth: 158,
      render: (relation) => <ThemeTag>{t(relation)}</ThemeTag>
    }
  ];
  if (kind === 'clusters' || kind === 'manageableClusters') {
    for (const count of ['workers', 'gpus'] as const)
      columns.push({
        title: formatMessage({ id: `resourceDetail.${count}` }),
        key: count,
        dataIndex: count,
        minWidth: 91,
        render: (value) =>
          typeof value === 'number'
            ? formatNumber(value)
            : formatMessage({ id: 'workspace.deploymentNotReported' })
      });
  }
  if (kind === 'deployments') {
    columns.push({
      title: formatMessage({ id: 'common.table.status' }),
      key: 'state',
      dataIndex: 'state',
      minWidth: 105,
      render: (value) =>
        value && ModelStateLabelMap[value] ? (
          <StatusDot
            statusValue={{
              status: ModelStateMap[value],
              text: formatMessage({ id: ModelStateLabelMap[value] })
            }}
          />
        ) : (
          formatMessage({ id: 'workspace.deploymentNotReported' })
        )
    });
  }
  const data = view.result;
  const loading = !data && !view.error;
  return (
    <Flex vertical gap="middle" aria-busy={loading}>
      <Typography.Paragraph type="secondary">
        {t(kind + 'Note')}
      </Typography.Paragraph>
      <Flex>
        <Button loading={loading} onClick={() => void load(view.page)}>
          {t('refresh')}
        </Button>
      </Flex>
      {view.error ? (
        <Alert
          showIcon
          type="error"
          title={t('unavailable')}
          action={
            <Button onClick={() => void load(view.page)}>{t('retry')}</Button>
          }
        />
      ) : (
        <>
          {data && !data.rows.length ? (
            <NoResult
              loading={false}
              loadend
              dataSource={[]}
              title={t('empty')}
            />
          ) : (
            <SealTable
              tableName={tables[kind]}
              rowKey="id"
              columns={columns}
              dataSource={data?.rows ?? []}
              loading={loading}
              loadend={!loading}
              scroll={{ x: true }}
            />
          )}
          {data && data.total > RESOURCE_PAGE_SIZE && (
            <Pagination
              current={view.page}
              pageSize={RESOURCE_PAGE_SIZE}
              total={data.total}
              simple={sm === false}
              showSizeChanger={false}
              onChange={load}
            />
          )}
        </>
      )}
    </Flex>
  );
}

export default function WorkspaceResources({
  scope,
  view,
  canManageClusters = false,
  canViewDeployments = false,
  modelConfigReviewActor
}: {
  scope: number;
  view: 'clusters' | 'models' | 'deployments';
  canManageClusters?: boolean;
  canViewDeployments?: boolean;
  modelConfigReviewActor?: number;
}) {
  const { formatMessage } = useIntl();
  const t = (id: string) => formatMessage({ id: `workspace.resources.${id}` });
  const [inventoryRevision, updateInventory] = useState(0);
  const tabs: WorkspaceResourceKind[] =
    view === 'clusters'
      ? canManageClusters
        ? ['clusters', 'manageableClusters']
        : ['clusters']
      : view === 'models'
        ? canViewDeployments
          ? ['callableModels', 'deployments']
          : ['callableModels']
        : ['deployments'];
  return (
    <section
      aria-label={t(view === 'models' ? 'models' : view)}
      style={{ padding: 'var(--ant-padding)' }}
    >
      <Typography.Title level={2}>
        {t(view === 'models' ? 'models' : view)}
      </Typography.Title>
      {view === 'deployments' && modelConfigReviewActor !== undefined && (
        <ModelConfigReview
          key={`${scope}:${modelConfigReviewActor}`}
          scope={scope}
          actorId={modelConfigReviewActor}
          onInventoryChange={() => updateInventory((revision) => revision + 1)}
        />
      )}
      {tabs.length === 1 ? (
        <ScopedTable
          key={`${scope}:${tabs[0]}:${inventoryRevision}`}
          scope={scope}
          kind={tabs[0]}
        />
      ) : (
        <Tabs
          destroyOnHidden
          items={tabs.map((kind) => ({
            key: kind,
            label: t(kind),
            children: (
              <ScopedTable key={`${scope}:${kind}`} scope={scope} kind={kind} />
            )
          }))}
        />
      )}
    </section>
  );
}
