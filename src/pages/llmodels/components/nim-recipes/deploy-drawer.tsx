import { modelNameReg } from '@/config';
import { queryClusterList } from '@/pages/cluster-management/apis';
import type { ClusterListItem } from '@/pages/cluster-management/config/types';
import { queryGpuDevicesList } from '@/pages/resources/apis';
import type { GPUDeviceItem } from '@/pages/resources/config/types';
import {
  FormDrawer,
  Input,
  ModalFooter,
  SectionTitle,
  Select,
  useAppUtils,
  useSubmitLock
} from '@tokenflash/core-ui';
import { useAccess } from '@umijs/max';
import {
  Alert,
  Button,
  Checkbox,
  Col,
  Descriptions,
  Flex,
  Form,
  Row,
  Typography
} from 'antd';
import { useEffect, useRef, useState } from 'react';
import { createModel, evaluationsModelSpec } from '../../apis';
import {
  queryExternalCatalog,
  queryExternalItem
} from '../../apis/external-catalog';
import { listRecipes, loadRecipe, publishRecipe } from '../../apis/nim-recipes';
import { categoryOptions } from '../../config/categories';
import type { FormData } from '../../config/types';
import { deploymentTarget } from '../catalog/external-catalog';
import {
  getPublicHFEndpoint,
  usePublicHFEndpoint
} from '../catalog/hf-endpoint';
import StaleDraft from '../deployment/stale-draft';
import { useDraftTenant } from '../deployment/use-draft-tenant';
import type { Plan } from './deployment';
import {
  clearDependents,
  detectEngine,
  NimError,
  recipeMatches,
  resolvePlan,
  submitPlan
} from './deployment';
import { engineName, RecipeInput, showError, useNimText } from './shared';
import type {
  DeploymentFields,
  DeployProps,
  Evaluation,
  Recipe
} from './types';

const messages = (evaluation: Evaluation) =>
  [
    evaluation.error_message,
    ...(evaluation.compatibility_messages || []),
    ...(evaluation.scheduling_messages || []),
    ...(evaluation.validation_warnings || [])
  ]
    .filter(Boolean)
    .join(' · ');

export function NimDeployDrawer(props: DeployProps) {
  return props.open ? <DeploymentForm {...props} /> : null;
}

