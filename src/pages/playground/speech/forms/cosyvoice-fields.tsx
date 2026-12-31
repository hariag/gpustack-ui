import { convertFileToBase64 } from '@/utils/load-audio-file';
import {
  AudioOutlined,
  CheckCircleFilled,
  CloseCircleOutlined,
  FileTextOutlined,
  UploadOutlined
} from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import { Button, Form, Input, Radio, Tooltip } from 'antd';
import { useEffect, useRef, useState } from 'react';
import { AUDIO_SPEECH_TO_TEXT_API } from '../../apis';
import { sendMediaRequest } from '../../apis/media';
import { useFormContext } from '../../config/form-context';
import { customVoice, voiceLabel } from '../cosyvoice';
import styles from './cosyvoice.module.less';

type Translate = (key: string) => string;

function VoicePicker({
  voices,
  t,
  value,
  onChange
}: {
  voices: string[];
  t: Translate;
  value?: string;
  onChange?: (v: string) => void;
}) {
  return (
    <Radio.Group
      value={value}
      aria-label={t('voice')}
      className={styles.voices}
      onChange={(e) => onChange?.(e.target.value)}
    >
      {[...voices, customVoice].map((item, idx) => (
        <Radio
          key={item}
          value={item}
          className={styles.choice}
          title={voiceLabel(item, t)}
        >
          <span className={styles.choiceBody}>
            <span className={styles.symbol} data-color={idx % 2}>
              {item === customVoice ? (
                <AudioOutlined />
              ) : (
                <span className={styles.wave} aria-hidden>
                  {(idx % 2 ? [6, 14, 11, 18, 8] : [8, 12, 20, 12, 8]).map(
                    (height, i) => (
                      <i key={i} style={{ height }} />
                    )
                  )}
                </span>
              )}
            </span>
            <span className={styles.name}>{voiceLabel(item, t)}</span>
            {value === item && (
              <CheckCircleFilled className={styles.selected} />
            )}
          </span>
        </Radio>
      ))}
    </Radio.Group>
  );
}

