import { getNativeManagementFetch } from '@/utils/install-fetch';
import { FormDrawer, ModalFooter } from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import {
  Alert,
  Button,
  Card,
  Descriptions,
  Flex,
  Form,
  Input,
  Typography
} from 'antd';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { organizationMessage } from '../config/messages';
import {
  createTokenQuotaClient,
  parseQuotaInput,
  QuotaError,
  type TokenQuota,
  type TokenQuotaScope
} from '../services/token-quota';

type State =
  | { kind: 'hidden' | 'loading' | 'error' | 'conflict' | 'uncertain' }
  | { kind: 'ready'; quota: TokenQuota; isAdmin: boolean };
type Draft = { input: string; quota: TokenQuota };
const denied = (status: number) => [401, 403, 404].includes(status);

export default function OrganizationTokenQuota({
  actorId,
  organizationId,
  view,
  label
}: TokenQuotaScope & { label: string }) {
  const intl = useIntl();
  const t = (key: string) => organizationMessage(intl, 'quota.' + key);
  const [state, setState] = useState<State>({ kind: 'loading' });
  const [draft, setDraft] = useState<Draft>();
  const [confirmation, setConfirmation] = useState<number>();
  const [busy, setBusy] = useState(false);
  const [updated, setUpdated] = useState(false);
  const read = useRef<AbortController>();
  const write = useRef<AbortController>();
  const client = useMemo(
    () =>
      createTokenQuotaClient(
        (path, init) => getNativeManagementFetch()(path, init),
        { actorId, organizationId, view }
      ),
    [actorId, organizationId, view]
  );
  const load = useCallback(async () => {
    if (write.current) return;
    read.current?.abort();
    const active = new AbortController();
    read.current = active;
    setDraft(undefined);
    setConfirmation(undefined);
    setUpdated(false);
    setState({ kind: 'loading' });
    try {
      const result = await client.read(active.signal);
      if (!active.signal.aborted) setState({ kind: 'ready', ...result });
    } catch (error) {
      if (active.signal.aborted) return;
      const status = error instanceof QuotaError ? error.status : 0;
      setState({
        kind: denied(status) ? 'hidden' : status === 409 ? 'conflict' : 'error'
      });
    }
  }, [client]);
  useEffect(() => {
    void load();
    return () => {
      read.current?.abort();
      write.current?.abort();
    };
  }, [load]);

  const close = () => {
    if (write.current) return;
    setDraft(undefined);
    setConfirmation(undefined);
  };
  const value = draft ? parseQuotaInput(draft.input) : undefined;
  const submit = async () => {
    if (
      write.current ||
      !draft ||
      value === undefined ||
      value === draft.quota.cap
    )
      return;
    if (confirmation !== value) {
      setConfirmation(value);
      return;
    }
    const active = new AbortController();
    write.current = active;
    setBusy(true);
    setUpdated(false);
    try {
      const result = await client.write(
        draft.quota.revision,
        value,
        active.signal
      );
      if (active.signal.aborted) return;
      setState({ kind: 'ready', quota: result, isAdmin: true });
      setUpdated(true);
    } catch (error) {
      if (active.signal.aborted) return;
      const status = error instanceof QuotaError ? error.status : 0;
      setState({
        kind: denied(status)
          ? 'hidden'
          : status === 409
            ? 'conflict'
            : 'uncertain'
      });
    } finally {
      write.current = undefined;
      if (!active.signal.aborted) {
        setBusy(false);
        setDraft(undefined);
        setConfirmation(undefined);
      }
    }
  };

  if (state.kind === 'hidden' || state.kind === 'loading') return null;
  const quota = state.kind === 'ready' ? state.quota : undefined;
  const num = (n: number | null) =>
    n === null ? t('unavailableValue') : intl.formatNumber(n);
  return (
    <Card aria-label={t('title')}>
      <Flex vertical gap="middle">
        <Flex align="center" gap="small" wrap="wrap" justify="space-between">
          <Typography.Title level={4} style={{ margin: 0 }}>
            {t('title')}
          </Typography.Title>
          <Flex gap="small" wrap="wrap">
            <Button disabled={busy || !!draft} onClick={() => void load()}>
              {t('refresh')}
            </Button>
            {state.kind === 'ready' &&
              state.isAdmin &&
              state.quota.revision < Number.MAX_SAFE_INTEGER && (
                <Button
                  type="primary"
                  disabled={!!draft}
                  onClick={() => {
                    setUpdated(false);
                    setDraft({
                      quota: state.quota,
                      input:
                        state.quota.cap === null ? '' : String(state.quota.cap)
                    });
                  }}
                >
                  {t('edit')}
                </Button>
              )}
          </Flex>
        </Flex>
        <Typography.Text type="secondary">{t('note')}</Typography.Text>
        {quota ? (
          <>
            {updated && <Alert type="success" showIcon title={t('updated')} />}
            {quota.cap === null && (
              <Alert type="info" showIcon title={t('unmanaged')} />
            )}
            <Descriptions column={{ xs: 1, sm: 2 }} size="small">
              <Descriptions.Item label={t('day')}>
                {quota.day}
              </Descriptions.Item>
              <Descriptions.Item label={t('daily')}>
                {num(quota.cap)}
              </Descriptions.Item>
              <Descriptions.Item label={t('settled')}>
                {num(quota.settled)}
              </Descriptions.Item>
              <Descriptions.Item label={t('hold')}>
                {num(quota.open)}
              </Descriptions.Item>
              <Descriptions.Item label={t('remaining')}>
                {num(quota.remaining)}
              </Descriptions.Item>
            </Descriptions>
            <Typography.Text type="secondary">{t('holdNote')}</Typography.Text>
          </>
        ) : (
          <Alert
            type="warning"
            showIcon
            title={t(state.kind === 'ready' ? 'error' : state.kind)}
          />
        )}
      </Flex>
      {draft && (
        <FormDrawer
          open
          title={t('edit')}
          width={580}
          loading={busy}
          onCancel={close}
          footer={
            <ModalFooter
              loading={busy}
              cancelBtnProps={{ disabled: busy }}
              onCancel={close}
              onOk={() => void submit()}
              okText={confirmation !== undefined ? t('apply') : t('review')}
              okBtnProps={{
                disabled: value === undefined || value === draft.quota.cap
              }}
            />
          }
        >
          <Form layout="vertical" disabled={busy}>
            <Flex vertical gap="middle">
              <Typography.Text strong>{label}</Typography.Text>
              <Form.Item
                label={t('daily')}
                htmlFor="organization-token-limit"
                validateStatus={
                  draft.input !== '' && value === undefined
                    ? 'error'
                    : undefined
                }
                help={
                  draft.input !== '' && value === undefined
                    ? t('invalid')
                    : t('zero')
                }
              >
                <Input
                  id="organization-token-limit"
                  inputMode="numeric"
                  maxLength={128}
                  autoComplete="off"
                  value={draft.input}
                  onChange={(event) => {
                    setConfirmation(undefined);
                    setDraft({ ...draft, input: event.target.value });
                  }}
                />
              </Form.Item>
              {confirmation !== undefined && (
                <>
                  <Alert
                    type="info"
                    showIcon
                    title={t('confirm')}
                    description={
                      <Descriptions column={1} size="small">
                        <Descriptions.Item label={t('old')}>
                          {num(draft.quota.cap)}
                        </Descriptions.Item>
                        <Descriptions.Item label={t('new')}>
                          {num(confirmation)}
                        </Descriptions.Item>
                      </Descriptions>
                    }
                  />
                  {(confirmation === 0 ||
                    (draft.quota.cap !== null &&
                      confirmation < draft.quota.cap)) && (
                    <Alert type="warning" showIcon title={t('lower')} />
                  )}
                </>
              )}
            </Flex>
          </Form>
        </FormDrawer>
      )}
    </Card>
  );
}
