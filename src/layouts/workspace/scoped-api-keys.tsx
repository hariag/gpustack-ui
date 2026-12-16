import { getNativeManagementFetch } from '@/utils/install-fetch';
import { SyncOutlined } from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import { Alert, Button, Card, Flex, Table, Typography } from 'antd';
import dayjs from 'dayjs';
import { useCallback, useEffect, useRef, useState } from 'react';
import { readScopedApiKeyPage, SCOPED_API_KEYS_PAGE_SIZE } from './contract';

export default function ScopedApiKeys({ id }: { id: number }) {
  const { formatMessage } = useIntl();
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
      : value
        ? dayjs(value).format('YYYY-MM-DD HH:mm')
        : '—';
  const loading = !current.rows && !current.error;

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
          <Table
            rowKey="id"
            size="middle"
            loading={loading}
            dataSource={current.rows ?? []}
            scroll={{ x: 650 }}
            columns={[
              {
                title: label('common.table.name'),
                dataIndex: 'name',
                ellipsis: true
              },
              {
                title: label('common.table.creator'),
                dataIndex: 'creator',
                ellipsis: true,
                render: (value) => value || '—'
              },
              {
                title: label('common.table.createTime'),
                dataIndex: 'createdAt',
                render: date
              },
              {
                title: label('apikeys.form.expiretime'),
                dataIndex: 'expiresAt',
                render: date
              }
            ]}
            locale={{ emptyText: loading ? null : t('emptyKeys') }}
            pagination={{
              current: current.page,
              pageSize: SCOPED_API_KEYS_PAGE_SIZE,
              total: current.total,
              showSizeChanger: false,
              hideOnSinglePage: true,
              onChange: loadPage
            }}
          />
        )}
      </Card>
    </section>
  );
}
