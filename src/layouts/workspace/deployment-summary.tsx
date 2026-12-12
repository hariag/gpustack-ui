import { getNativeManagementFetch } from '@/utils/install-fetch';
import { useIntl } from '@umijs/max';
import { Alert, Button, Card, Flex, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { readDeploymentSummary } from './deployment-summary-contract';

type Rows = Awaited<ReturnType<typeof readDeploymentSummary>>;
type Result =
  | { kind: 'loading' }
  | { kind: 'error' }
  | { kind: 'ready'; rows: Rows };

export default function WorkspaceDeploymentSummary({
  organizationId
}: {
  organizationId: number;
}) {
  const intl = useIntl();
  const t = (key: string) => intl.formatMessage({ id: `workspace.${key}` });
  const [result, setResult] = useState<Result>({ kind: 'loading' });
  const [attempt, retry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    void Promise.resolve()
      .then(async () => {
        const rows = await readDeploymentSummary(
          getNativeManagementFetch(),
          { organizationId },
          controller.signal
        );
        if (!controller.signal.aborted) setResult({ kind: 'ready', rows });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ kind: 'error' });
      });
    return () => controller.abort();
  }, [organizationId, attempt]);
  const count = (value: number | null) =>
    value === null ? t('deploymentNotReported') : intl.formatNumber(value);
  const label = (key: string, value: string) =>
    intl.formatMessage(
      {
        id: `workspace.${key}`
      },
      { value }
    );

  return (
    <section
      aria-labelledby="workspace-deployment-title"
      style={{ padding: 'var(--ant-padding)' }}
    >
      <Typography.Title id="workspace-deployment-title" level={2}>
        {t('deploymentSummary')}
      </Typography.Title>
      <Typography.Paragraph>{t('deploymentSummaryNote')}</Typography.Paragraph>
      <div role="status" aria-atomic="true">
        {result.kind === 'loading'
          ? t('deploymentLoading')
          : result.kind === 'ready' && result.rows.length === 0
            ? t('deploymentEmpty')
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
                retry((n) => n + 1);
              }}
            >
              {t('retry')}
            </Button>
          }
        />
      )}
      {result.kind === 'ready' && result.rows.length > 0 && (
        <Flex
          component="ul"
          vertical
          gap="small"
          style={{ listStyle: 'none', margin: 0, padding: 0 }}
        >
          {result.rows.map((row) => (
            <li key={row.id}>
              <Card size="small">
                <Typography.Title
                  level={3}
                  style={{ marginBlockStart: 0, overflowWrap: 'anywhere' }}
                >
                  {row.name}
                </Typography.Title>
                <Flex gap="small" wrap="wrap">
                  <Typography.Text>
                    {label(
                      'deploymentBackend',
                      row.backend ?? t('deploymentNotReported')
                    )}
                  </Typography.Text>
                  <Typography.Text>
                    {label('deploymentDesired', count(row.desired))}
                  </Typography.Text>
                  <Typography.Text>
                    {label('deploymentReady', count(row.ready))}
                  </Typography.Text>
                </Flex>
              </Card>
            </li>
          ))}
        </Flex>
      )}
    </section>
  );
}
