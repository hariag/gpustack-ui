import { PUBLIC_HF_ENDPOINT } from '@/pages/llmodels/components/catalog/hf-endpoint';
import { useFormContext } from '@/pages/llmodels/config/form-context';
import type { FormData } from '@/pages/llmodels/config/types';
import { useIntl } from '@umijs/max';
import { Flex, Form, Typography } from 'antd';
import { useEffect } from 'react';
import type { ModelFile } from '../config/types';

const revisionIndex = /^rev:([a-f0-9]{40}):(hfm:)?[a-f0-9]{64}$/;
const distributedKey = 'distributed_inference_across_workers';
const sdkOverrides = new Set([
  'HF_ENDPOINT',
  'HF_TOKEN',
  'HF_TOKEN_PATH',
  'HUGGING_FACE_HUB_TOKEN',
  'HUGGINGFACEHUB_API_TOKEN',
  'HUGGINGFACE_TOKEN'
]);

export interface FileSnapshot {
  source: 'huggingface' | 'model_scope';
  repository: string;
  delivery: Record<string, string>;
}

// The server's revision index identifies the selected artifact independently
// of the browser preference for browsing new models.
export function readFileSnapshot(
  record: ModelFile
): FileSnapshot | 'invalid' | undefined {
  const index = record.source_index;
  if (!index) return;
  if (typeof index !== 'string') return 'invalid';
  if (!/^\s*rev/i.test(index)) return;
  const match = revisionIndex.exec(index);
  const { source } = record;
  if (
    !match ||
    (source !== 'huggingface' && source !== 'model_scope') ||
    (match[2] && source !== 'huggingface') ||
    record.is_lora ||
    record.huggingface_filename ||
    record.model_scope_file_path
  )
    return 'invalid';
  const repository =
    source === 'huggingface'
      ? record.huggingface_repo_id
      : record.model_scope_model_id;
  if (!repository || !/^([\w-][\w.-]*\/)?[\w-][\w.-]*$/.test(repository))
    return 'invalid';
  return {
    source,
    repository,
    delivery: {
      TOKENFLASH_SOURCE_REVISION: match[1],
      ...(match[2] ? { TOKENFLASH_HF_ENDPOINT: PUBLIC_HF_ENDPOINT } : {})
    }
  };
}

export function fileSnapshotConflict(draft: FormData, snapshot?: FileSnapshot) {
  const keys = Object.keys(draft.env || {}).map((key) =>
    key.trim().toUpperCase()
  );
  if (
    keys.includes('TOKENFLASH_SOURCE_REVISION') ||
    keys.includes('TOKENFLASH_HF_ENDPOINT')
  )
    return 'catalog.hub.reservedRevision';
  if (!snapshot) return;
  const hf = snapshot.source === 'huggingface';
  if (
    draft.source !== snapshot.source ||
    (hf ? draft.huggingface_repo_id : draft.model_scope_model_id) !==
      snapshot.repository ||
    (hf ? draft.model_scope_model_id : draft.huggingface_repo_id) ||
    draft.local_path ||
    draft.ollama_library_model_name ||
    draft.huggingface_filename ||
    draft.model_scope_file_path
  )
    return 'catalog.hub.mismatch';
  if (
    snapshot.delivery.TOKENFLASH_HF_ENDPOINT &&
    keys.some((key) => sdkOverrides.has(key))
  )
    return 'catalog.hub.hfMirrorHint';
  if (
    draft.distributed_inference_across_workers ||
    draft.roles?.length ||
    draft.disaggregation ||
    draft.lora_list?.length ||
    draft.speculative_config?.enabled
  )
    return 'catalog.hub.lockConflict';
  return;
}

export function FileSnapshotControl({ snapshot }: { snapshot: FileSnapshot }) {
  const intl = useIntl();
  const form = Form.useFormInstance();
  const { onValuesChange } = useFormContext();
  const distributed = Form.useWatch(distributedKey, form);
  // Changing the runtime can register this disabled switch with its default.
  useEffect(() => {
    if (!distributed) return;
    form.setFieldValue(distributedKey, false);
    onValuesChange?.({ [distributedKey]: false }, form.getFieldsValue());
  }, [distributed, form, onValuesChange]);
  const {
    TOKENFLASH_SOURCE_REVISION: revision,
    TOKENFLASH_HF_ENDPOINT: endpoint
  } = snapshot.delivery;
  return (
    <Flex vertical gap={6} style={{ marginBottom: 16 }}>
      <Typography.Text strong>
        {intl.formatMessage({ id: 'catalog.hub.lockRevision' })}
      </Typography.Text>
      <Typography.Text code copyable style={{ overflowWrap: 'anywhere' }}>
        {revision}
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
