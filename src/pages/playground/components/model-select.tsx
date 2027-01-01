import { ReloadOutlined } from '@ant-design/icons';
import { Select as SealSelect } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Button, Flex, Form, Tooltip } from 'antd';
import React from 'react';
import { useFormContext } from '../config/form-context';
import { useModelAvailability } from '../config/model-availability';
import { isExternal, usesProvider } from '../config/provider-routing';
import ModelAvailabilityHint from './model-availability-hint';

const ModelSelect: React.FC<{
  title?: React.ReactNode;
  showModelSelector?: boolean;
}> = ({ title, showModelSelector = true }) => {
  const intl = useIntl();
  const state = useModelAvailability();
  const refresh = intl.formatMessage({ id: 'common.button.refresh' });
  const { onModelChange, modelList, modelDisabled } = useFormContext();
  const providerLabel = ({
    label,
    value
  }: {
    label?: React.ReactNode;
    value?: unknown;
  }) => {
    if (typeof value !== 'string' || !usesProvider(modelList || [], value))
      return label ?? String(value ?? '');
    return (
      <Tooltip title={value} placement="left">
        <span>{label || value}</span>
      </Tooltip>
    );
  };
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
            {...(modelList?.some(isExternal)
              ? {
                  labelRender: providerLabel,
                  optionRender: providerLabel,
                  filterOption: (
                    text: string,
                    option?: { label?: unknown; value?: unknown }
                  ) =>
                    [option?.label, option?.value].some((item) =>
                      String(item || '')
                        .toLowerCase()
                        .includes(text.trim().toLowerCase())
                    )
                }
              : {})}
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
