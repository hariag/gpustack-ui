import { getNativeManagementFetch } from '@/utils/install-fetch';
import { FormDrawer, ModalFooter, useSubmitLock } from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import { Alert, Flex, Form, Input, Pagination, Select, Typography } from 'antd';
import { useEffect, useRef, useState } from 'react';
import {
  createGuardedOrganizationClient,
  type CreateValues,
  type OwnerPage,
  validOrganizationDisplayName,
  validOrganizationName
} from '../services/guarded-create';
import { OrganizationRequestError } from '../services/organization-client';

type Directory =
  | { kind: 'loading' | 'idle' | 'error' | 'unavailable' }
  | { kind: 'ready'; page: OwnerPage };

export default function CreateOrganization({
  actorId,
  onCancel,
  onCreated
}: {
  actorId: number;
  onCancel: () => void;
  onCreated: (organizationId: number) => void;
}) {
  const { formatMessage } = useIntl();
  const t = (key: string) =>
    formatMessage({ id: `organizations.create.${key}` });
  const [form] = Form.useForm<CreateValues>();
  const [client] = useState(() =>
    createGuardedOrganizationClient(getNativeManagementFetch(), actorId)
  );
  const { loading, guard, run, release } = useSubmitLock();
  const [directory, setDirectory] = useState<Directory>({ kind: 'loading' });
  const [search, setSearch] = useState('');
  const [owner, setOwner] = useState<number>();
  const [error, setError] = useState<
    'denied' | 'invalid' | 'conflict' | 'unconfirmed'
  >();
  const pendingRead = useRef<AbortController>();
  const pendingWrite = useRef<AbortController>();

  const invalidate = () => {
    pendingRead.current?.abort();
    client.invalidate();
    setOwner(undefined);
  };

  const read = (page: number, value: string) => {
    invalidate();
    const current = new AbortController();
    pendingRead.current = current;
    setDirectory({ kind: 'loading' });
    // Suppress StrictMode's throwaway mount before it can send a request.
    void Promise.resolve()
      .then(() => client.directory(page, value, current.signal))
      .then((page) => {
        if (pendingRead.current === current && !current.signal.aborted)
          setDirectory({ kind: 'ready', page });
      })
      .catch((failure: unknown) => {
        if (pendingRead.current !== current || current.signal.aborted) return;
        const unavailable =
          failure instanceof OrganizationRequestError &&
          [401, 403, 404].includes(failure.status);
        setDirectory({ kind: unavailable ? 'unavailable' : 'error' });
      });
  };
  useEffect(() => {
    read(1, '');
    return () => {
      pendingRead.current?.abort();
      pendingWrite.current?.abort();
      client.invalidate();
    };
  }, [client]);

  const available =
    directory.kind === 'ready' &&
    directory.page.candidates.some(({ id }) => id === owner);
  const submit = (values: CreateValues) =>
    run(async () => {
      if (
        !available ||
        owner === undefined ||
        error === 'unconfirmed' ||
        error === 'denied' ||
        error === 'conflict'
      )
        return;
      const controller = new AbortController();
      pendingWrite.current = controller;
      setError(undefined);
      try {
        const id = await client.create(values, owner, controller.signal);
        if (!controller.signal.aborted) onCreated(id);
      } catch (failure) {
        if (controller.signal.aborted) return;
        const status =
          failure instanceof OrganizationRequestError ? failure.status : 0;
        setError(
          status === 409
            ? 'conflict'
            : [401, 403, 404].includes(status)
              ? 'denied'
              : [400, 422].includes(status)
                ? 'invalid'
                : 'unconfirmed'
        );
      } finally {
        if (pendingWrite.current === controller)
          pendingWrite.current = undefined;
      }
    });

  const submitBlocked =
    !available ||
    error === 'unconfirmed' ||
    error === 'denied' ||
    error === 'conflict';
  const label = (key: string) => formatMessage({ id: `common.button.${key}` });
  const close = () => {
    if (!loading) onCancel();
  };

  return (
    <FormDrawer
      title={t('title')}
      open
      onCancel={close}
      footer={
        <ModalFooter
          okText={label('create')}
          cancelText={label('cancel')}
          onOk={() => guard(() => form.submit())}
          onCancel={close}
          loading={loading}
          okBtnProps={{ disabled: submitBlocked }}
          cancelBtnProps={{ disabled: loading }}
        />
      }
    >
      <Flex vertical gap="middle">
        <Typography.Text type="secondary">{t('about')}</Typography.Text>
        {error && <Alert type="error" showIcon title={t(error)} />}
        <Form<CreateValues>
          layout="vertical"
          form={form}
          onFinish={submit}
          onFinishFailed={release}
          disabled={loading}
          preserve={false}
          onValuesChange={() => {
            if (error === 'invalid' || error === 'conflict')
              setError(undefined);
          }}
        >
          <Form.Item
            name="name"
            label={t('name')}
            rules={[
              {
                required: true,
                validator: async (_, value) => {
                  if (!validOrganizationName(value))
                    throw new Error(t('invalidName'));
                }
              }
            ]}
          >
            <Input autoComplete="off" maxLength={63} />
          </Form.Item>
          <Form.Item
            name="display_name"
            label={t('displayName')}
            rules={[
              {
                validator: async (_, value) => {
                  if (!validOrganizationDisplayName(value))
                    throw new Error(t('invalidDisplayName'));
                }
              }
            ]}
          >
            <Input autoComplete="off" maxLength={120} />
          </Form.Item>
          <Form.Item name="description" label={t('description')}>
            <Input.TextArea
              autoSize={{ minRows: 2, maxRows: 5 }}
              maxLength={500}
              showCount
            />
          </Form.Item>
        </Form>
        <Flex vertical gap="small">
          <Typography.Text strong id="organization-create-owner-label">
            {t('owner')}
          </Typography.Text>
          <Typography.Text type="secondary">{t('ownerAbout')}</Typography.Text>
          <Input.Search
            aria-label={t('search')}
            placeholder={t('search')}
            enterButton
            value={search}
            maxLength={150}
            disabled={loading || directory.kind === 'unavailable'}
            onChange={(event) => {
              invalidate();
              setSearch(event.target.value);
              setDirectory({ kind: 'idle' });
            }}
            onSearch={(value) => read(1, value)}
          />
          {directory.kind === 'unavailable' ? (
            <Alert type="info" showIcon title={t('unavailable')} />
          ) : directory.kind === 'error' ? (
            <Alert type="error" showIcon title={t('directoryError')} />
          ) : null}
          <Select<number>
            aria-labelledby="organization-create-owner-label"
            placeholder={t('choose')}
            value={owner}
            onChange={setOwner}
            loading={directory.kind === 'loading'}
            disabled={
              loading ||
              directory.kind !== 'ready' ||
              !directory.page.candidates.length
            }
            options={
              directory.kind !== 'ready'
                ? []
                : directory.page.candidates.map(
                    ({ id, username, full_name }) => ({
                      value: id,
                      label: full_name?.trim()
                        ? `${full_name} (${username})`
                        : username
                    })
                  )
            }
          />
          {directory.kind === 'ready' && directory.page.total === 0 && (
            <Typography.Text type="secondary" role="status">
              {t('empty')}
            </Typography.Text>
          )}
          {directory.kind === 'ready' && (
            <Pagination
              size="small"
              current={directory.page.page}
              total={directory.page.total}
              pageSize={20}
              hideOnSinglePage
              showSizeChanger={false}
              disabled={loading}
              onChange={(page) => read(page, search)}
            />
          )}
        </Flex>
      </Flex>
    </FormDrawer>
  );
}