function ReferenceInput({
  value,
  onChange,
  t,
  asr
}: {
  value?: string;
  onChange?: (audio?: string) => void;
  t: Translate;
  asr?: string;
}) {
  const form = Form.useFormInstance();
  const { onValuesChange } = useFormContext();
  const [file, setFile] = useState<File>();
  const [error, setError] = useState('');
  const [reading, setReading] = useState(false);
  const [busy, setBusy] = useState(false);
  const current = useRef<AbortController>();
  const input = useRef<HTMLInputElement>(null);
  const seq = useRef(0);
  useEffect(
    () => () => {
      seq.current++;
      current.current?.abort();
    },
    []
  );
  const transcript = (text: string) => {
    form.setFieldValue('ref_text', text);
    onValuesChange?.(
      { ref_text: text },
      { ...form.getFieldsValue(), ref_text: text }
    );
  };
  const choose = async (next?: File) => {
    const revision = ++seq.current;
    current.current?.abort();
    setBusy(false);
    setError('');
    setReading(false);
    if (file || value) {
      setFile(undefined);
      onChange?.(undefined);
      transcript('');
    }
    if (!next) return;
    if (
      !/\.(wav|mp3|m4a|flac|ogg)$/i.test(next.name) ||
      !next.size ||
      next.size > 10 * 1024 * 1024
    ) {
      setError(t('fileError'));
      return;
    }
    setReading(true);
    try {
      const raw = await convertFileToBase64(next);
      if (revision !== seq.current) return;
      const ext = next.name.split('.').pop()!.toLowerCase();
      const mime = ext === 'mp3' ? 'mpeg' : ext === 'm4a' ? 'mp4' : ext;
      setFile(next);
      onChange?.(raw.replace(/^data:[^;]*;/, 'data:audio/' + mime + ';'));
    } catch {
      if (revision === seq.current) setError(t('fileError'));
    } finally {
      if (revision === seq.current) setReading(false);
    }
  };
  const transcribe = async () => {
    if (!file || !asr || busy) return;
    const before = form.getFieldValue('ref_text');
    const controller = new AbortController();
    current.current = controller;
    setBusy(true);
    setError('');
    try {
      const data = await sendMediaRequest(
        AUDIO_SPEECH_TO_TEXT_API,
        { model: asr, file, response_format: 'json' },
        controller.signal,
        false
      );
      if (controller.signal.aborted) return;
      const text = (typeof data === 'string' ? data : data?.text)?.trim();
      if (!text) throw new Error('Empty');
      if (form.getFieldValue('ref_text') === before) transcript(text);
    } catch {
      if (!controller.signal.aborted) setError(t('asrError'));
    } finally {
      if (!controller.signal.aborted) setBusy(false);
    }
  };
  const text = Form.useWatch('ref_text', form);
  return (
    <div className={styles.upload}>
      <input
        ref={input}
        type="file"
        hidden
        accept=".wav,.mp3,.m4a,.flac,.ogg"
        onChange={(e) => {
          const next = e.target.files?.[0];
          if (next) void choose(next);
          e.target.value = '';
        }}
      />
      {value && file ? (
        <>
          <div className={styles.fileRow}>
            <span title={file.name}>{file.name}</span>
            <Button
              size="small"
              type="text"
              icon={<CloseCircleOutlined />}
              aria-label={t('remove')}
              onClick={() => void choose()}
            />
          </div>
          <audio
            aria-label={t('reference')}
            src={value}
            controls
            preload="metadata"
          />
          {asr && (
            <Tooltip title={asr}>
              <Button
                type="link"
                size="small"
                icon={<FileTextOutlined />}
                loading={busy}
                disabled={!!text?.trim()}
                onClick={() => void transcribe()}
              >
                {t('recognize')}
              </Button>
            </Tooltip>
          )}
        </>
      ) : (
        <Button
          block
          type="dashed"
          icon={<UploadOutlined />}
          loading={reading}
          onClick={() => input.current?.click()}
        >
          {t('upload')}
        </Button>
      )}
      {error && (
        <span role="alert" className={styles.error}>
          {error}
        </span>
      )}
    </div>
  );
}

export default function CosyVoiceFields({
  voices,
  asr
}: {
  voices: string[];
  asr?: string;
}) {
  const form = Form.useFormInstance();
  const manual = Form.useWatch('voice', form) === customVoice || !voices.length;
  const intl = useIntl();
  const t = (key: string) => intl.formatMessage({ id: 'speechVoice.' + key });
  return (
    <div className={styles.controls}>
      <h3>{t('voice')}</h3>
      <Form.Item
        name="voice"
        style={{ marginBottom: 8 }}
        rules={[{ required: true, message: t('pick') }]}
      >
        <VoicePicker voices={voices} t={t} />
      </Form.Item>
      <p>{t(manual ? 'customHint' : 'presetHint')}</p>
      {manual && (
        <>
          <div className={styles.required}>{t('reference')}</div>
          <Form.Item
            name="ref_audio"
            preserve={false}
            rules={[{ required: true, message: t('requiredAudio') }]}
            style={{ marginBottom: 12 }}
          >
            <ReferenceInput t={t} asr={asr} />
          </Form.Item>
          <div className={styles.required}>{t('transcript')}</div>
          <Form.Item
            name="ref_text"
            preserve={false}
            rules={[
              { required: true, whitespace: true, message: t('requiredText') }
            ]}
            style={{ marginBottom: 14 }}
          >
            <Input.TextArea
              aria-label={t('transcript')}
              placeholder={t('transcriptHint')}
              autoSize={{ minRows: 2, maxRows: 5 }}
              maxLength={1024}
            />
          </Form.Item>
        </>
      )}
    </div>
  );
}
