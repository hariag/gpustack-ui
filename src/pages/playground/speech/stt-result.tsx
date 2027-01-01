import { FileTextOutlined, UserOutlined } from '@ant-design/icons';
import { CopyButton } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Segmented, Spin, Tag } from 'antd';
import { useState } from 'react';
import {
  formatAudioOperationResult,
  type AudioOperation
} from '../config/audio-operations';

type Segment = {
  text?: string;
  start?: number;
  end?: number;
  speaker?: string | number;
  spk_embedding?: number[];
};
function time(seconds?: number) {
  if (seconds == null || !Number.isFinite(seconds)) return '–';
  const ms = Math.round(seconds * 1000);
  return (
    String(Math.floor(ms / 60000)).padStart(2, '0') +
    ':' +
    ((ms % 60000) / 1000).toFixed(3).padStart(6, '0')
  );
}

export default function SpeechResult({
  value,
  operation,
  loading
}: {
  value?: any;
  operation: AudioOperation;
  loading: boolean;
}) {
  const intl = useIntl();
  const t = (id: string) =>
    intl.formatMessage({ id: 'playground.audio.' + id });
  const [view, setView] = useState<string>();
  const segments: Segment[] = Array.isArray(value?.segments)
    ? value.segments
    : [];
  const text = typeof value === 'string' ? value : value?.text;
  const hasText =
    !!text || operation === 'transcription' || operation === 'punctuation';
  const choices = [
    ...(hasText ? [{ value: 'text', label: t('text') }] : []),
    ...(segments.length || !hasText
      ? [{ value: 'details', label: t('details') }]
      : []),
    { value: 'json', label: 'JSON' }
  ];
  const tab = choices.find((c) => c.value === view)?.value || choices[0].value;
  const copy =
    tab === 'text'
      ? text
      : tab === 'details'
        ? JSON.stringify(segments, null, 2)
        : JSON.stringify(value, null, 2);
  const result =
    tab === 'json'
      ? copy
      : (text ?? formatAudioOperationResult(operation, value));
  return (
    <section className="tf-media-pane">
      <div className="tf-media-head">
        <h3>{t('result')}</h3>
        {value !== undefined && copy && (
          <CopyButton text={copy} type="text" size="small" />
        )}
      </div>
      <Segmented value={tab} options={choices} onChange={setView} />
      <div className="tf-media-body ais-scroll-region" aria-busy={loading}>
        {value === undefined ? (
          <div className="tf-media-empty">
            {loading ? (
              <Spin />
            ) : (
              <>
                <FileTextOutlined />
                <span>{t('empty')}</span>
              </>
            )}
          </div>
        ) : tab === 'details' && segments.length ? (
          segments.map((segment, i) => (
            <div className="tf-media-segment" key={i}>
              <div>
                <span>
                  {time(segment.start)} – {time(segment.end)}
                </span>
                {segment.speaker != null && (
                  <Tag color="blue" icon={<UserOutlined />}>
                    {segment.speaker}
                  </Tag>
                )}
                {segment.spk_embedding?.length ? (
                  <Tag>
                    {t('speakerEmbedding.result')} ·{' '}
                    {segment.spk_embedding.length}
                  </Tag>
                ) : null}
              </div>
              {segment.text && <p>{segment.text}</p>}
            </div>
          ))
        ) : (
          <pre className={tab === 'text' ? 'tf-media-text' : ''}>
            {result || '[]'}
          </pre>
        )}
      </div>
    </section>
  );
}
