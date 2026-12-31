import { useIntl } from '@umijs/max';
import { Checkbox, Form, Input, InputNumber, Select } from 'antd';
import { useEffect } from 'react';
import ModelSelect from '../../components/model-select';
import { defaultLanguages } from '../../config';
import {
  getASRModelCapabilities,
  type AudioOperation
} from '../../config/audio-operations';
import { FormContext } from '../../config/form-context';
import { allLanguages } from '../../config/languages';

interface Props {
  modelList: Global.BaseOption<string>[];
  selected?: Global.BaseOption<string>;
  operation: AudioOperation;
  loading: boolean;
  onModelChange: (model: string) => void;
  settings: Record<string, any>;
  onChange: (values: Record<string, any>) => void;
}

export default function STTForm({
  modelList,
  selected,
  operation,
  loading,
  onModelChange,
  settings,
  onChange
}: Props) {
  const intl = useIntl();
  const t = (id: string) => intl.formatMessage({ id: 'playground.' + id });
  const [form] = Form.useForm();
  const caps = getASRModelCapabilities(selected);
  const meta = selected?.meta;
  const codes =
    meta?.tokenflash?.languages || meta?.aistack?.languages || meta?.languages;
  const languages =
    Array.isArray(codes) && codes.length
      ? [
          defaultLanguages[0],
          ...allLanguages.filter(
            (lang) => codes.includes(lang.value) && lang.value !== 'auto'
          )
        ]
      : defaultLanguages;
  useEffect(() => {
    form.setFieldValue('model', selected?.value);
  }, [form, selected?.value]);
  const set = (key: string, value: any) =>
    onChange({ ...settings, [key]: value });
  const checkbox = (key: string, label: string, disabled = false) => (
    <Checkbox
      disabled={loading || disabled}
      checked={!!settings[key]}
      onChange={(event) => set(key, event.target.checked)}
    >
      {t(label)}
    </Checkbox>
  );
  const textField = (key: string, label: string) => (
    <Form.Item label={t('audio.' + label)}>
      <Input.TextArea
        autoSize={{ minRows: 2, maxRows: 6 }}
        placeholder={t('audio.' + label + '.description')}
        value={settings[key]}
        onChange={(e) => set(key, e.target.value)}
      />
    </Form.Item>
  );
  return (
    <FormContext.Provider
      value={{ modelList, onModelChange, modelDisabled: loading }}
    >
      <Form
        form={form}
        layout="vertical"
        disabled={loading}
        className="tf-media-form"
      >
        <ModelSelect />
        {operation === 'transcription' && selected && (
          <>
            <Form.Item label={t('params.language')}>
              <Select
                showSearch
                optionFilterProp="label"
                options={languages}
                value={settings.language}
                onChange={(v) => set('language', v)}
              />
            </Form.Item>
            {(caps.supportsTimestamp ||
              caps.supportsEnhancement ||
              caps.supportsSpeakerEmbedding) && (
              <Form.Item label={t('audio.responseFormat')}>
                <Select
                  disabled={loading || !!settings.return_spk_embedding}
                  options={['verbose_json', 'json'].map((value) => ({
                    value,
                    label: value
                  }))}
                  value={
                    settings.return_spk_embedding
                      ? 'verbose_json'
                      : settings.response_format
                  }
                  onChange={(v) => set('response_format', v)}
                />
              </Form.Item>
            )}
            <div className="tf-media-settings">
              {caps.supportsStreaming &&
                checkbox('stream', 'params.streamMode')}
              {caps.supportsEnhancement && (
                <>
                  {checkbox('enhance', 'audio.enhance')}
                  {checkbox('enable_dedup', 'audio.dedup', !settings.enhance)}
                  {checkbox('return_diagnostics', 'audio.diagnostics')}
                </>
              )}
              {caps.supportsSpeakerEmbedding &&
                checkbox('return_spk_embedding', 'audio.speakerEmbedding')}
            </div>
            {caps.supportsTimestamp &&
              !!caps.timestampGranularities.length &&
              !settings.stream &&
              (settings.response_format === 'verbose_json' ||
                settings.return_spk_embedding) && (
                <>
                  <Form.Item label={t('audio.timestampGranularities')}>
                    <Select
                      mode="multiple"
                      options={caps.timestampGranularities.map((value) => ({
                        value,
                        label: value
                      }))}
                      value={
                        settings.timestamp_granularities?.length
                          ? settings.timestamp_granularities
                          : [caps.timestampGranularities[0]]
                      }
                      onChange={(v) => set('timestamp_granularities', v)}
                    />
                  </Form.Item>
                  <Form.Item label={t('audio.chunkSize')}>
                    <InputNumber
                      min={1}
                      precision={0}
                      style={{ width: '100%' }}
                      max={caps.timestampChunkSeconds}
                      value={settings.chunk_size_s}
                      onChange={(v) => set('chunk_size_s', v)}
                    />
                  </Form.Item>
                </>
              )}
            {caps.supportsEnhancement && (
              <>
                {textField('hotword', 'hotword')}
                {textField('postprocess_hotwords', 'postprocessHotwords')}
              </>
            )}
          </>
        )}
      </Form>
    </FormContext.Provider>
  );
}
