import { setRouteCache } from '@/atoms/route-cache';
import routeCachekey from '@/config/route-cachekey';
import { readAudioFile } from '@/utils/load-audio-file';
import {
  AudioOutlined,
  InboxOutlined,
  PlayCircleOutlined,
  StopOutlined
} from '@ant-design/icons';
import { AudioAnimation, AudioPlayer } from '@tokenflash/core-ui';
import { useIntl, useSearchParams } from '@umijs/max';
import { Alert, Button, Input, Segmented, Upload } from 'antd';
import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState
} from 'react';
import { sendMediaRequest } from '../apis/media';
import AudioInput from '../components/audio-input';
import RightContainer from '../components/right-container';
import SampleInput from '../components/sample-input';
import ViewCommonCode from '../components/view-common-code';
import { SpeechToTextFormat } from '../config';
import {
  AUDIO_OPERATION_OPTIONS,
  AUDIO_PUNCTUATION_EXAMPLE_TEXT,
  audioFields,
  getASRModelCapabilities,
  getAudioOperationDefinition,
  type AudioOperation
} from '../config/audio-operations';
import usePlaygroundAssistantContext from '../hooks/use-assistant-context';
import { useMediaTask } from '../hooks/use-media-task';
import '../style/media.less';
import { mediaCode } from '../view-code/media';
import STTForm from './forms/stt-form';
import SpeechResult from './stt-result';

interface Props {
  active: boolean;
  modelList: Global.BaseOption<string>[];
  ref?: any;
}
type Clip = { file: File; url: string; duration: number };
const defaults = {
  language: 'auto',
  enhance: true,
  enable_dedup: true,
  return_diagnostics: false,
  return_spk_embedding: false,
  stream: false,
  response_format: 'verbose_json'
};

