import { PaginationKey } from '@/config/settings';
import { getNativeManagementFetch } from '@/utils/install-fetch';
import {
  AutoTooltip,
  NoResult,
  Table as SealTable,
  type TableColumnProps
} from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import {
  Alert,
  Button,
  Flex,
  Grid,
  Pagination,
  Statistic,
  Tabs,
  Typography
} from 'antd';
import { useCallback, useEffect, useRef, useState } from 'react';
import WorkspaceSelfUsage from './self-usage';
import { selfUsageDates } from './self-usage-contract';
import {
  readWorkspaceUsagePage,
  USAGE_PAGE_SIZE,
  type WorkspaceUsageMode
} from './usage-ledger-contract';

function Ledger({ scope, mode }: { scope: number; mode: WorkspaceUsageMode }) {
  const intl = useIntl();
  const t = (id: string) =>
    intl.formatMessage({ id: `workspace.ledger.${id}` });
  const screens = Grid.useBreakpoint();
  const [dates] = useState(selfUsageDates);
  const [state, setState] = useState<{
    page: number;
    result?: Awaited<ReturnType<typeof readWorkspaceUsagePage>>;
    error?: boolean;
  }>({ page: 1 });
  const request = useRef<AbortController>();
  const load = useCallback(
    async (page: number) => {
      request.current?.abort();
      const active = new AbortController();
      request.current = active;
      setState({ page });
      try {
        const result = await readWorkspaceUsagePage(
          getNativeManagementFetch(),
          mode,
          scope,
          dates,
          page,
          active.signal
        );
        if (request.current === active && !active.signal.aborted)
          setState({ page, result });
      } catch {
        if (request.current === active && !active.signal.aborted)
          setState({ page, error: true });
      }
    },
    [scope, mode, dates]
  );
  useEffect(() => {
    void load(1);
    return () => request.current?.abort();
  }, [load]);
  const data = state.result;
  const busy = !data && !state.error;
  const columns: TableColumnProps[] = [
    {
      title: t('time'),
      key: 'time',
      dataIndex: 'time',
      hideable: false,
      minWidth: 166,
      render: (time) =>
        intl.formatDate(time, {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        })
    },
    {
      title: t('model'),
      key: 'model',
      dataIndex: 'model',
      minWidth: 152,
      render: (name) => (
        <AutoTooltip ghost title={name}>
          {name}
        </AutoTooltip>
      )
    },
    { title: t('status'), key: 'code', dataIndex: 'code', minWidth: 83 },
    {
      title: t('tokens'),
      key: 'tokens',
      dataIndex: 'tokens',
      minWidth: 104,
      render: (value) => intl.formatNumber(value)
    },
    {
      title: t('images'),
      key: 'images',
      dataIndex: 'images',
      minWidth: 86,
      render: (value) => intl.formatNumber(value)
    }
  ];
  return (
    <Flex vertical gap="middle" aria-busy={busy}>
      <Typography.Paragraph type="secondary">
        {t(mode === 'organization' ? 'orgNote' : 'mineNote')}
      </Typography.Paragraph>
      <Typography.Text type="secondary">
        {intl.formatMessage(
          { id: 'workspace.selfUsageDates' },
          { start: dates.start_date, end: dates.end_date }
        )}
      </Typography.Text>
      <Flex>
        <Button loading={busy} onClick={() => void load(state.page)}>
          {t('refresh')}
        </Button>
      </Flex>
      {state.error ? (
        <Alert
          type="error"
          showIcon
          title={t('unavailable')}
          action={
            <Button onClick={() => void load(state.page)}>{t('retry')}</Button>
          }
        />
      ) : (
        <>
          {data && (
            <Flex gap="large" wrap="wrap">
              <Statistic title={t('requests')} value={data.requests} />
              <Statistic title={t('tokens')} value={data.tokens} />
              <Statistic title={t('images')} value={data.images} />
            </Flex>
          )}
          {data && !data.rows.length ? (
            <NoResult
              loading={false}
              loadend
              dataSource={[]}
              title={t('empty')}
            />
          ) : (
            <SealTable
              columns={columns}
              dataSource={data?.rows ?? []}
              rowKey="id"
              tableName={
                mode === 'mine'
                  ? PaginationKey.WorkspaceUsageRequests
                  : PaginationKey.WorkspaceUsageDetails
              }
              loading={busy}
              loadend={!busy}
              scroll={{ x: true }}
            />
          )}
          {data && data.total > USAGE_PAGE_SIZE && (
            <Pagination
              simple={screens.sm === false}
              current={state.page}
              pageSize={USAGE_PAGE_SIZE}
              total={data.total}
              showSizeChanger={false}
              onChange={load}
            />
          )}
        </>
      )}
    </Flex>
  );
}
export default function WorkspaceUsage({
  scope,
  organization
}: {
  scope: number;
  organization: boolean;
}) {
  const { formatMessage } = useIntl();
  const t = (id: string) => formatMessage({ id: `workspace.ledger.${id}` });
  return (
    <section style={{ padding: 'var(--ant-padding)' }} aria-label={t('usage')}>
      <Tabs
        destroyOnHidden
        items={[
          {
            key: 'overview',
            label: t('overview'),
            children: <WorkspaceSelfUsage principalId={scope} />
          },
          {
            key: 'mine',
            label: t('mine'),
            children: <Ledger key={`${scope}:mine`} mode="mine" scope={scope} />
          },
          ...(organization
            ? [
                {
                  key: 'org',
                  label: t('organization'),
                  children: (
                    <Ledger
                      key={`${scope}:organization`}
                      mode="organization"
                      scope={scope}
                    />
                  )
                }
              ]
            : [])
        ]}
      />
    </section>
  );
}
