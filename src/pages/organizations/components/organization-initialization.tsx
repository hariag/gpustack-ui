import { FormDrawer, ModalFooter } from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import { Alert, Button, Flex, Form, Input, Select, Typography } from 'antd';
import { useCallback, useEffect, useRef, useState } from 'react';
import { organizationMessage } from '../config/messages';
import {
  createInitializationClient,
  InitializationError,
  validOrganizationName,
  type InitializationFields
} from '../services/initialization';

const client = createInitializationClient((...args) => fetch(...args));
type Page = Awaited<ReturnType<typeof client.candidates>>;

export default function OrganizationInitialization({
  actorId,
  refresh
}: {
  actorId: number;
  refresh: () => void;
}) {
  const intl = useIntl();
  const msg = (key: string) => organizationMessage(intl, 'initialize.' + key);
  const [form] = Form.useForm<InitializationFields>();
  const [page, setPage] = useState<Page>();
  const [query, setQuery] = useState('');
  const [resultsQuery, setResultsQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [supported, setSupported] = useState(false);
  const [busy, setBusy] = useState(false);
  const [looking, setLooking] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [feedback, setFeedback] = useState<
    'conflict' | 'invalid' | 'uncertain' | 'unavailable' | 'lookupFailed'
  >();
  const [created, setCreated] =
    useState<Awaited<ReturnType<typeof client.create>>>();
  const mounted = useRef(false);
  const lookup = useRef<AbortController>();
  const submission = useRef<AbortController>();

  useEffect(() => {
    mounted.current = true;
    const check = new AbortController();
    const probe = async () => {
      await client.requireActor(actorId, check.signal);
      await client.candidates('', 0, check.signal);
      check.signal.throwIfAborted();
      setSupported(true);
    };
    void probe().catch(() => {});
    return () => {
      mounted.current = false;
      check.abort();
      lookup.current?.abort();
      submission.current?.abort();
    };
  }, [actorId]);

  const search = useCallback(
    async (value: string, after = 0) => {
      lookup.current?.abort();
      const controller = new AbortController();
      lookup.current = controller;
      setPage(undefined);
      setLooking(true);
      setFeedback(undefined);
      form.setFieldValue('initial_owner_id', undefined);
      try {
        const next = await client.candidates(value, after, controller.signal);
        controller.signal.throwIfAborted();
        setResultsQuery(value);
        setPage(next);
      } catch (error) {
        if (controller.signal.aborted) return;
        if (
          error instanceof InitializationError &&
          [401, 403, 404].includes(error.status)
        ) {
          setSupported(false);
          setOpen(false);
          setFeedback('unavailable');
        } else {
          setFeedback('lookupFailed');
        }
      } finally {
        if (lookup.current === controller && !controller.signal.aborted) {
          lookup.current = undefined;
          setLooking(false);
        }
      }
    },
    [form]
  );

  async function submit(fields: InitializationFields) {
    if (
      blocked ||
      submission.current ||
      looking ||
      lookup.current ||
      !page?.items.some((row) => row.id === fields.initial_owner_id)
    )
      return;
    const controller = new AbortController();
    submission.current = controller;
    setBusy(true);
    setFeedback(undefined);
    let posted = false;
    try {
      await client.requireActor(actorId, controller.signal);
      controller.signal.throwIfAborted();
      posted = true;
      const result = await client.create(fields, controller.signal);
      setCreated(result);
      setOpen(false);
      refresh();
    } catch (error) {
      if (!mounted.current || controller.signal.aborted) return;
      const status = error instanceof InitializationError ? error.status : 0;
      if ([401, 403, 404].includes(status)) {
        setSupported(false);
        setOpen(false);
        setFeedback('unavailable');
      } else if (status === 409) {
        form.setFieldValue('initial_owner_id', undefined);
        setPage(undefined);
        setFeedback('conflict');
      } else if (status === 422) {
        setFeedback('invalid');
      } else if (!posted) {
        setFeedback('lookupFailed');
      } else {
        setBlocked(true);
        setFeedback('uncertain');
      }
    } finally {
      if (submission.current === controller) {
        submission.current = undefined;
        if (mounted.current && !controller.signal.aborted) setBusy(false);
      }
    }
  }

  const close = () => {
    if (submission.current) return;
    lookup.current?.abort();
    lookup.current = undefined;
    setLooking(false);
    setOpen(false);
    if (!blocked) setFeedback(undefined);
  };

  return (
    <>
      {supported && (
        <Button
          type="primary"
          disabled={blocked}
          onClick={() => {
            setCreated(undefined);
            form.resetFields();
            setQuery('');
            setOpen(true);
            void search('');
          }}
        >
          {msg('title')}
        </Button>
      )}
      {!open && feedback && (
        <Alert type="warning" showIcon title={msg(feedback)} />
      )}
      {created && (
        <Alert
          type="success"
          showIcon
          closable
          onClose={() => setCreated(undefined)}
          title={msg('success')}
          description={
            <>
              {created.name} &middot; {created.owner.label}
            </>
          }
        />
      )}
      {open && (
        <FormDrawer
          title={msg('title')}
          open
          loading={busy}
          width={600}
          onCancel={close}
          footer={
            <ModalFooter
              loading={busy}
              onCancel={close}
              onOk={() => {
                if (!blocked && !submission.current && !looking) form.submit();
              }}
              okText={msg('title')}
              okBtnProps={{
                disabled: blocked || looking || !page?.items.length
              }}
              cancelBtnProps={{ disabled: busy }}
            />
          }
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={submit}
            disabled={busy || blocked}
          >
            <Flex vertical gap="middle">
              <Typography.Paragraph>{msg('note')}</Typography.Paragraph>
              {feedback && (
                <Alert type="warning" showIcon title={msg(feedback)} />
              )}
              <Form.Item
                name="name"
                label={msg('name')}
                rules={[
                  { required: true, message: msg('slug') },
                  {
                    validator: (_, value) =>
                      validOrganizationName(value)
                        ? Promise.resolve()
                        : Promise.reject(new Error(msg('slug')))
                  }
                ]}
              >
                <Input maxLength={63} />
              </Form.Item>
              <Form.Item name="display_name" label={msg('displayName')}>
                <Input maxLength={100} />
              </Form.Item>
              <Form.Item name="description" label={msg('description')}>
                <Input.TextArea maxLength={1000} rows={3} />
              </Form.Item>
              <Flex align="center" gap="small" wrap="wrap">
                <Input.Search
                  aria-label={msg('search')}
                  placeholder={msg('search')}
                  enterButton={msg('searchAction')}
                  maxLength={96}
                  onSearch={(value) => void search(value)}
                  value={query}
                  onChange={(event) => {
                    const value = event.target.value;
                    setQuery(value);
                    lookup.current?.abort();
                    lookup.current = undefined;
                    setLooking(false);
                    setPage(undefined);
                    setFeedback(undefined);
                    form.setFieldValue('initial_owner_id', undefined);
                  }}
                />
                {page?.after !== null && page?.after !== undefined && (
                  <Button
                    onClick={() => void search(resultsQuery, page.after ?? 0)}
                  >
                    {msg('more')}
                  </Button>
                )}
              </Flex>
              <Form.Item
                name="initial_owner_id"
                label={msg('owner')}
                rules={[{ required: true, message: msg('choose') }]}
              >
                <Select
                  loading={looking}
                  disabled={busy || blocked || looking || !page?.items.length}
                  placeholder={msg('choose')}
                  options={page?.items.map((row) => ({
                    value: row.id,
                    label: row.label
                  }))}
                />
              </Form.Item>
              {page?.items.length === 0 && (
                <Typography.Text type="secondary">
                  {msg('none')}
                </Typography.Text>
              )}
            </Flex>
          </Form>
        </FormDrawer>
      )}
    </>
  );
}
