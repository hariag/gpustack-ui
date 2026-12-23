import { sourceOptions } from '@/pages/llmodels/config';
import { OnlineModelRepositoryFields } from '@/pages/llmodels/forms/online-source';
import { getNativeManagementFetch } from '@/utils/install-fetch';
import { FormDrawer, ModalFooter } from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import {
  Alert,
  Button,
  Flex,
  Form,
  Input,
  Pagination,
  Select,
  Typography
} from 'antd';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  createModelConfigReviewClient,
  ModelConfigReviewError,
  validModelConfigName,
  type ModelConfigBackend,
  type ModelConfigInput
} from './model-config-review-contract';
import { RESOURCE_PAGE_SIZE } from './scoped-resource-contract';

const denied = (error: unknown) =>
  error instanceof ModelConfigReviewError &&
  [401, 403, 404].includes(error.status);

type ClusterPage = Awaited<
  ReturnType<ReturnType<typeof createModelConfigReviewClient>['clusters']>
>;

export default function ModelConfigReview({
  scope,
  actorId,
  onInventoryChange
}: {
  scope: number;
  actorId: number;
  onInventoryChange: () => void;
}) {
  const { formatMessage } = useIntl();
  const onlineSources = sourceOptions.filter(
    ({ value }) => value === 'huggingface' || value === 'model_scope'
  );
  const t = (key: string) =>
    formatMessage({ id: 'workspace.modelConfigReview.' + key });
  const native = (key: string) => formatMessage({ id: 'models.form.' + key });
  const [form] = Form.useForm<ModelConfigInput>();
  const source = Form.useWatch('source', form);
  const backendChoice = Form.useWatch('backend', form);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [clusterPage, setClusterPage] = useState<ClusterPage>();
  const [backends, setBackends] = useState<ModelConfigBackend[]>();
  const [loadingClusters, setLoadingClusters] = useState(false);
  const [loadingBackends, setLoadingBackends] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<
    'conflict' | 'error' | 'invalid' | 'uncertain'
  >();
  const [saved, setSaved] = useState<string>();
  const readOp = useRef<AbortController>();
  const backendOp = useRef<AbortController>();
  const writeOp = useRef<AbortController>();

  const api = useMemo(
    () =>
      createModelConfigReviewClient(
        (...args) => getNativeManagementFetch()(...args),
        { actorId, organizationId: scope }
      ),
    [actorId, scope]
  );

  const preflight = useCallback(async () => {
    readOp.current?.abort();
    setVisible(false);
    const signal = new AbortController();
    readOp.current = signal;
    try {
      const page = await api.prepare(signal.signal);
      if (signal.signal.aborted) return;
      setClusterPage(page);
      setVisible(page.total > 0);
    } catch {
      if (!signal.signal.aborted) setVisible(false);
    }
  }, [api]);

  useEffect(() => {
    void preflight();
    return () => {
      readOp.current?.abort();
      backendOp.current?.abort();
      writeOp.current?.abort();
    };
  }, [preflight]);

  function dismiss() {
    if (writeOp.current) return;
    readOp.current?.abort();
    backendOp.current?.abort();
    setOpen(false);
    setBackends(undefined);
    setLoadingClusters(false);
    setLoadingBackends(false);
  }

  function exposeError(error: unknown) {
    if (denied(error)) {
      setOpen(false);
      setVisible(false);
      setBackends(undefined);
    } else setFeedback('error');
  }

  async function clusters(number: number) {
    readOp.current?.abort();
    backendOp.current?.abort();
    setLoadingBackends(false);
    setBackends(undefined);
    form.setFieldsValue({
      cluster_id: undefined,
      backend: undefined,
      backend_version: undefined
    });
    setClusterPage(undefined);
    setLoadingClusters(true);
    setFeedback(undefined);
    const control = new AbortController();
    readOp.current = control;
    try {
      const part = await api.clusters(number, control.signal);
      if (!control.signal.aborted) setClusterPage(part);
    } catch (error) {
      if (!control.signal.aborted) exposeError(error);
    } finally {
      if (!control.signal.aborted) setLoadingClusters(false);
    }
  }

  async function chooseCluster(id: number) {
    backendOp.current?.abort();
    setFeedback(undefined);
    setBackends(undefined);
    form.setFieldsValue({ backend: undefined, backend_version: undefined });
    const page = clusterPage;
    if (!page?.rows.some((row) => row.id === id)) {
      form.setFieldValue('cluster_id', undefined);
      return;
    }
    const control = new AbortController();
    backendOp.current = control;
    setLoadingBackends(true);
    try {
      const choices = await api.backends(id, page.page, control.signal);
      if (!control.signal.aborted) setBackends(choices);
    } catch (error) {
      if (!control.signal.aborted) exposeError(error);
    } finally {
      if (!control.signal.aborted) setLoadingBackends(false);
    }
  }

  async function save(fields: ModelConfigInput) {
    if (
      writeOp.current ||
      !clusterPage ||
      loadingClusters ||
      loadingBackends ||
      !backends?.some((value) => value.name === fields.backend)
    )
      return;
    const controller = new AbortController();
    writeOp.current = controller;
    setSaving(true);
    setFeedback(undefined);
    try {
      const outcome = await api.save(
        fields,
        clusterPage.page,
        controller.signal
      );
      if (controller.signal.aborted) return;
      setOpen(false);
      setSaved(outcome.name);
      onInventoryChange();
    } catch (error) {
      if (controller.signal.aborted) return;
      const status = error instanceof ModelConfigReviewError ? error.status : 0;
      if (denied(error)) {
        exposeError(error);
      } else if (status === 409) {
        setFeedback('conflict');
        setBackends(undefined);
        form.setFieldsValue({
          cluster_id: undefined,
          backend: undefined,
          backend_version: undefined
        });
      } else if (status === 400 || status === 422) {
        setFeedback('invalid');
      } else {
        setFeedback('uncertain');
        setOpen(false);
        setBackends(undefined);
      }
    } finally {
      if (writeOp.current === controller) writeOp.current = undefined;
      if (!controller.signal.aborted) setSaving(false);
    }
  }

  if (!visible && !saved) return null;
  const versions =
    backends?.find((item) => item.name === backendChoice)?.versions ?? [];
  return (
    <Flex vertical gap="small" style={{ marginBlockEnd: 'var(--ant-margin)' }}>
      <Typography.Text type="secondary">{t('scope')}</Typography.Text>
      {visible && (
        <Flex gap="small" wrap="wrap">
          <Button
            type="primary"
            disabled={feedback === 'uncertain' || open}
            onClick={() => {
              setOpen(true);
              setSaved(undefined);
              form.resetFields();
              form.setFieldValue('source', 'huggingface');
              void clusters(1);
            }}
          >
            {t('create')}
          </Button>
          {feedback === 'uncertain' && (
            <Button
              onClick={() => {
                setFeedback(undefined);
                onInventoryChange();
                void preflight();
              }}
            >
              {t('refresh')}
            </Button>
          )}
        </Flex>
      )}
      {!open && feedback === 'uncertain' && (
        <Alert type="warning" showIcon title={t('uncertain')} />
      )}
      {saved && (
        <Alert type="success" showIcon title={t('saved')} description={saved} />
      )}
      {open && (
        <FormDrawer
          title={t('create')}
          open
          width={640}
          loading={saving}
          onCancel={dismiss}
          footer={
            <ModalFooter
              onCancel={dismiss}
              onOk={() => form.submit()}
              loading={saving}
              cancelBtnProps={{ disabled: saving }}
              okBtnProps={{
                disabled:
                  loadingClusters || loadingBackends || !backends?.length
              }}
              okText={t('save')}
            />
          }
        >
          <Form form={form} onFinish={save} layout="vertical" disabled={saving}>
            <Flex vertical gap="middle">
              <Alert
                type="info"
                showIcon
                title={t('review')}
                description={t('noStart')}
              />
              {feedback && (
                <Alert type="warning" showIcon title={t(feedback)} />
              )}
              <Form.Item<ModelConfigInput>
                name="name"
                label={formatMessage({ id: 'common.table.name' })}
                rules={[
                  { required: true, message: t('nameRule') },
                  {
                    validator: (_, value) =>
                      validModelConfigName(value)
                        ? Promise.resolve()
                        : Promise.reject(new Error(t('nameRule')))
                  }
                ]}
              >
                <Input maxLength={63} />
              </Form.Item>
              <Form.Item<ModelConfigInput>
                name="description"
                label={formatMessage({ id: 'common.table.description' })}
              >
                <Input.TextArea maxLength={1000} rows={2} />
              </Form.Item>
              <Form.Item<ModelConfigInput>
                name="source"
                label={native('source')}
                rules={[{ required: true }]}
              >
                <Select
                  options={onlineSources}
                  onChange={() =>
                    form.setFieldsValue({
                      huggingface_repo_id: undefined,
                      model_scope_model_id: undefined
                    })
                  }
                />
              </Form.Item>
              <OnlineModelRepositoryFields source={source} />
              <Form.Item<ModelConfigInput>
                name="cluster_id"
                label={t('cluster')}
                rules={[{ required: true }]}
              >
                <Select
                  options={clusterPage?.rows.map((row) => ({
                    label: row.name,
                    value: row.id
                  }))}
                  loading={loadingClusters}
                  onChange={(id) => void chooseCluster(id)}
                />
              </Form.Item>
              {(clusterPage?.total ?? 0) > RESOURCE_PAGE_SIZE && (
                <Pagination
                  current={clusterPage?.page ?? 1}
                  simple
                  total={clusterPage?.total ?? 0}
                  pageSize={RESOURCE_PAGE_SIZE}
                  disabled={saving}
                  onChange={(number) => void clusters(number)}
                />
              )}
              {!clusterPage && !loadingClusters && (
                <Button onClick={() => void clusters(1)}>
                  {t('reloadClusters')}
                </Button>
              )}
              {backends?.length === 0 && (
                <Typography.Text type="secondary">
                  {t('noEngine')}
                </Typography.Text>
              )}
              <Form.Item<ModelConfigInput>
                name="backend"
                label={native('backend')}
                rules={[{ required: true }]}
              >
                <Select
                  loading={loadingBackends}
                  disabled={loadingBackends || !backends?.length}
                  options={backends?.map((opt) => ({
                    value: opt.name,
                    label: opt.name
                  }))}
                  onChange={() =>
                    form.setFieldValue('backend_version', undefined)
                  }
                />
              </Form.Item>
              <Form.Item<ModelConfigInput>
                name="backend_version"
                label={t('version')}
              >
                <Select
                  allowClear
                  disabled={!versions.length}
                  options={versions.map((ver) => ({ value: ver, label: ver }))}
                  placeholder={t('defaultVersion')}
                />
              </Form.Item>
            </Flex>
          </Form>
        </FormDrawer>
      )}
    </Flex>
  );
}
