import { getNativeManagementFetch } from '@/utils/install-fetch';
import { useIntl } from '@umijs/max';
import { Alert, Button, Typography } from 'antd';
import { useEffect, useState } from 'react';
import { readWorkspaceModels } from './my-models-contract';

type Rows = Awaited<ReturnType<typeof readWorkspaceModels>>;
type Result =
  | { kind: 'loading' }
  | { kind: 'error' }
  | { kind: 'ready'; models: Rows };

export default function WorkspaceMyModels({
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
        const models = await readWorkspaceModels(
          getNativeManagementFetch(),
          principalId,
          controller.signal
        );
        if (!controller.signal.aborted) setResult({ kind: 'ready', models });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ kind: 'error' });
      });
    return () => controller.abort();
  }, [principalId, retry]);

  return (
    <section
      aria-labelledby="workspace-models-title"
      style={{ padding: 'var(--ant-padding)' }}
    >
      <Typography.Title id="workspace-models-title" level={2}>
        {t('myModels')}
      </Typography.Title>
      <Typography.Paragraph>{t('myModelsNote')}</Typography.Paragraph>
      <div role="status" aria-atomic="true">
        {result.kind === 'loading'
          ? t('loadingModels')
          : result.kind === 'ready' && result.models.length === 0
            ? t('emptyModels')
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
      {result.kind === 'ready' && result.models.length > 0 && (
        <ul>
          {result.models.map((model) => (
            <li style={{ overflowWrap: 'anywhere' }} key={model.id}>
              {model.name}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