const GroundSTT: React.FC<Props> = forwardRef(({ modelList, active }, ref) => {
  const intl = useIntl();
  const t = (key: string) =>
    intl.formatMessage({ id: 'playground.audio.' + key });
  const [search] = useSearchParams();
  const requested = search.get('type') === 'stt' ? search.get('model') : null;
  const [model, setModel] = useState(requested);
  const [operation, setOperation] = useState<AudioOperation>('transcription');
  const [settings, setSettings] = useState<Record<string, any>>(defaults);
  const [text, setText] = useState('');
  const [clip, setClip] = useState<Clip>();
  const [preparing, setPreparing] = useState(false);
  const uploadSequence = useRef(0);
  const [show, setShow] = useState(false);
  const [collapse, setCollapse] = useState(false);
  const canRecord =
    window.isSecureContext && !!navigator.mediaDevices?.getUserMedia;
  const [recording, setRecording] = useState(false);
  const [permission, setPermission] = useState(true);
  const [chunks, setChunks] = useState<any>();
  const { result, loading, error, setError, stop, reset, run } =
    useMediaTask<unknown>();
  const enhanced = modelList.find(
    (item) => getASRModelCapabilities(item).supportsEnhancement
  );
  const selected =
    modelList.find((item) => item.value === model) ?? enhanced ?? modelList[0];
  const name = selected?.value || '';
  const caps = getASRModelCapabilities(selected);
  const supported = operation === 'transcription' || caps.supportsEnhancement;
  const definition = getAudioOperationDefinition(operation);
  const { usage, endpoint } = definition;
  const isText = definition.input === 'text';
  const fields = audioFields(
    operation,
    name || '<model>',
    text,
    settings,
    caps
  );
  const ready =
    !!name &&
    supported &&
    !recording &&
    !preparing &&
    (isText ? !!text.trim() : !!clip);
  usePlaygroundAssistantContext('speech', 'stt', name, active);
  useImperativeHandle(ref, () => ({
    viewCode: () => setShow(true),
    setCollapse: () => setCollapse((v) => !v),
    collapse
  }));
  useEffect(() => {
    setModel(requested);
  }, [requested]);
  useEffect(() => {
    setSettings({ ...defaults, language: selected?.meta?.language || 'auto' });
    reset();
  }, [name, selected?.meta?.language, reset]);
  useEffect(
    () => () => {
      uploadSequence.current++;
    },
    []
  );
  useEffect(
    () => () => {
      if (clip) URL.revokeObjectURL(clip.url);
    },
    [clip]
  );
  useEffect(() => {
    if (!loading) return;
    const key = routeCachekey['/playground/speech'];
    setRouteCache(key, true);
    return () => {
      setRouteCache(key, false);
    };
  }, [loading]);
  const changeOperation = (value: AudioOperation) => {
    reset();
    if (value !== 'transcription' && !caps.supportsEnhancement && enhanced)
      setModel(enhanced.value);
    setOperation(value);
  };
  const upload = async (file: File) => {
    const id = ++uploadSequence.current;
    reset();
    setClip(undefined);
    setPreparing(true);
    try {
      const { url, duration } = await readAudioFile(file);
      if (id === uploadSequence.current) setClip({ file, url, duration });
      else URL.revokeObjectURL(url);
    } catch {
      if (id === uploadSequence.current) setError(t('error'));
    } finally {
      if (id === uploadSequence.current) setPreparing(false);
    }
  };
  useEffect(() => {
    if (!active) setRecording(false);
  }, [active]);
  const onRecord = useCallback(
    (start: boolean) => {
      setRecording(start);
      if (start) {
        reset();
        setClip(undefined);
        setChunks(undefined);
      }
    },
    [reset]
  );
  const onAudioData = useCallback(
    (data: {
      chunks: Blob | Blob[];
      url: string;
      name: string;
      duration: number;
      type: string;
    }) => {
      const parts = Array.isArray(data.chunks) ? data.chunks : [data.chunks];
      const file = new File(parts, data.name, { type: data.type });
      if (file.size)
        setClip({
          file,
          url: URL.createObjectURL(file),
          duration: data.duration
        });
    },
    []
  );
  const analyse = useCallback(
    (data: any, analyser: any) => setChunks({ data, analyser }),
    []
  );
  const submit = () =>
    run(
      (signal, update) =>
        sendMediaRequest(
          endpoint,
          isText ? fields : { ...fields, file: clip?.file },
          signal,
          definition.encoding === 'json',
          (value) => update({ text: value })
        ),
      t('error')
    );
  const sample = () =>
    mediaCode({
      url: window.location.origin + endpoint,
      fields:
        isText && !text.trim()
          ? { ...fields, text: AUDIO_PUNCTUATION_EXAMPLE_TEXT }
          : fields,
      files: isText
        ? undefined
        : [{ key: 'file', name: clip?.file.name || 'audio.wav' }]
    });

  return (
    <div className="tf-speech-workspace">
      <div className="tf-media-main">
        <section className="tf-media-pane tf-media-usage">
          <Segmented
            value={operation}
            disabled={recording || preparing}
            options={AUDIO_OPERATION_OPTIONS.map((item) => ({
              value: item.value,
              label: intl.formatMessage({ id: item.label })
            }))}
            onChange={changeOperation}
          />
          <div className="tf-media-explanation">
            <div>
              <h3>{intl.formatMessage({ id: usage.title })}</h3>
              <p>{intl.formatMessage({ id: usage.description })}</p>
            </div>
            <div className="tf-media-endpoint">
              <code>POST {endpoint}</code>
              <small>
                {t('usage.output')} · {intl.formatMessage({ id: usage.output })}
              </small>
            </div>
          </div>
        </section>
        <div className="tf-media-columns">
          <section className="tf-media-pane">
            <div className="tf-media-head">
              <h3>{t(isText ? 'textSource' : 'source')}</h3>
              {isText ? (
                <Button
                  type="link"
                  size="small"
                  disabled={
                    loading ||
                    (!!text.trim() && text !== AUDIO_PUNCTUATION_EXAMPLE_TEXT)
                  }
                  onClick={() => {
                    reset();
                    setText(AUDIO_PUNCTUATION_EXAMPLE_TEXT);
                  }}
                >
                  {t('example.load')}
                </Button>
              ) : !clip && !loading && !recording && !preparing ? (
                <SampleInput
                  kind="audio"
                  onLoad={(file) => void upload(file)}
                  onError={setError}
                />
              ) : (
                <Button
                  type="link"
                  size="small"
                  disabled={loading || !clip}
                  onClick={() => {
                    reset();
                    setClip(undefined);
                  }}
                >
                  {intl.formatMessage({ id: 'playground.ocr.clear' })}
                </Button>
              )}
            </div>
            <div className="tf-media-body ais-scroll-region">
              {isText ? (
                <Input.TextArea
                  value={text}
                  disabled={loading}
                  autoSize={{ minRows: 8, maxRows: 18 }}
                  placeholder={t('operation.text.placeholder')}
                  onChange={(e) => {
                    reset();
                    setText(e.target.value);
                  }}
                />
              ) : (
                <>
                  {!recording && (
                    <Upload.Dragger
                      maxCount={1}
                      showUploadList={false}
                      disabled={loading || preparing}
                      accept={SpeechToTextFormat.join(',')}
                      beforeUpload={(file) => {
                        void upload(file);
                        return Upload.LIST_IGNORE;
                      }}
                    >
                      <div className="tf-media-upload">
                        <InboxOutlined />
                        <strong>{t('upload')}</strong>
                        <span>
                          {SpeechToTextFormat.map((f) =>
                            f.slice(1).toUpperCase()
                          ).join(' · ')}
                        </span>
                      </div>
                    </Upload.Dragger>
                  )}
                  {recording && chunks && (
                    <AudioAnimation
                      fixedHeight
                      height={82}
                      width={320}
                      analyserData={chunks}
                    />
                  )}
                  {!loading && !preparing && active && (
                    <div className="tf-media-record">
                      {canRecord ? (
                        <>
                          <AudioInput
                            type="default"
                            voiceActivity
                            onAudioData={onAudioData}
                            onAudioPermission={setPermission}
                            onAnalyse={analyse}
                            onRecord={onRecord}
                          />
                          <span>
                            {t(
                              !permission
                                ? 'enablemic'
                                : recording
                                  ? 'stoprecord'
                                  : 'startrecord'
                            )}
                          </span>
                        </>
                      ) : (
                        <>
                          <AudioOutlined />
                          <span>{t('recording.https')}</span>
                        </>
                      )}
                    </div>
                  )}
                  {clip && (
                    <div className="tf-media-player">
                      <AudioPlayer
                        key={clip.url}
                        url={clip.url}
                        name={clip.file.name}
                        duration={clip.duration}
                      />
                    </div>
                  )}
                </>
              )}
            </div>
            {!supported && (
              <Alert type="warning" showIcon message={t('unsupported')} />
            )}
            {error && (
              <Alert
                type="error"
                showIcon
                message={error}
                closable
                onClose={() => setError(undefined)}
              />
            )}
            {loading ? (
              <Button size="large" block icon={<StopOutlined />} onClick={stop}>
                {t('button.stop')}
              </Button>
            ) : (
              <Button
                type="primary"
                size="large"
                block
                loading={preparing}
                icon={
                  operation === 'transcription' ? (
                    <AudioOutlined />
                  ) : (
                    <PlayCircleOutlined />
                  )
                }
                onClick={submit}
                disabled={!ready}
              >
                {t(operation === 'transcription' ? 'button.generate' : 'run')}
              </Button>
            )}
          </section>
          <SpeechResult
            key={name + operation}
            value={result}
            operation={operation}
            loading={loading}
          />
        </div>
      </div>
      <RightContainer collapsed={collapse}>
        <STTForm
          modelList={modelList}
          selected={selected}
          operation={operation}
          settings={settings}
          onChange={setSettings}
          loading={loading || recording}
          onModelChange={setModel}
        />
      </RightContainer>
      {show && (
        <ViewCommonCode
          open
          onCancel={() => setShow(false)}
          viewCodeContent={sample()}
          title={intl.formatMessage({ id: 'playground.viewcode' })}
        />
      )}
    </div>
  );
});

export default GroundSTT;
