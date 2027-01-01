import {
  AutoComplete,
  CheckboxField,
  CollapsePanel,
  InputNumber,
  Select as SealSelect
} from '@tokenflash/core-ui';
import { getLocale, useIntl, useSearchParams } from '@umijs/max';
import { useMemoizedFn } from 'ahooks';
import { Form } from 'antd';
import _ from 'lodash';
import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useState
} from 'react';
import ModelSelect from '../../components/model-select';
import ParamsFields from '../../components/params-fields';
import { FormContext } from '../../config/form-context';
import { customVoice, isCosyVoice3, refreshedVoice } from '../cosyvoice';
import { TTSAdvancedParamsConfig } from '../params-config';
import CosyVoiceFields from './cosyvoice-fields';
import AdvanceConfig from './tts-advance';

const MetaFields = [
  'task_type',
  'language',
  'instructions',
  'max_new_tokens',
  'ref_audio'
];

type ParamsSettingsProps = {
  ref?: any;
  asrModel?: string;
  modelList?: Global.BaseOption<string>[];
  onFinish?: (values: any) => void;
  onFinishFailed?: (errorInfo: any) => void;
  updatateParams: (values: Record<string, any>) => void;
};

const ParamsSettings: React.FC<ParamsSettingsProps> = forwardRef(
  (
    { onFinish, onFinishFailed, updatateParams, asrModel, modelList = [] },
    ref
  ) => {
    const [searchParams] = useSearchParams();
    const modelType = searchParams.get('type') || '';
    const selectModel = searchParams.get('model')
      ? modelType === 'tts' && searchParams.get('model')
      : '';
    const locale = getLocale();
    const intl = useIntl();
    const [form] = Form.useForm();
    const [activeKey, setActiveKey] = useState<string | string[]>(
      'advanced_config'
    );
    const [vociceOptions, setVoiceOptions] = useState<
      Global.BaseOption<string>[]
    >([]);
    const [meta, setModelMeta] = useState<Record<string, any>>({});
    const initialized = React.useRef(false);
    const activeModel = Form.useWatch('model', form);
    const isStream = Form.useWatch('stream', form);
    const cosy = isCosyVoice3(activeModel, meta);
    const previousFormat = React.useRef('mp3');

    useImperativeHandle(ref, () => ({
      form,
      getFieldsValue: form.getFieldsValue,
      setFieldsValue: form.setFieldsValue
    }));

    const handleOnFinish = (values: any) => {
      onFinish?.(values);
    };

    const handleOnFinishFailed = (errorInfo: any) => {
      onFinishFailed?.(errorInfo);
    };

    const handleOnCollapse = (keys: string | string[]) => {
      setActiveKey(Array.isArray(keys) ? keys : [keys]);
    };

    const sortVoiceList = (
      locale: string,
      voiceDataList: Global.BaseOption<string>[]
    ) => {
      const lang = locale === 'en-US' ? 'english' : 'chinese';

      const list = voiceDataList.sort((a, b) => {
        const aContains = a.value.toLowerCase().includes(lang) ? 1 : 0;
        const bContains = b.value.toLowerCase().includes(lang) ? 1 : 0;
        return bContains - aContains;
      });
      return list;
    };

    const updateVoiceOptions = (model: Global.BaseOption<string>) => {
      const list = _.map(model?.meta?.voices || [], (item: any) => {
        return {
          label: item,
          value: item
        };
      });

      const newList = sortVoiceList(locale, list);
      setVoiceOptions(newList);
      return newList;
    };

    const handleSelectModel = useMemoizedFn(async (value: string) => {
      if (!value) {
        return;
      }

      const model = modelList.find((item) => item.value === value);
      const newList = updateVoiceOptions(model!);
      setModelMeta(model?.meta || {});
      setActiveKey(isCosyVoice3(value, model?.meta) ? [] : ['advanced_config']);

      form.resetFields();

      previousFormat.current = 'mp3';
      const values = isCosyVoice3(value, model?.meta)
        ? {
            model: value,
            voice: newList[0]?.value || customVoice,
            response_format: 'mp3',
            stream: false
          }
        : {
            response_format: 'mp3',
            stream: false,
            ..._.pick(model?.meta || {}, MetaFields),
            task_type: model?.meta?.task_type,
            model: value,
            language: model?.meta?.languages?.[0] || '',
            voice: newList[0]?.value,
            x_vector_only_mode: model?.meta?.x_vector_only_mode || null
          };
      updatateParams(values);
      form.setFieldsValue(values);
    });

    const handleOnValuesChange = (
      changeValues: Record<string, any>,
      allValues: Record<string, any>
    ) => {
      if (changeValues.model) {
        return;
      }

      if ('stream' in changeValues) {
        if (changeValues.stream)
          previousFormat.current = allValues.response_format || 'mp3';
        allValues.response_format = changeValues.stream
          ? 'pcm'
          : previousFormat.current;
        form.setFieldsValue({ response_format: allValues.response_format });
      }
      if (cosy && 'voice' in changeValues) {
        delete allValues.ref_audio;
        delete allValues.ref_text;
        form.setFieldsValue({ ref_audio: undefined, ref_text: undefined });
      }

      updatateParams(allValues);
    };

    const syncModelList = useMemoizedFn(() => {
      if (!initialized.current) {
        if (!modelList.length) return;
        initialized.current = true;
        const initial = selectModel || modelList[0].value;
        if (modelList.some((item) => item.value === initial)) {
          handleSelectModel(initial);
        }
        return;
      }

      const value = form.getFieldValue('model');
      if (!value) return;
      const model = modelList.find((item) => item.value === value);
      if (!model) {
        // A removed route must not silently send input to another model.
        form.resetFields();
        form.setFieldsValue({ model: undefined, voice: undefined });
        setVoiceOptions([]);
        setModelMeta({});
        updatateParams({ response_format: 'mp3' });
        return;
      }
      if (isCosyVoice3(value, model.meta) !== isCosyVoice3(value, meta)) {
        handleSelectModel(value);
        return;
      }

      const options = updateVoiceOptions(model);
      setModelMeta(model.meta || {});
      if (!isCosyVoice3(value, model.meta)) return;
      const current = form.getFieldValue('voice');
      const voice = refreshedVoice(
        current,
        options.map((item) => item.value)
      );
      if (current === voice) return;
      form.setFieldValue('voice', voice);
      updatateParams({ ...form.getFieldsValue(), voice });
    });

    useEffect(() => {
      syncModelList();
    }, [modelList, syncModelList]);

    return (
      <FormContext.Provider
        value={{
          meta,
          modelList: modelList || [],
          onValuesChange: handleOnValuesChange,
          onModelChange: handleSelectModel
        }}
      >
        <Form
          form={form}
          onValuesChange={handleOnValuesChange}
          onFinish={handleOnFinish}
          onFinishFailed={handleOnFinishFailed}
          initialValues={{
            voice: '',
            model: '',
            response_format: 'mp3'
          }}
        >
          <ModelSelect></ModelSelect>
          {cosy ? (
            <CosyVoiceFields
              key={activeModel}
              voices={vociceOptions.map((opt) => opt.value)}
              asr={asrModel}
            />
          ) : (
            <Form.Item name="voice">
              <AutoComplete
                label={intl.formatMessage({ id: 'playground.params.voice' })}
                options={vociceOptions}
              ></AutoComplete>
            </Form.Item>
          )}
          <Form.Item name="response_format" style={{ marginBottom: 8 }}>
            <SealSelect
              disabled={!!isStream}
              label={intl.formatMessage({ id: 'playground.params.format' })}
              options={[
                { label: 'mp3', value: 'mp3' },
                { label: 'wav', value: 'wav' },
                { label: 'pcm', value: 'pcm' }
              ]}
            ></SealSelect>
          </Form.Item>
          <Form.Item
            name="stream"
            valuePropName="checked"
            style={{ marginBottom: 8 }}
          >
            <CheckboxField
              label={intl.formatMessage({
                id: 'playground.params.streamMode'
              })}
            ></CheckboxField>
          </Form.Item>
          <CollapsePanel
            activeKey={activeKey}
            onChange={handleOnCollapse}
            accordion={false}
            items={[
              {
                key: 'advanced_config',
                label: intl.formatMessage({ id: 'resources.form.advanced' }),
                forceRender: true,
                children: cosy ? (
                  <Form.Item name="max_new_tokens">
                    <InputNumber
                      label={intl.formatMessage({
                        id: 'playground.params.maxTokens'
                      })}
                      min={1}
                      step={1}
                      max={2048}
                    />
                  </Form.Item>
                ) : (
                  <>
                    <ParamsFields
                      paramsConfig={TTSAdvancedParamsConfig}
                    ></ParamsFields>
                    <AdvanceConfig />
                  </>
                )
              }
            ]}
          ></CollapsePanel>
        </Form>
      </FormContext.Provider>
    );
  }
);

export default ParamsSettings;
