import { getNativeManagementFetch } from '@/utils/install-fetch';
import { useIntl } from '@umijs/max';
import { Alert, Button, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { readSelfTokenUsage, selfUsageDates } from './self-usage-contract';

type Totals = Awaited<ReturnType<typeof readSelfTokenUsage>>;
type Result =
  | { kind: 'loading' }
  | { kind: 'error' }
  | { kind: 'ready'; totals: Totals };

export default function WorkspaceSelfUsage({
  principalId
}: {
  principalId: number;
}) {
  const intl = useIntl();
  const t = (key: string) => intl.formatMessage({ id: `workspace.${key}` });
  const [dates] = useState(() => selfUsageDates());
  const [result, setResult] = useState<Result>({ kind: 'loading' });
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    // Defer the actual request so StrictMode's disposed mount cannot dispatch.
    void Promise.resolve()
      .then(async () => {
        const totals = await readSelfTokenUsage(
          getNativeManagementFetch(),
          principalId,
          dates,
          controller.signal
        );
        if (!controller.signal.aborted) setResult({ kind: 'ready', totals });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ kind: 'error' });
      });
    return () => controller.abort();
  }, [dates, principalId, retry]);
  return (
    <section
      aria-labelledby="workspace-usage-title"
      style={{ padding: 'var(--ant-padding)' }}
    >
      <Typography.Title id="workspace-usage-title" level={2}>
        {t('selfUsage')}
      </Typography.Title>
      <Typography.Paragraph>{t('selfUsageNote')}</Typography.Paragraph>
      <Typography.Paragraph>
        {intl.formatMessage(
          { id: 'workspace.selfUsageDates' },
          {
            start: dates.start_date,
            end: dates.end_date
          }
        )}
      </Typography.Paragraph>
      <div role="status" aria-atomic="true">
        {result.kind === 'loading'
          ? t('loadingUsage')
          : result.kind === 'ready' &&
              Object.values(result.totals).every((value) => value === 0)
            ? t('emptyUsage')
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
      {result.kind === 'ready' && (
        <dl>
          {(['input', 'output', 'total'] as const).map((key) => (
            <div key={key}>
              <dt>{t(`usageToken_${key}`)}</dt>
              <dd>{intl.formatNumber(result.totals[key])}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
