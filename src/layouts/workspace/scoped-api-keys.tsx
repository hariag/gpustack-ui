import { getNativeManagementFetch } from '@/utils/install-fetch';
import { useIntl } from '@umijs/max';
import { Alert, Button, Pagination, Spin, Typography } from 'antd';
import { useCallback, useEffect, useRef, useState } from 'react';
import { readScopedApiKeyPage, SCOPED_API_KEYS_PAGE_SIZE } from './contract';

export default function ScopedApiKeys({ id }: { id: number }) {
  const { formatMessage } = useIntl();
  const t = (key: string) => formatMessage({ id: `workspace.${key}` });
  const [view, setView] = useState<{
    page: number;
    total: number;
    rows?: { id: number; name: string }[];
    error?: boolean;
  }>({ page: 1, total: 0 });
  const requestRef = useRef<AbortController>();

  const loadPage = useCallback(
    async (page: number) => {
      requestRef.current?.abort();
      const controller = new AbortController();
      requestRef.current = controller;
      setView((previous) => ({
        page,
        total: previous.error ? 0 : previous.total
      }));
      try {
        const result = await readScopedApiKeyPage(
          getNativeManagementFetch(),
          id,
          controller.signal,
          page
        );
        if (!controller.signal.aborted) setView(result);
      } catch {
        if (!controller.signal.aborted)
          setView({ page, total: 0, error: true });
      }
    },
    [id]
  );

  useEffect(() => {
    void loadPage(1);
    return () => requestRef.current?.abort();
  }, [loadPage]);

  return (
    <section
      style={{ padding: 'var(--ant-padding)' }}
      aria-busy={!view.rows && !view.error}
    >
      <Typography.Title level={2}>{t('keys')}</Typography.Title>
      <Typography.Paragraph>{t('readOnly')}</Typography.Paragraph>
      {view.error ? (
        <Alert
          type="error"
          showIcon
          title={t('unavailable')}
          action={
            <Button onClick={() => loadPage(view.page)}>{t('retry')}</Button>
          }
        />
      ) : !view.rows ? (
        <div role="status">
          <Spin aria-label={t('keys')} />
        </div>
      ) : view.rows.length ? (
        <ul>
          {view.rows.map((key) => (
            <li key={key.id}>{key.name}</li>
          ))}
        </ul>
      ) : (
        <Typography.Paragraph>{t('emptyKeys')}</Typography.Paragraph>
      )}
      {!view.error && view.total > SCOPED_API_KEYS_PAGE_SIZE && (
        <Pagination
          current={view.page}
          pageSize={SCOPED_API_KEYS_PAGE_SIZE}
          total={view.total}
          showSizeChanger={false}
          onChange={loadPage}
        />
      )}
    </section>
  );
}
