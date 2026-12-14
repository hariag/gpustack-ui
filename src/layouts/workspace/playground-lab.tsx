import {
  Alert,
  Button,
  Card,
  Flex,
  Form,
  Input,
  Select,
  Typography
} from 'antd';
import { useLayoutEffect, useRef, useState } from 'react';
import {
  WorkspacePlaygroundLabError,
  createWorkspacePlaygroundLab,
  type LabAuthority,
  type LabCompletion,
  type LabModel,
  type LabResult,
  type LabSubmissionStatus,
  type LabTransport
} from './playground-lab-contract';
import type { PlaygroundEntry } from './playground-lab-entry';

type Translate = (key: string, values?: Record<string, number>) => string;
type Fields = { model: string; prompt: string };
type Phase = 'initial' | 'load' | 'ready' | 'send' | 'denied' | 'error';
type View = {
  phase: Phase;
  models: LabModel[];
  answer?: LabResult<LabCompletion>;
  partial?: LabResult<string>;
  recovery?: LabSubmissionStatus | 'checking' | 'unavailable' | 'storage';
};

const initial: View = { phase: 'initial', models: [] };

function PlaygroundLabSession({
  authority,
  t,
  transport,
  entry
}: {
  authority: LabAuthority;
  t: Translate;
  transport: LabTransport;
  entry: PlaygroundEntry;
}) {
  const [lab] = useState(() =>
    createWorkspacePlaygroundLab({ entry, transport })
  );
  const recoveryEnabled = entry === 'dedicated-recovery';
  const [form] = Form.useForm<Fields>();
  const [view, setView] = useState<View>(initial);
  const busy = useRef(false);
  const generation = useRef(0);

  useLayoutEffect(() => {
    return () => {
      generation.current += 1;
      busy.current = false;
      lab.enter(null);
    };
  }, [lab]);

  function begin() {
    if (busy.current || view.phase === 'denied') return undefined;
    busy.current = true;
    const ticket = ++generation.current;
    lab.enter(authority);
    return ticket;
  }

  function end(ticket: number) {
    if (generation.current === ticket) busy.current = false;
  }

  function fail(ticket: number, error: unknown) {
    if (generation.current !== ticket) return;
    const denied =
      error instanceof WorkspacePlaygroundLabError && error.reason === 'denied';
    form.setFieldValue('model', undefined);
    const storage =
      error instanceof WorkspacePlaygroundLabError &&
      error.reason === 'storage';
    setView({
      phase: denied ? 'denied' : 'error',
      models: [],
      recovery: storage ? 'storage' : undefined
    });
  }

  async function loadModels() {
    const ticket = begin();
    if (ticket === undefined) return;
    form.setFieldValue('model', undefined);
    setView({ phase: 'load', models: [] });
    try {
      const result = await lab.models();
      if (generation.current === ticket && lab.isCurrent(result)) {
        setView({ phase: 'ready', models: result.value });
      }
    } catch (error) {
      fail(ticket, error);
    } finally {
      end(ticket);
    }
  }

  async function send({ model, prompt }: Fields) {
    if (
      view.phase !== 'ready' ||
      !view.models.some((item) => item.id === model)
    )
      return;
    const ticket = begin();
    if (ticket === undefined) return;
    setView({ phase: 'send', models: view.models });
    try {
      const answer = await lab.chat(model, prompt, (delta) => {
        if (generation.current !== ticket || !lab.isCurrent(delta)) return;
        setView((latest) => {
          if (
            generation.current !== ticket ||
            !lab.isCurrent(delta) ||
            latest.phase !== 'send'
          )
            return latest;
          return {
            ...latest,
            partial: {
              lease: delta.lease,
              value: (latest.partial?.value ?? '') + delta.value
            }
          };
        });
      });
      if (generation.current === ticket && lab.isCurrent(answer)) {
        setView({ phase: 'ready', models: view.models, answer });
      }
    } catch (error) {
      fail(ticket, error);
    } finally {
      end(ticket);
    }
  }

  async function checkSubmission() {
    if (!recoveryEnabled) return;
    const ticket = begin();
    if (ticket === undefined) return;
    setView((previous) => ({ ...previous, recovery: 'checking' }));
    try {
      const status = await lab.status();
      if (generation.current === ticket && lab.isCurrent(status)) {
        setView((previous) => ({ ...previous, recovery: status.value }));
      }
    } catch (error) {
      if (generation.current !== ticket) return;
      if (
        error instanceof WorkspacePlaygroundLabError &&
        error.reason === 'denied'
      ) {
        fail(ticket, error);
        return;
      }
      setView((previous) => ({ ...previous, recovery: 'unavailable' }));
    } finally {
      end(ticket);
    }
  }

  function cancelWait() {
    generation.current++;
    busy.current = false;
    lab.enter(null);
    form.setFieldValue('model', undefined);
    setView(initial);
  }

  const partial =
    view.partial && lab.isCurrent(view.partial)
      ? view.partial.value
      : undefined;
  const checking = view.recovery === 'checking';
  const waiting = view.phase === 'load' || view.phase === 'send' || checking;
  const canSend = !waiting && view.phase === 'ready' && view.models.length > 0;
  const answer =
    view.answer && lab.isCurrent(view.answer) ? view.answer.value : undefined;

  return (
    <Card data-workspace-playground-lab>
      <Typography.Title level={2} tabIndex={-1}>
        {t('playgroundLabTitle')}
      </Typography.Title>
      <Typography.Paragraph type="secondary">
        {t('playgroundLabAbout')}
      </Typography.Paragraph>
      <Flex vertical gap="middle">
        <Flex gap="small" wrap="wrap">
          <Button
            onClick={loadModels}
            disabled={waiting || view.phase === 'denied'}
            loading={view.phase === 'load'}
          >
            {t('playgroundLabModels')}
          </Button>
          {recoveryEnabled && (
            <Button
              onClick={checkSubmission}
              aria-label={t('playgroundLabCheckSubmission')}
              aria-busy={checking}
              loading={checking}
              disabled={waiting || view.phase === 'denied' || Boolean(answer)}
            >
              {t('playgroundLabCheckSubmission')}
            </Button>
          )}
          {waiting && (
            <Button onClick={cancelWait}>
              {t(
                recoveryEnabled
                  ? 'playgroundLabStopWaiting'
                  : 'playgroundLabCancel'
              )}
            </Button>
          )}
        </Flex>
        {recoveryEnabled && (
          <Typography.Text type="secondary">
            {t('playgroundLabRecoveryAbout')}
          </Typography.Text>
        )}
        <div>
          {view.recovery === 'checking' && (
            <span role="status">{t('playgroundLabCheckingSubmission')}</span>
          )}
          {view.recovery === 'engine_confirmed' && (
            <Alert
              type="info"
              showIcon
              title={t('playgroundLabEngineConfirmed')}
            />
          )}
          {view.recovery === 'execution_unconfirmed' && (
            <Alert
              type="warning"
              showIcon
              title={t('playgroundLabUnconfirmed')}
            />
          )}
          {view.recovery === 'missing' && (
            <Alert
              type="info"
              showIcon
              title={t('playgroundLabNoSubmission')}
            />
          )}
          {view.recovery === 'unavailable' && (
            <Alert
              type="warning"
              showIcon
              title={t('playgroundLabStatusUnavailable')}
            />
          )}
          {view.recovery === 'storage' && (
            <Alert
              type="error"
              showIcon
              title={t('playgroundLabStorageUnavailable')}
            />
          )}
        </div>
        {view.phase === 'denied' && (
          <Alert type="warning" showIcon title={t('playgroundLabDenied')} />
        )}
        {view.phase === 'error' && view.recovery !== 'storage' && (
          <Alert type="error" showIcon title={t('playgroundLabUnavailable')} />
        )}
        {view.phase === 'ready' && view.models.length === 0 && (
          <Alert type="info" showIcon title={t('playgroundLabEmpty')} />
        )}
        <Form<Fields>
          form={form}
          layout="vertical"
          onFinish={send}
          disabled={!canSend}
        >
          <Form.Item
            name="model"
            label={t('playgroundLabModel')}
            rules={[
              { required: true, message: t('playgroundLabModelRequired') }
            ]}
          >
            <Select
              options={view.models.map((model) => ({
                value: model.id,
                label: model.label
              }))}
            />
          </Form.Item>
          <Form.Item
            name="prompt"
            label={t('playgroundLabPrompt')}
            rules={[
              {
                required: true,
                whitespace: true,
                message: t('playgroundLabPromptRequired')
              }
            ]}
          >
            <Input.TextArea maxLength={4096} rows={4} />
          </Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            disabled={!canSend}
            loading={view.phase === 'send'}
          >
            {t(
              recoveryEnabled
                ? 'playgroundLabNewSubmission'
                : 'playgroundLabSend'
            )}
          </Button>
        </Form>
        {partial && (
          <section
            aria-label={t('playgroundLabSending')}
            aria-busy="true"
            data-workspace-playground-partial
          >
            <Typography.Paragraph
              style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}
            >
              {partial}
            </Typography.Paragraph>
          </section>
        )}
        <div aria-live="polite" aria-atomic="true">
          {answer && (
            <section aria-label={t('playgroundLabAnswer')}>
              <Typography.Paragraph
                style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}
              >
                {answer.text}
              </Typography.Paragraph>
              <Typography.Text type="secondary">
                {t('playgroundLabUsage', {
                  input: answer.inputTokens,
                  output: answer.outputTokens
                })}
              </Typography.Text>
            </section>
          )}
          {view.phase === 'send' && t('playgroundLabSending')}
        </div>
      </Flex>
    </Card>
  );
}

export default function WorkspacePlaygroundLabPanel({
  authority,
  t,
  transport,
  entry
}: {
  authority: LabAuthority;
  t: Translate;
  transport: LabTransport;
  entry: PlaygroundEntry;
}) {
  return (
    <PlaygroundLabSession
      key={`${entry}:${authority.actorId}:${authority.sessionEpoch}:${authority.organizationId}`}
      authority={authority}
      t={t}
      transport={transport}
      entry={entry}
    />
  );
}
