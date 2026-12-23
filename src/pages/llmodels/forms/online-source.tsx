import { PageAction } from '@/config';
import { Input as CInput, useAppUtils } from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import { Form } from 'antd';
import React from 'react';
import { DeployFormKeyMap, modelSourceMap } from '../config';
import { useFormContext } from '../config/form-context';
import { FormData } from '../config/types';

// Shared native field layout for repository IDs. The scoped configuration
// workflow can use only these fields without mounting the platform search,
// global deployment evaluation or custom runtime forms.
export function OnlineModelRepositoryFields({
  source,
  hidden,
  disabled,
  showFile,
  onBlur
}: {
  source?: string;
  hidden?: boolean;
  disabled?: boolean;
  showFile?: boolean;
  onBlur?: () => void;
}) {
  const intl = useIntl();
  const { getRuleMessage } = useAppUtils();
  if (
    ![
      modelSourceMap.huggingface_value,
      modelSourceMap.modelscope_value
    ].includes(source ?? '')
  )
    return null;
  const huggingface = source === modelSourceMap.huggingface_value;
  const repository = huggingface
    ? 'huggingface_repo_id'
    : 'model_scope_model_id';
  const filename = huggingface
    ? 'huggingface_filename'
    : 'model_scope_file_path';
  const label = intl.formatMessage({ id: 'models.form.repoid' });
  return (
    <>
      <Form.Item<FormData>
        name={repository}
        key={repository}
        hidden={hidden}
        rules={[
          {
            required: true,
            message: getRuleMessage('input', 'models.form.repoid')
          }
        ]}
      >
        <CInput.Input
          label={label}
          aria-label={label}
          required
          disabled={disabled}
          onBlur={onBlur}
        />
      </Form.Item>
      {showFile && (
        <Form.Item<FormData> hidden={hidden} name={filename} key={filename}>
          <CInput.Input
            label={intl.formatMessage({ id: 'models.form.filename' })}
            disabled={disabled}
          />
        </Form.Item>
      )}
    </>
  );
}

const OnlineSource: React.FC<{ manualCatalog?: boolean }> = ({
  manualCatalog
}) => {
  const formInstance = Form.useFormInstance();
  const { formKey, action, isGGUF, onValuesChange } = useFormContext();
  const source = Form.useWatch('source');
  return (
    <OnlineModelRepositoryFields
      source={source}
      hidden={formKey === DeployFormKeyMap.CATALOG && !manualCatalog}
      disabled={action === PageAction.CREATE && !manualCatalog}
      showFile={isGGUF}
      onBlur={() => onValuesChange?.({}, formInstance.getFieldsValue())}
    />
  );
};

export default OnlineSource;
