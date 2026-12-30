import { ReloadOutlined } from '@ant-design/icons';
import { Select as SealSelect } from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import { Button, Flex, Form, Tooltip } from 'antd';
import React from 'react';
import { useFormContext } from '../config/form-context';
import { useModelAvailability } from '../config/model-availability';
import ModelAvailabilityHint from './model-availability-hint';

const ModelSelect: React.FC<{
  title?: React.ReactNode;
  showModelSelector?: boolean;
}> = ({ title, showModelSelector = true }) => {
  const intl = useIntl();
  const state = useModelAvailability();
  const refresh = intl.formatMessage({ id: 'common.button.refresh' });
  const { onModelChange, modelList, modelDisabled } = useFormContext();
  return (
    <>
      <Flex
        align="center"
        justify="space-between"
        className="playground-params-title m-b-20"
      >
        <h3
          style={{
            margin: 0,
            fontWeight: 600,
            fontSize: 16,
            lineHeight: '28px'
          }}
        >
          {title || (
            <span>{intl.formatMessage({ id: 'playground.parameters' })}</span>
          )}
        </h3>
        {showModelSelector &&
          state &&
          !state.failed &&
          modelList?.length > 0 && (
            <Tooltip title={refresh}>
              <Button
                type="text"
                size="small"
                icon={<ReloadOutlined />}
                loading={state.loading}
                aria-label={refresh}
                onClick={state.refresh}
              />
            </Tooltip>
          )}
      </Flex>
      {showModelSelector && (
        <Form.Item
          name="model"
          rules={[
            {
              required: true,
              message: intl.formatMessage(
                {
                  id: 'common.form.rule.select'
                },
                {
                  name: intl.formatMessage({ id: 'playground.model' })
                }
              )
            }
          ]}
        >
          <SealSelect
            required
            disabled={modelDisabled}
            description={intl.formatMessage({
              id: 'playground.model.noavailable.tips2'
            })}
            onChange={onModelChange}
            showSearch={true}
            options={modelList}
            label={intl.formatMessage({ id: 'playground.model' })}
          ></SealSelect>
        </Form.Item>
      )}
      {showModelSelector && state && (
        <ModelAvailabilityHint empty={!modelList?.length} />
      )}
    </>
  );
};

export default ModelSelect;
