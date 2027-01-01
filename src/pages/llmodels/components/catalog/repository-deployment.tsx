import { PageAction } from '@/config';
import { GSDrawer } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import {
  Alert,
  Button,
  Flex,
  Form,
  Spin,
  Switch,
  Typography,
  message
} from 'antd';
import { useEffect, useMemo, useRef, useState } from 'react';
import { queryExternalItem } from '../../apis/external-catalog';
import { normalizeModelCategories } from '../../config/categories';
import { useFormContext } from '../../config/form-context';
import type { FormData } from '../../config/types';
import { useSelectModel } from '../../hooks';
import useFormInitialValues from '../../hooks/use-form-initial-values';
import DeployModal from '../deployment/deploy-modal';
import StaleDraft from '../deployment/stale-draft';
import { useDraftTenant } from '../deployment/use-draft-tenant';
import HFModelFile from '../model-source/hf-model-file';
import {
  deploymentTarget,
  mirrorBlocksFiles,
  validateDeployment,
  type CatalogRepository
} from './external-catalog';
import { getPublicHFEndpoint, usePublicHFEndpoint } from './hf-endpoint';

const REVISION_KEY = 'TOKENFLASH_SOURCE_REVISION';
const DISTRIBUTED = 'distributed_inference_across_workers';

interface Props {
  model: CatalogRepository;
  onCancel: () => void;
  onSubmit: (draft: FormData) => Promise<void>;
}

function RepositoryFiles({
  model,
  onSelect
}: {
  model: CatalogRepository;
  onSelect: (file?: string) => void;
}) {
  const files = useRef<{ fetchModelFiles: () => void } | null>(null);
  useEffect(() => {
    files.current?.fetchModelFiles();
  }, []);
  return (
    <HFModelFile
      ref={files}
      selectedModel={model}
      modelSource={model.source}
      onSelectFile={(file) => onSelect(file.fakeName)}
    />
  );
}

function SnapshotControl({
  commit,
  locked,
  endpoint,
  onChange
}: {
  commit: string;
  locked: boolean;
  endpoint: string;
  onChange: (locked: boolean) => void;
}) {
  const intl = useIntl();
  const form = Form.useFormInstance();
  const { onValuesChange } = useFormContext();
  const distributed = Form.useWatch(DISTRIBUTED, form);
  const label = intl.formatMessage({ id: 'catalog.hub.lockRevision' });
  // A backend change may re-register its distributed inference field.
  useEffect(() => {
    if (!locked || !distributed) return;
    form.setFieldValue(DISTRIBUTED, false);
    onValuesChange?.({ [DISTRIBUTED]: false }, form.getFieldsValue());
  }, [locked, distributed]);
  return (
    <Flex vertical gap={6} style={{ marginBottom: 16 }}>
      <Flex align="center" justify="space-between" gap={12}>
        <Typography.Text strong>{label}</Typography.Text>
        <Switch
          size="small"
          disabled={!!endpoint}
          aria-label={label}
          checked={locked}
          onChange={onChange}
        />
      </Flex>
      <Typography.Text code copyable style={{ overflowWrap: 'anywhere' }}>
        {commit}
      </Typography.Text>
      {endpoint && (
        <Typography.Text type="secondary">
          HF_ENDPOINT · {endpoint}
        </Typography.Text>
      )}
      <Typography.Text type="secondary">
        {intl.formatMessage({ id: 'catalog.hub.lockImpact' })}
      </Typography.Text>
    </Flex>
  );
}

export default function RepositoryDeployment(props: Props) {
  const { source, id, name, isGGUF } = props.model;
  return (
    <RepositoryForm
      key={JSON.stringify([source, id, name, isGGUF])}
      {...props}
    />
  );
}

