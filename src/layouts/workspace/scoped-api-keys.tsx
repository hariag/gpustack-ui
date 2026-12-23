import { PaginationKey } from '@/config/settings';
import { getNativeManagementFetch } from '@/utils/install-fetch';
import { SyncOutlined } from '@ant-design/icons';
import {
  AutoTooltip,
  NoResult,
  Table as SealTable,
  type TableColumnProps
} from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import { Alert, Button, Card, Flex, Grid, Pagination, Typography } from 'antd';
import dayjs from 'dayjs';
import { useCallback, useEffect, useRef, useState } from 'react';
import { readScopedApiKeyPage, SCOPED_API_KEYS_PAGE_SIZE } from './contract';
import KeyDescriptionAction from './key-description-action';
import OwnerAction from './owner-action';
import type { OwnerScope } from './owner-write';

export default function ScopedApiKeys({
  id,
  ownerScope
}: {
  id: number;
  ownerScope?: OwnerScope;
}) {
  const { formatMessage } = useIntl();
  const screens = Grid.useBreakpoint();
  const t = (key: string) => formatMessage({ id: `workspace.${key}` });
  const [view, setView] = useState<{
    scope?: number;
    page: number;
    total: number;
    rows?: Awaited<ReturnType<typeof readScopedApiKeyPage>>['rows'];
    error?: boolean;
  }>({ page: 1, total: 0 });
  const current = view.scope === id ? view : { page: 1, total: 0 };
  const requestRef = useRef<AbortController>();

  const loadPage = useCallback(
    async (page: number) => {
      requestRef.current?.abort();
      const controller = new AbortController();
      requestRef.current = controller;
      setView({ scope: id, page, total: 0 });
      try {
        const result = await readScopedApiKeyPage(
          getNativeManagementFetch(),
          id,
          controller.signal,
          page
        );
        if (!controller.signal.aborted) setView({ ...result, scope: id });
      } catch {
        if (!controller.signal.aborted)
          setView({ scope: id, page, total: 0, error: true });
      }
    },
    [id]
  );

  useEffect(() => {
    void loadPage(1);
    return () => requestRef.current?.abort();
  }, [loadPage]);

  const label = (id: string) => formatMessage({ id });
  const date = (value: string | null | undefined) =>
    value === null
      ? label('apikeys.form.expiration.never')
      : value && dayjs(value).isValid()
        ? dayjs(value).format('YYYY-MM-DD HH:mm')
        : '—';
  const loading = !current.rows && !current.error;
  const columns: TableColumnProps[] = [
    {
      title: label('common.table.name'),
      dataIndex: 'name',
      key: 'name',
      minWidth: 164,
      hideable: false,
      render: (name) => (
        <AutoTooltip ghost title={name}>
          {name}
        </AutoTooltip>
      )
    },
    {
      title: label('common.table.creator'),
      dataIndex: 'creator',
      key: 'creator',
      minWidth: 115,
      render: (creator) => (
        <AutoTooltip ghost title={creator || '—'}>
          {creator || '—'}
        </AutoTooltip>
      )
    },
    {
      title: label('common.table.createTime'),
      dataIndex: 'createdAt',
      key: 'createdAt',
      minWidth: 146,
      render: date
    },
    {
      title: label('apikeys.form.expiretime'),
      dataIndex: 'expiresAt',
      key: 'expiresAt',
      minWidth: 146,
      render: date
    }
  ];

  if (ownerScope?.organizationId === id)
    columns.push({
      title: t('ownerWrite.actions'),
      key: 'actions',
      dataIndex: 'actions',
      minWidth: 220,
      hideable: false,
      resizable: false,
      render: (_, row) => (
        <Flex wrap="wrap" gap="small">
          {row.description !== undefined && (
            <KeyDescriptionAction
              scope={ownerScope}
              id={row.id}
              name={row.name}
              description={row.description}
              page={current.page}
              onSettled={() => void loadPage(current.page)}
            />
          )}
          <OwnerAction
            scope={ownerScope}
            kind="revoke"
            id={row.id}
            name={row.name}
            onSettled={() => void loadPage(current.page)}
          />
        </Flex>
      )
    });

  return (
    <section
      style={{ padding: 'var(--ant-padding)' }}
      aria-busy={loading}
      aria-label={t('keys')}
    >
      <Card>
        <Flex align="center" justify="space-between" gap="small" wrap="wrap">
          <Typography.Title level={2} style={{ margin: 0 }}>
            {t('keys')}
          </Typography.Title>
          <Button
            icon={<SyncOutlined />}
            loading={loading}
            onClick={() => void loadPage(current.page)}
          >
            {label('common.button.refresh')}
          </Button>
        </Flex>
        <Typography.Paragraph type="secondary">
          {t('keysScope')}
        </Typography.Paragraph>
        {current.error ? (
          <Alert
            type="error"
            showIcon
            title={t('unavailable')}
            action={
              <Button onClick={() => void loadPage(current.page)}>
                {t('retry')}
              </Button>
            }
          />
        ) : (
          <Flex vertical gap="middle">
            {!loading && !current.rows?.length ? (
              <NoResult
                loading={false}
                loadend
                dataSource={[]}
                title={t('emptyKeys')}
              />
            ) : (
              <SealTable
                rowKey="id"
                tableName={PaginationKey.WorkspaceAPIKeys}
                columns={columns}
                dataSource={current.rows ?? []}
                loading={loading}
                loadend={!loading}
                scroll={{ x: true }}
              />
            )}
            {!loading && current.total > SCOPED_API_KEYS_PAGE_SIZE && (
              <Pagination
                simple={screens.sm === false}
                current={current.page}
                pageSize={SCOPED_API_KEYS_PAGE_SIZE}
                total={current.total}
                showSizeChanger={false}
                onChange={loadPage}
              />
            )}
          </Flex>
        )}
      </Card>
    </section>
  );
}
