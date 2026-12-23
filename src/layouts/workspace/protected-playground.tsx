import { getNativeManagementFetch } from '@/utils/install-fetch';
import { Alert, Button, Card, Flex, Input, Typography } from 'antd';
import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import {
  createProtectedClient,
  PROTECTED_PROMPT_MAX,
  ProtectedPlaygroundError,
  type ProtectedAuthority
} from './protected-playground-contract';

type Message = (key: string) => string;
const transport: typeof fetch = (path, init) =>
  getNativeManagementFetch()(path, init);

export function useProtectedCatalog(authority: ProtectedAuthority | undefined) {
  const actorId = authority?.actorId;
  const organizationId = authority?.organizationId;
  const sessionEpoch = authority?.sessionEpoch;
  const key = authority ? `${actorId}:${organizationId}:${sessionEpoch}` : '';
  const [nonce, setNonce] = useState(0);
  const [catalog, setCatalog] = useState<{
    key: string;
    nonce: number;
    model?: string;
    failed: boolean;
  }>();
  const request = useRef<AbortController>();
  const withdraw = useCallback((currentKey: string, generation: number) => {
    request.current?.abort();
    setCatalog({ key: currentKey, nonce: generation, failed: true });
  }, []);

  useLayoutEffect(() => {
    if (
      actorId === undefined ||
      organizationId === undefined ||
      sessionEpoch === undefined
    )
      return;
    const controller = new AbortController();
    request.current = controller;
    const client = createProtectedClient(transport, {
      actorId,
      organizationId,
      sessionEpoch
    });
    client.list(controller.signal).then(
      (model) => {
        if (!controller.signal.aborted)
          setCatalog({ key, nonce, model, failed: false });
      },
      () => {
        if (!controller.signal.aborted)
          setCatalog({ key, nonce, failed: true });
      }
    );
    return () => controller.abort();
  }, [actorId, organizationId, sessionEpoch, key, nonce]);

  const current =
    key && catalog?.key === key && catalog.nonce === nonce
      ? catalog
      : undefined;
  return {
    key,
    catalog: current,
    refresh: () => {
      request.current?.abort();
      setNonce((n) => n + 1);
    },
    reject: () => withdraw(key, nonce)
  };
}

export default function ProtectedPlayground({
  authority,
  model,
  t,
  onAuthorityLost
}: {
  authority: ProtectedAuthority;
  model: string;
  t: Message;
  onAuthorityLost: () => void;
}) {
  const [prompt, setPrompt] = useState('');
  const [reply, setReply] = useState<string>();
  const [error, setError] = useState<string>();
  const [waiting, setWaiting] = useState(false);
  const attempt = useRef<AbortController>();

  useLayoutEffect(() => () => attempt.current?.abort(), []);

  const send = async () => {
    if (
      attempt.current ||
      !prompt.trim() ||
      prompt.length > PROTECTED_PROMPT_MAX
    )
      return;
    const controller = new AbortController();
    attempt.current = controller;
    setWaiting(true);
    setError(undefined);
    setReply(undefined);
    try {
      const client = createProtectedClient(transport, authority);
      const answer = await client.send(model, prompt, controller.signal);
      if (!controller.signal.aborted && attempt.current === controller)
        setReply(answer);
    } catch (reason) {
      if (controller.signal.aborted || attempt.current !== controller) return;
      const status =
        reason instanceof ProtectedPlaygroundError ? reason.status : 0;
      if (status === 401 || status === 403 || status === 404) {
        setPrompt('');
        setReply(undefined);
        onAuthorityLost();
      } else {
        setError(status === 429 ? 'limited' : 'unconfirmed');
      }
    } finally {
      if (!controller.signal.aborted && attempt.current === controller) {
        attempt.current = undefined;
        setWaiting(false);
      }
    }
  };

  return (
    <Card
      size="small"
      data-workspace-playground-lab
      data-workspace-protected-playground
    >
      <Flex vertical gap="middle">
        <Typography.Title level={2}>{t('title')}</Typography.Title>
        <Alert type="info" showIcon title={t('boundary')} />
        <div>
          <Typography.Text strong>{t('model')}: </Typography.Text>
          <Typography.Text code>{model}</Typography.Text>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void send();
          }}
        >
          <Flex vertical gap="small">
            <label htmlFor="protected-review-prompt">{t('prompt')}</label>
            <Input.TextArea
              id="protected-review-prompt"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              rows={4}
              maxLength={PROTECTED_PROMPT_MAX}
              disabled={waiting}
            />
            <Flex gap="small">
              <Button
                htmlType="submit"
                type="primary"
                loading={waiting}
                disabled={waiting || !prompt.trim()}
              >
                {t('send')}
              </Button>
              {waiting && (
                <Button
                  onClick={() => {
                    attempt.current?.abort();
                    attempt.current = undefined;
                    setWaiting(false);
                    setError('unconfirmed');
                  }}
                >
                  {t('stopWaiting')}
                </Button>
              )}
            </Flex>
          </Flex>
        </form>
        {error && <Alert type="warning" showIcon title={t(error)} />}
        {reply !== undefined && (
          <section aria-live="polite">
            <Typography.Title level={3}>{t('reply')}</Typography.Title>
            <Typography.Paragraph
              style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}
            >
              {reply || t('emptyReply')}
            </Typography.Paragraph>
          </section>
        )}
      </Flex>
    </Card>
  );
}
