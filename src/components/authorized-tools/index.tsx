import { SearchOutlined } from '@ant-design/icons';
import { BaseSelect, ModalFooter, ScrollerModal } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Alert, Button, Flex, Input, Spin, Tooltip, Typography } from 'antd';
import { useEffect, useRef, useState } from 'react';
import { availableTools, callSearch } from './api';
import {
  sameGrant,
  suggestedQuery,
  toolQuery,
  type Grant,
  type SearchResult,
  type SearchSource
} from './protocol';

type Props = {
  source: SearchSource;
  disabled?: boolean;
  pending?: { grant: Grant; args: string };
  onAttach: (result: SearchResult) => string | undefined;
  onPropose?: (grant: Grant) => void;
};

type Step = 'loading' | 'failed' | 'edit' | 'review' | 'calling' | 'result';

export default function AuthorizedTools({
  source,
  disabled,
  pending,
  onAttach,
  onPropose
}: Props) {
  const intl = useIntl();
  const t = (id: string) => intl.formatMessage({ id: 'authorizedTools.' + id });
  const m = (id: string) => intl.formatMessage({ id: 'gateway.mcp.' + id });
  const [step, setStep] = useState<Step>();
  const [tools, setTools] = useState<Grant[]>([]);
  const [slug, setSlug] = useState<string>();
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<SearchResult>();
  const [error, setError] = useState('');
  const active = useRef<AbortController>();
  const grant = tools.find((item) => item.slug === slug);
  const offline = grant?.network === 'offline';
  const valid = toolQuery(grant, query);
  const editing = step === 'edit';
  const calling = step === 'calling';
  const ready = step === 'result';
  const label = t(pending ? 'review' : 'title');
  const close = () => {
    active.current?.abort();
    active.current = undefined;
    setStep(undefined);
    setTools([]);
    setSlug(undefined);
    setQuery('');
    setResult(undefined);
    setError('');
  };
  useEffect(() => () => active.current?.abort(), []);
  useEffect(() => {
    if (disabled) close();
  }, [disabled]);

  const open = async () => {
    if (disabled || active.current) return;
    const controller = new AbortController();
    active.current = controller;
    setStep('loading');
    setError('');
    try {
      const list = await availableTools(controller.signal);
      if (controller.signal.aborted) return;
      const allowed = pending
        ? list.filter((item) => sameGrant(item, pending.grant))
        : list;
      setTools(allowed);
      if (allowed.length && pending) {
        setSlug(pending.grant.slug);
        setQuery(suggestedQuery(pending.args));
      }
      setStep('edit');
    } catch {
      if (!controller.signal.aborted) setStep('failed');
    } finally {
      if (active.current === controller) active.current = undefined;
    }
  };

  const next = async () => {
    if (disabled || active.current || !grant || !valid) return;
    setError('');
    if (editing) {
      setQuery(valid);
      setStep('review');
      return;
    }
    if (ready && result) {
      const message = onAttach(result);
      if (message) setError(message);
      else close();
      return;
    }
    if (step !== 'review') return;
    const controller = new AbortController();
    active.current = controller;
    setStep('calling');
    try {
      const response = await callSearch(
        grant,
        valid,
        source,
        controller.signal
      );
      if (controller.signal.aborted) return;
      setResult(response);
      setStep('result');
    } catch (reason) {
      if (controller.signal.aborted) return;
      const status = (reason as { response?: { status?: number } })?.response
        ?.status;
      const stale =
        status === 401 ||
        status === 403 ||
        status === 409 ||
        (reason instanceof Error && reason.message === 'stale-grant');
      setError(t(stale ? 'changed' : status === 429 ? 'limit' : 'failed'));
      if (stale) setTools([]);
      setStep('edit');
    } finally {
      if (active.current === controller) active.current = undefined;
    }
  };

  const ok = ready
    ? pending
      ? 'fill'
      : 'attach'
    : editing
      ? 'preview'
      : 'confirm';
  const blocked = step === 'failed' || step === 'loading' || !tools.length;
  return (
    <>
      <Tooltip title={label}>
        <Button
          type="text"
          size="small"
          icon={<SearchOutlined />}
          aria-label={label}
          disabled={disabled}
          onClick={open}
          style={{ flexShrink: 0, minWidth: 28, height: 28 }}
        >
          {source === 'playground' ? label : undefined}
        </Button>
      </Tooltip>
      {step && (
        <ScrollerModal
          open
          centered
          width={ready ? 760 : 560}
          maxContentHeight={ready ? 'min(64vh, 680px)' : 500}
          title={t('title')}
          onCancel={close}
          maskClosable={!calling}
          footer={
            <ModalFooter
              onCancel={close}
              cancelText={t(calling ? 'stop' : 'close')}
              showOkBtn={!blocked}
              loading={calling}
              okBtnProps={{ disabled: disabled || !grant || !valid }}
              okText={
                offline && (step === 'review' || calling)
                  ? m('runLocal')
                  : t(ok)
              }
              onOk={next}
              extra={
                step === 'review' && (
                  <Button onClick={() => setStep('edit')}>{t('edit')}</Button>
                )
              }
            />
          }
        >
          <Flex vertical gap={14}>
            {step === 'loading' ? (
              <Spin />
            ) : blocked ? (
              <Alert
                showIcon
                type={step === 'failed' || error ? 'error' : 'info'}
                title={
                  error ||
                  t(
                    step === 'failed'
                      ? 'loadFailed'
                      : pending
                        ? 'changed'
                        : 'empty'
                  )
                }
                action={
                  <Button size="small" onClick={open}>
                    {t('reload')}
                  </Button>
                }
              />
            ) : (
              <>
                {editing && !pending ? (
                  <BaseSelect
                    aria-label={t('service')}
                    placeholder={t('service')}
                    value={slug}
                    options={tools.map((tool) => ({
                      value: tool.slug,
                      label:
                        tool.name +
                        ' · ' +
                        m(tool.network === 'offline' ? 'offline' : 'online')
                    }))}
                    onChange={(value) => {
                      setSlug(String(value));
                      setQuery('');
                      setError('');
                    }}
                  />
                ) : (
                  <Typography.Text strong>{grant?.name}</Typography.Text>
                )}
                {grant && (
                  <Typography.Text code>
                    {grant.tool} · {m(offline ? 'offline' : 'online')}
                  </Typography.Text>
                )}
                {editing && offline && grant?.description && (
                  <Typography.Text type="secondary">
                    {grant.description}
                  </Typography.Text>
                )}
                {editing && offline && grant?.example && (
                  <Button
                    type="link"
                    onClick={() => {
                      setQuery(grant.example || '');
                      setError('');
                    }}
                  >
                    {m('fillExample')} · {grant.example}
                  </Button>
                )}
                {editing ? (
                  <>
                    {pending && (
                      <Typography.Text type="secondary">
                        {t('proposed')}
                      </Typography.Text>
                    )}
                    <Input
                      value={query}
                      disabled={!grant}
                      aria-label={
                        !grant || offline ? m('arguments') : t('query')
                      }
                      placeholder={
                        grant?.example ||
                        (!grant || offline ? m('arguments') : t('query'))
                      }
                      maxLength={256}
                      showCount
                      autoComplete="off"
                      status={query && !valid ? 'error' : undefined}
                      onChange={(event) => {
                        setQuery(event.target.value);
                        setError('');
                      }}
                    />
                    {query && !valid && (
                      <Typography.Text type="danger" role="alert">
                        {offline && grant?.slug !== 'nvidia-guides'
                          ? m('numberHint')
                          : t('invalid')}
                      </Typography.Text>
                    )}
                  </>
                ) : (
                  <Flex vertical gap={6}>
                    <Typography.Text type="secondary">
                      {offline ? m('arguments') : t('outbound')}
                    </Typography.Text>
                    <Typography.Text
                      strong
                      style={{
                        whiteSpace: 'pre-wrap',
                        overflowWrap: 'anywhere'
                      }}
                    >
                      {valid}
                    </Typography.Text>
                  </Flex>
                )}
                {ready && result ? (
                  <>
                    <Alert
                      showIcon
                      type="info"
                      title={t(pending ? 'outputHint' : 'untrusted')}
                      description={
                        source === 'assistant' ? t('restricted') : undefined
                      }
                    />
                    <div
                      tabIndex={0}
                      style={{
                        whiteSpace: 'pre-wrap',
                        overflowWrap: 'anywhere',
                        padding: '16px 20px',
                        fontSize: 14,
                        lineHeight: 1.8,
                        color: 'var(--ant-color-text-secondary)',
                        borderRadius: 'var(--ant-border-radius-lg)',
                        background: 'var(--ant-color-fill-quaternary)'
                      }}
                    >
                      {/* Style only numbered headings. No Markdown, links,
                          HTML or second truncation of the gateway response. */}
                      {result.text.split(/(^\[\d+\][^\n]*)/gm).map((part, i) =>
                        i % 2 ? (
                          <strong
                            key={i}
                            style={{
                              color: 'var(--ant-color-text)',
                              fontSize: 15
                            }}
                          >
                            {part}
                          </strong>
                        ) : (
                          part
                        )
                      )}
                    </div>
                  </>
                ) : (
                  grant && (
                    <Alert
                      showIcon
                      type={editing ? 'info' : 'warning'}
                      title={
                        offline
                          ? m('localNote')
                          : t(calling ? 'calling' : 'privacy')
                      }
                    />
                  )
                )}
                {editing && grant && onPropose && !pending && (
                  <Flex vertical gap={4} align="start">
                    <Button
                      size="small"
                      onClick={() => {
                        onPropose(grant);
                        close();
                      }}
                    >
                      {t('offer')}
                    </Button>
                    <Typography.Text type="secondary">
                      {t('offerHint')}
                    </Typography.Text>
                  </Flex>
                )}
                {error && <Alert type="error" showIcon title={error} />}
              </>
            )}
          </Flex>
        </ScrollerModal>
      )}
    </>
  );
}