// The model-files branch is the existing direct deployment flow. It evaluates
// one preselected repository, without mounting SearchModel (which auto-selects
// the first result and would replace the catalog selection).
function RepositoryForm({ model, onCancel, onSubmit }: Props) {
  const intl = useIntl();
  const preference = usePublicHFEndpoint();
  const [endpoint] = useState(() =>
    model.source === 'huggingface' ? preference : ''
  );
  const [mirrorError, setMirrorError] = useState<'files' | 'revision'>();
  const [attempt, setAttempt] = useState(0);
  const { current: sameTenant, stale } = useDraftTenant();
  const { getClusterList, clusterList, clustersLoaded } =
    useFormInitialValues();
  const { onSelectModel } = useSelectModel({ gpuOptions: [] });
  const [status, setStatus] = useState<'loading' | 'failed' | 'ready'>(
    'loading'
  );
  const [file, setFile] = useState<string>();
  const [confirmed, setConfirmed] = useState(false);
  const [commit, setCommit] = useState<string>();
  const [locked, setLocked] = useState(!!endpoint);
  useEffect(() => {
    if (model.isGGUF || !sameTenant()) return;
    const controller = new AbortController();
    // A list revision can be stale or a moving branch. Only the validated
    // detail response for this exact repository can supply the commit.
    queryExternalItem(
      {
        id: model.id,
        name: model.name,
        source: model.source,
        repo_id: model.name
      },
      controller.signal
    )
      .then((detail) => {
        if (controller.signal.aborted || !sameTenant()) return;
        const target = deploymentTarget(detail);
        if (mirrorBlocksFiles(target, endpoint)) {
          setMirrorError('files');
          return;
        }
        if (
          target?.kind === 'repository' &&
          !target.model.isGGUF &&
          detail.revision &&
          /^[a-fA-F0-9]{40}$/.test(detail.revision)
        )
          setCommit(detail.revision.toLowerCase());
        else if (endpoint) setMirrorError('revision');
      })
      .catch(() => {
        if (endpoint && !controller.signal.aborted && sameTenant())
          setMirrorError('revision');
      });
    return () => controller.abort();
  }, [attempt]);
  const ticket = useRef(0);
  const load = async () => {
    if (!sameTenant()) return;
    const id = ++ticket.current;
    setStatus('loading');
    try {
      await getClusterList({ reportFailure: true });
      if (id === ticket.current && sameTenant()) setStatus('ready');
    } catch {
      if (id === ticket.current) setStatus('failed');
    }
  };
  useEffect(() => {
    void load();
    return () => {
      ticket.current++;
    };
  }, []);
  const initialValues = useMemo(
    () => ({
      ...onSelectModel(model, { source: model.source }),
      categories: normalizeModelCategories(model.categories),
      ...(file
        ? model.source === 'huggingface'
          ? { huggingface_filename: file }
          : { model_scope_file_path: file }
        : {})
    }),
    [model, file]
  );
  if (stale || (model.source === 'huggingface' && preference !== endpoint))
    return <StaleDraft onCancel={onCancel} />;
  if (endpoint && (!commit || model.isGGUF)) {
    const files = model.isGGUF || mirrorError === 'files';
    return (
      <GSDrawer open onClose={onCancel} title={model.name} destroyOnHidden>
        {mirrorError || files ? (
          <Alert
            showIcon
            type="warning"
            title={intl.formatMessage({
              id: files
                ? 'catalog.hub.hfMirrorFiles'
                : 'catalog.hub.hfMirrorRevisionError'
            })}
            description={intl.formatMessage({
              id: files
                ? 'catalog.hub.hfMirrorFilesHint'
                : 'catalog.hub.hfMirrorRevisionHint'
            })}
            action={
              !files && (
                <Button
                  onClick={() => {
                    setMirrorError(undefined);
                    setAttempt((value) => value + 1);
                  }}
                >
                  {intl.formatMessage({ id: 'common.button.retry' })}
                </Button>
              )
            }
          />
        ) : (
          <Spin />
        )}
      </GSDrawer>
    );
  }
  const selecting = model.isGGUF && !confirmed;
  if (!clustersLoaded || status !== 'ready' || selecting) {
    return (
      <GSDrawer
        open
        destroyOnHidden
        onClose={onCancel}
        title={model.name}
        styles={{ wrapper: { width: 600 }, body: { paddingInline: 24 } }}
        footer={
          <Flex justify="end" gap={12}>
            <Button onClick={onCancel}>
              {intl.formatMessage({ id: 'common.button.cancel' })}
            </Button>
            {selecting && status === 'ready' && (
              <Button
                type="primary"
                disabled={!file}
                onClick={() => sameTenant() && setConfirmed(true)}
              >
                {intl.formatMessage({ id: 'common.button.deploy' })}
              </Button>
            )}
          </Flex>
        }
      >
        {status === 'failed' ? (
          <Alert
            showIcon
            type="error"
            title={intl.formatMessage({
              id: 'models.table.resourcesLoadFailed'
            })}
            action={
              <Button onClick={load}>
                {intl.formatMessage({ id: 'common.button.retry' })}
              </Button>
            }
          />
        ) : status === 'ready' && selecting ? (
          <RepositoryFiles model={model} onSelect={setFile} />
        ) : (
          <Spin />
        )}
      </GSDrawer>
    );
  }
  const submit = async (draft: FormData) => {
    if (!sameTenant()) return;
    if (
      (model.source === 'huggingface' && endpoint !== getPublicHFEndpoint()) ||
      !validateDeployment(model, draft, file)
    ) {
      message.error(intl.formatMessage({ id: 'catalog.hub.mismatch' }));
      return;
    }
    if (
      draft.env &&
      (Object.hasOwn(draft.env, REVISION_KEY) ||
        Object.hasOwn(draft.env, 'TOKENFLASH_HF_ENDPOINT'))
    ) {
      message.error(intl.formatMessage({ id: 'catalog.hub.reservedRevision' }));
      return;
    }
    if (!locked) return onSubmit(draft);
    if (
      endpoint &&
      (draft.huggingface_filename || draft.model_scope_file_path)
    ) {
      message.error(
        intl.formatMessage({ id: 'catalog.hub.hfMirrorFilesHint' })
      );
      return;
    }
    if (
      !commit ||
      model.isGGUF ||
      draft.huggingface_filename ||
      draft.model_scope_file_path ||
      draft.roles?.length ||
      draft.disaggregation ||
      draft.lora_list?.length ||
      draft.speculative_config?.enabled
    ) {
      message.error(intl.formatMessage({ id: 'catalog.hub.lockConflict' }));
      return;
    }
    await onSubmit({
      ...draft,
      [DISTRIBUTED]: false,
      env: {
        ...draft.env,
        [REVISION_KEY]: commit,
        ...(endpoint ? { TOKENFLASH_HF_ENDPOINT: endpoint } : {})
      }
    });
  };
  return (
    <DeployModal
      open
      action={PageAction.CREATE}
      title={intl.formatMessage({ id: 'models.button.deploy' })}
      source={model.source}
      deploymentType="modelFiles"
      clusterList={clusterList}
      initialValues={initialValues}
      snapshot={
        commit
          ? {
              locked,
              delivery: endpoint
                ? { TOKENFLASH_HF_ENDPOINT: endpoint, [REVISION_KEY]: commit }
                : undefined,
              control: (
                <SnapshotControl
                  commit={commit}
                  endpoint={endpoint}
                  locked={locked}
                  onChange={endpoint ? () => {} : setLocked}
                />
              )
            }
          : undefined
      }
      isGGUF={model.isGGUF}
      onOk={submit}
      onCancel={onCancel}
    />
  );
}