function DeploymentForm({ image, preset, onSuccess, onCancel }: DeployProps) {
  const t = useNimText();
  const { getRuleMessage } = useAppUtils();
  const { canSeeOrgAdmin } = useAccess();
  const { orgId: scope, current: sameTenant, stale } = useDraftTenant();
  const preference = usePublicHFEndpoint();
  const [endpoint] = useState(() => preference);
  const [form] = Form.useForm<DeploymentFields>();
  const { loading, run, guard, release } = useSubmitLock();
  const [clusters, setClusters] = useState<ClusterListItem[]>([]);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [owner, setOwner] = useState(scope);
  const [images, setImages] = useState<string[]>([]);
  const [devices, setDevices] = useState<GPUDeviceItem[]>([]);
  const [devicesFailed, setDevicesFailed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [reload, setReload] = useState(0);
  const [error, setError] = useState('');
  const [reading, setReading] = useState(false);
  const [plan, setPlan] = useState<Plan>();
  const session = useRef(0);
  const source = Form.useWatch('source', form);
  const selectedImage = Form.useWatch('image', form);
  const mode = Form.useWatch('recipeMode', form);
  const clusterId = Form.useWatch('cluster_id', form);
  const engine = detectEngine(selectedImage?.trim());
  const cluster = clusters.find((c) => c.id === clusterId);
  const wrongOwner =
    scope === null &&
    owner !== null &&
    cluster?.owner_principal_id != null &&
    owner !== cluster.owner_principal_id;
  const available = recipes.filter((r) => recipeMatches(r, engine, owner));
  const suggested = image?.categories?.[0];
  const category = categoryOptions.find((c) => c.value === suggested)?.value;
  const local = source === 'local_path';
  const sources = [
    { value: 'model_scope', label: 'ModelScope' },
    { value: 'huggingface', label: 'Hugging Face' },
    { value: 'local_path', label: t('local') }
  ];
  const initial: Partial<DeploymentFields> = {
    image: image?.image,
    source: 'model_scope',
    category: image ? category : 'llm',
    replicas: 1,
    gpuIds: [],
    route: true,
    recipeMode: preset ? 'library' : 'auto',
    recipeId: preset?.id
  };
  useEffect(() => {
    let mounted = true;
    setChecking(true);
    setLoadError('');
    const load = async () => {
      if (!sameTenant()) return;
      try {
        const response = await queryClusterList(
          { page: -1, gpu_instance_enabled: false, mine: true },
          { skipErrorHandler: true }
        );
        if (!mounted || !sameTenant()) return;
        const ready = response.items.filter((c) => c.state === 'ready');
        setClusters(ready);
        if (!form.getFieldValue('cluster_id') && ready.length === 1)
          form.setFieldValue('cluster_id', ready[0].id);
        if (canSeeOrgAdmin) {
          const records = await listRecipes();
          if (mounted && sameTenant()) {
            if (scope !== null && scope !== records.owner_principal_id)
              throw new NimError('stale');
            setOwner(records.owner_principal_id);
            setRecipes(records.items);
          }
        }
      } catch (err) {
        const detail = await showError(err, t);
        if (mounted) setLoadError(detail);
      } finally {
        if (mounted) setChecking(false);
      }
    };
    void load();
    if (preset && sameTenant()) {
      queryExternalCatalog(
        { source: 'nvcr', page: 1, perPage: 24, search: preset.engine },
        { skipErrorHandler: true }
      )
        .then(({ items }) => {
          if (!mounted || !sameTenant()) return;
          const list = items
            .map(deploymentTarget)
            .flatMap((target) =>
              target?.kind === 'nim' &&
              detectEngine(target.image.image) === preset.engine
                ? [target.image.image]
                : []
            );
          setImages(list);
          if (!form.getFieldValue('image') && list.length === 1)
            form.setFieldValue('image', list[0]);
        })
        .catch(() => {
          /* The pinned image can also be entered manually. */
        });
    }
    return () => {
      mounted = false;
      session.current++;
    };
  }, [reload, canSeeOrgAdmin, preset, form, scope, sameTenant, t]);

  useEffect(() => {
    setDevices([]);
    setDevicesFailed(false);
    if (!clusterId || !sameTenant()) return;
    const controller = new AbortController();
    queryGpuDevicesList(
      { page: -1, cluster_id: clusterId },
      { signal: controller.signal, skipErrorHandler: true }
    )
      .then(({ items }) => {
        if (!controller.signal.aborted && sameTenant())
          setDevices(
            items.filter(
              (d) =>
                d.cluster_id === clusterId &&
                d.type === 'cuda' &&
                !d.maintenance?.enabled
            )
          );
      })
      .catch(() => {
        if (!controller.signal.aborted) setDevicesFailed(true);
      });
    return () => controller.abort();
  }, [clusterId, sameTenant]);

  const changed = (keys: Partial<DeploymentFields>) => {
    session.current++;
    setError('');
    setPlan(undefined);
    const cleared = clearDependents(keys);
    if (
      preset &&
      !('recipeMode' in keys) &&
      form.getFieldValue('recipeMode') === 'library' &&
      form.getFieldValue('recipeId') === preset.id
    ) {
      delete cleared.recipeMode;
      delete cleared.recipeId;
    }
    if (Object.keys(cleared).length) form.setFieldsValue(cleared);
  };
  const inspect = (values: DeploymentFields) =>
    run(async () => {
      const data = {
        ...values,
        recipeMode: values.recipeMode ?? 'auto',
        hfEndpoint: values.source === 'huggingface' ? endpoint : ''
      };
      const ticket = ++session.current;
      const current = () =>
        session.current === ticket &&
        sameTenant() &&
        (data.source !== 'huggingface' || endpoint === getPublicHFEndpoint());
      setError('');
      let details = '';
      try {
        if (!cluster || !current()) throw new NimError('stale');
        if (data.recipeMode !== 'auto' && wrongOwner)
          throw new NimError('wrongOwner');
        if (data.recipeMode !== 'auto' && (!canSeeOrgAdmin || owner === null))
          throw new NimError('invalidRecipe');
        if (data.hfEndpoint && !data.revision?.trim()) {
          const id = data.model.trim();
          const detail = await queryExternalItem(
            { id, source: 'huggingface', repo_id: id, name: id },
            new AbortController().signal
          );
          if (!current() || !detail.revision)
            throw new NimError('invalidRevision');
          data.revision = detail.revision;
        }
        const result = await resolvePlan(
          data,
          owner,
          {
            load: loadRecipe,
            temporary: publishRecipe,
            evaluate: async (spec) => {
              const { results } = await evaluationsModelSpec(
                {
                  cluster_id: spec.cluster_id,
                  model_specs: [spec],
                  include_placement: true
                },
                { skipErrorHandler: true }
              );
              if (!results?.[0]) throw new NimError('incompatible');
              details = messages(results[0]);
              return results[0];
            }
          },
          current
        );
        if (current()) setPlan(result);
      } catch (err) {
        const reason = await showError(err, t);
        if (current()) setError([reason, details].filter(Boolean).join(' · '));
      }
    });
  const deploy = () =>
    run(async () => {
      if (!plan) return;
      setError('');
      const ticket = ++session.current;
      try {
        const result = await submitPlan(
          plan,
          owner,
          loadRecipe,
          (spec) =>
            createModel(
              { data: spec as unknown as FormData },
              { skipErrorHandler: true }
            ),
          () =>
            ticket === session.current &&
            sameTenant() &&
            (plan.spec.source !== 'huggingface' ||
              endpoint === getPublicHFEndpoint())
        );
        if (ticket === session.current && sameTenant()) onSuccess(result);
      } catch (err) {
        const reason = await showError(err, t);
        if (ticket === session.current) setError(reason);
      }
    });
  const close = () => {
    if (!loading) {
      session.current++;
      onCancel();
    }
  };
  const required = (label: string, select = false) => [
    {
      required: true,
      message: getRuleMessage(select ? 'select' : 'input', label)
    }
  ];
  const label = (value: string) =>
    value === 'dedicated' ? t('dedicated') : engineName(value);
  if (stale || (source === 'huggingface' && endpoint !== preference))
    return <StaleDraft onCancel={onCancel} />;
  return (
    <FormDrawer
      title={plan ? t('review') : t('deploy')}
      open
      width={748}
      onCancel={close}
      footer={
        <ModalFooter
          onCancel={close}
          cancelBtnProps={{ disabled: loading }}
          loading={loading}
          okText={plan ? t('common.button.deploy') : t('checkDeployment')}
          onOk={() => sameTenant() && guard(plan ? deploy : form.submit)}
          okBtnProps={{
            disabled:
              reading ||
              checking ||
              !clusters.length ||
              (!canSeeOrgAdmin && !!preset) ||
              (!!mode && mode !== 'auto' && wrongOwner)
          }}
        />
      }
    >
      <div hidden={!!plan}>
        <Form
          form={form}
          initialValues={initial}
          layout="vertical"
          scrollToFirstError
          disabled={loading || reading}
          onValuesChange={changed}
          onFinishFailed={release}
          onFinish={inspect}
        >
          <SectionTitle>{t('runtime')}</SectionTitle>
          {loadError && (
            <Alert
              type="warning"
              title={loadError}
              action={
                <Button size="small" onClick={() => setReload((n) => n + 1)}>
                  {t('common.button.refresh')}
                </Button>
              }
            />
          )}
          {!checking && !clusters.length && !loadError && (
            <Alert type="warning" title={t('noCluster')} showIcon />
          )}
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item
                name="name"
                rules={[
                  ...required('common.table.name'),
                  {
                    pattern: new RegExp(modelNameReg.source),
                    message: t('invalidName')
                  }
                ]}
              >
                <Input.Input
                  label={t('common.table.name')}
                  maxLength={63}
                  required
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="cluster_id"
                rules={required('nim.cluster', true)}
              >
                <Select
                  label={t('cluster')}
                  options={clusters.map((c) => ({
                    label: c.name,
                    value: c.id
                  }))}
                  required
                  loading={checking}
                />
              </Form.Item>
            </Col>
          </Row>
          {images.length > 0 && (
            <Flex gap={8} wrap>
              {images.map((entry) => (
                <Button
                  key={entry}
                  type="link"
                  size="small"
                  onClick={() => {
                    form.setFieldValue('image', entry);
                    changed({ image: entry });
                  }}
                >
                  {entry}
                </Button>
              ))}
            </Flex>
          )}
          <Form.Item
            name="image"
            extra={
              <Flex vertical gap={4}>
                <Typography.Text type={engine ? 'secondary' : 'warning'}>
                  {engine
                    ? label(engine) + ' · ' + t('mirrorHint')
                    : t('invalidImage')}
                </Typography.Text>
                {selectedImage?.trim().startsWith('nvcr.io/') && (
                  <Typography.Text type="secondary">
                    {t('distributionHint')}{' '}
                    <Typography.Link
                      target="_blank"
                      rel="noreferrer"
                      href="https://github.com/NVIDIA/skills/blob/main/skills/nim-select/references/china-distributors.md"
                    >
                      {t('distributors')}
                    </Typography.Link>
                  </Typography.Text>
                )}
              </Flex>
            }
            rules={[
              ...required('nim.image'),
              {
                validator: (_, value) =>
                  detectEngine(value?.trim())
                    ? Promise.resolve()
                    : Promise.reject(new Error(t('invalidImage')))
              }
            ]}
          >
            <Input.Input label={t('image')} required />
          </Form.Item>
          <SectionTitle>{t('checkpoint')}</SectionTitle>
          <Row gutter={12}>
            <Col span={9}>
              <Form.Item name="source" rules={required('nim.source', true)}>
                <Select label={t('source')} options={sources} required />
              </Form.Item>
            </Col>
            <Col span={15}>
              <Form.Item
                name="model"
                rules={required(local ? 'nim.local' : 'nim.repository')}
                extra={local ? t('localHint') : 'Qwen/Qwen3-8B'}
              >
                <Input.Input
                  label={local ? t('local') : t('repository')}
                  required
                />
              </Form.Item>
            </Col>
          </Row>
          {!local && (
            <Form.Item
              name="revision"
              preserve={false}
              extra={
                source === 'huggingface' && endpoint
                  ? 'HF_ENDPOINT · ' +
                    endpoint +
                    ' · ' +
                    t('catalog.hub.hfMirrorHint')
                  : t('revisionHint')
              }
              rules={[
                { pattern: /^[a-fA-F0-9]{40}$/, message: t('invalidRevision') }
              ]}
            >
              <Input.Input label={t('revision')} maxLength={40} />
            </Form.Item>
          )}
          {engine === 'dedicated' && (
            <Form.Item>
              <Alert type="info" title={t('dedicatedHint')} showIcon />
            </Form.Item>
          )}
          {(!!preset || (!!engine && engine !== 'dedicated')) &&
            canSeeOrgAdmin && (
              <>
                <SectionTitle>{t('recipe')}</SectionTitle>
                {mode !== 'auto' && wrongOwner && (
                  <Form.Item>
                    <Alert type="warning" title={t('wrongOwner')} showIcon />
                  </Form.Item>
                )}
                <Form.Item
                  name="recipeMode"
                  extra={mode === 'temporary' ? t('temporaryHint') : undefined}
                >
                  <Select
                    label={t('mode')}
                    options={[
                      { value: 'auto', label: t('auto') },
                      { value: 'library', label: t('library') },
                      { value: 'temporary', label: t('temporary') }
                    ]}
                  />
                </Form.Item>
                {mode === 'library' && (
                  <Form.Item
                    name="recipeId"
                    rules={required('nim.version', true)}
                    extra={
                      preset && engine !== preset.engine
                        ? t('requires') + engineName(preset.engine)
                        : available.length === 0
                          ? t('noRecipe')
                          : undefined
                    }
                  >
                    <Select
                      required
                      label={t('version')}
                      options={(engine
                        ? available
                        : preset
                          ? [preset]
                          : []
                      ).map((r) => ({
                        value: r.id,
                        label:
                          r.name +
                          ' · ' +
                          r.version +
                          ' · ' +
                          r.digest.slice(0, 12)
                      }))}
                    />
                  </Form.Item>
                )}
                {mode === 'temporary' && (
                  <Form.Item
                    name="content"
                    rules={[
                      {
                        required: true,
                        whitespace: true,
                        message: t('invalidFile')
                      }
                    ]}
                  >
                    <RecipeInput
                      disabled={loading}
                      sameTenant={sameTenant}
                      onBusy={setReading}
                    />
                  </Form.Item>
                )}
              </>
            )}
          <SectionTitle>{t('scheduling')}</SectionTitle>
          <Row gutter={12}>
            <Col span={16}>
              <Form.Item
                name="category"
                rules={required('nim.category', true)}
                extra={image && !category ? t('chooseCategory') : undefined}
              >
                <Select
                  options={categoryOptions}
                  label={t('category')}
                  required
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="replicas" rules={required('nim.replicas')}>
                <Input.Number
                  min={1}
                  precision={0}
                  label={t('replicas')}
                  required
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            name="gpuIds"
            extra={devicesFailed ? t('deviceError') : t('deviceHint')}
          >
            <Select
              mode="multiple"
              allowClear
              disabled={!clusterId || devicesFailed}
              label={t('devices')}
              placeholder={t('automatic')}
              options={devices.map((d) => ({
                value: d.id,
                label: [
                  d.worker_name,
                  d.name + ' #' + d.index,
                  d.memory?.allocatable == null
                    ? ''
                    : (d.memory.allocatable / 2 ** 30).toFixed(1) + ' GiB'
                ]
                  .filter(Boolean)
                  .join(' · ')
              }))}
            />
          </Form.Item>
          <Row gutter={12}>
            <Col span={engine === 'vllm' && mode === 'auto' ? 16 : 24}>
              <Form.Item name="profile" extra={t('profileHint')}>
                <Input.Input label={t('profile')} maxLength={256} />
              </Form.Item>
            </Col>
            {engine === 'vllm' && mode === 'auto' && (
              <Col span={8}>
                <Form.Item
                  name="memoryPercent"
                  preserve={false}
                  extra={t('memoryHint')}
                >
                  <Input.Number
                    min={1}
                    max={100}
                    precision={0}
                    style={{ width: '100%' }}
                    label={t('memoryPercent')}
                  />
                </Form.Item>
              </Col>
            )}
          </Row>
          <Form.Item name="route" valuePropName="checked">
            <Checkbox>{t('route')}</Checkbox>
          </Form.Item>
        </Form>
      </div>
      {plan && (
        <Flex vertical gap={16}>
          <Alert
            type="info"
            showIcon
            title={t('ready')}
            description={t('verification')}
          />
          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label={t('common.table.name')}>
              {plan.spec.name}
            </Descriptions.Item>
            <Descriptions.Item label={t('cluster')}>
              {cluster?.name} · {t('replicas')} {plan.spec.replicas}
              {!plan.spec.gpu_selector && ' · ' + t('automatic')}
              {plan.spec.gpu_selector &&
                !plan.evaluation.placement_preview?.instances?.length && (
                  <div>{plan.spec.gpu_selector.gpu_ids.join(', ')}</div>
                )}
              {plan.evaluation.placement_preview?.instances?.map(
                (item, index) => (
                  <div key={index}>
                    {item.workers
                      .map(
                        (w) =>
                          w.worker_name +
                          ' · GPU ' +
                          (w.gpu_indexes ?? []).join(', ')
                      )
                      .join(' / ')}
                  </div>
                )
              )}
            </Descriptions.Item>
            {plan.spec.env.TOKENFLASH_HF_ENDPOINT && (
              <Descriptions.Item label="HF_ENDPOINT">
                {plan.spec.env.TOKENFLASH_HF_ENDPOINT}
              </Descriptions.Item>
            )}
            {plan.spec.env.NIM_MODEL_PROFILE && (
              <Descriptions.Item label="NIM Profile">
                <Typography.Text copyable>
                  {plan.spec.env.NIM_MODEL_PROFILE}
                </Typography.Text>
              </Descriptions.Item>
            )}
            {plan.spec.env.NIM_KV_CACHE_PERCENT && (
              <Descriptions.Item label={t('memoryPercent')}>
                {Math.round(Number(plan.spec.env.NIM_KV_CACHE_PERCENT) * 100)}%
              </Descriptions.Item>
            )}
            <Descriptions.Item label={t('image')}>
              {plan.spec.image_name}
            </Descriptions.Item>
            <Descriptions.Item label={t('checkpoint')}>
              {sources.find((s) => s.value === plan.spec.source)?.label} ·{' '}
              {plan.spec.local_path ||
                plan.spec.model_scope_model_id ||
                plan.spec.huggingface_repo_id}
            </Descriptions.Item>
            {!local && (
              <Descriptions.Item label={t('revision')}>
                {plan.spec.env.TOKENFLASH_SOURCE_REVISION || t('unpinned')}
              </Descriptions.Item>
            )}
            <Descriptions.Item label={t('recipe')}>
              {plan.recipe ? (
                <Flex vertical>
                  <Typography.Text>
                    {plan.recipe.name} · {plan.recipe.version}
                  </Typography.Text>
                  <Typography.Text copyable>
                    {plan.recipe.digest}
                  </Typography.Text>
                </Flex>
              ) : (
                t('auto')
              )}
            </Descriptions.Item>
            <Descriptions.Item label={t('category')}>
              {categoryOptions.find((c) => c.value === plan.spec.categories[0])
                ?.label ?? plan.spec.categories[0]}{' '}
              · {plan.spec.enable_model_route ? t('route') : t('noRoute')}
            </Descriptions.Item>
          </Descriptions>
          {!plan.evaluation.placement_preview && (
            <Alert showIcon type="warning" title={t('notEstimated')} />
          )}
          {messages(plan.evaluation) && (
            <Alert showIcon type="warning" title={messages(plan.evaluation)} />
          )}
          <Button
            disabled={loading}
            onClick={() => {
              setPlan(undefined);
              setError('');
            }}
          >
            {t('common.button.back')}
          </Button>
        </Flex>
      )}
      {error && <Alert type="error" title={error} showIcon />}
    </FormDrawer>
  );
}
