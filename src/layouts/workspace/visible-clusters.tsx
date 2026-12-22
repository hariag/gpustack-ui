import { getNativeManagementFetch } from '@/utils/install-fetch';
import { useIntl } from '@umijs/max';
import { Alert, Button, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { readVisibleClusters } from './visible-clusters-contract';

type Rows = Awaited<ReturnType<typeof readVisibleClusters>>;
type Result =
  | { kind: 'loading' }
  | { kind: 'error' }
  | { kind: 'ready'; clusters: Rows };

export default function WorkspaceVisibleClusters({
  principalId
}: {
  principalId: number;
}) {
  const intl = useIntl();
  const t = (key: string) => intl.formatMessage({ id: `workspace.${key}` });
  const [result, setResult] = useState<Result>({ kind: 'loading' });
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    // Do not dispatch on the throwaway mount exercised by React StrictMode.
    void Promise.resolve()
      .then(async () => {
        const clusters = await readVisibleClusters(
          getNativeManagementFetch(),
          principalId,
          controller.signal
        );
        if (!controller.signal.aborted) setResult({ kind: 'ready', clusters });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ kind: 'error' });
      });
    return () => controller.abort();
  }, [principalId, retry]);

  return (
    <section
      aria-labelledby="workspace-clusters-title"
      style={{ padding: 'var(--ant-padding)' }}
    >
      <Typography.Title id="workspace-clusters-title" level={2}>
        {t('visibleClusters')}
      </Typography.Title>
      <Typography.Paragraph>{t('visibleClustersNote')}</Typography.Paragraph>
      <div role="status" aria-atomic="true">
        {result.kind === 'loading'
          ? t('loadingClusters')
          : result.kind === 'ready' && result.clusters.length === 0
            ? t('emptyClusters')
            : null}
      </div>
      {result.kind === 'error' && (
        <Alert
          type="error"
          showIcon
          title={t('unavailable')}
          action={
            <Button
              onClick={() => {
                setResult({ kind: 'loading' });
                setRetry((value) => value + 1);
              }}
            >
              {t('retry')}
            </Button>
          }
        />
      )}
      {result.kind === 'ready' && result.clusters.length > 0 && (
        <ul>
          {result.clusters.map((cluster) => (
            <li style={{ overflowWrap: 'anywhere' }} key={cluster.id}>
              {cluster.name}{' '}
              <Typography.Text type="secondary">
                · {t(cluster.relation)}
              </Typography.Text>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
