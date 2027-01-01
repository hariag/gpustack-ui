import { setRouteCache } from '@/atoms/route-cache';
import routeCachekey from '@/config/route-cachekey';
import { AlertInfo, IconFont, SpeechContent } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Button, Spin } from 'antd';
import _ from 'lodash';
import React, {
  forwardRef,
  useImperativeHandle,
  useMemo,
  useRef,
  useState
} from 'react';
import { AUDIO_TEXT_TO_SPEECH_API } from '../apis';
import MessageInput from '../components/message-input';
import RightContainer from '../components/right-container';
import ViewCommonCode from '../components/view-common-code';
import { MessageItem } from '../config/types';
import usePlaygroundAssistantContext from '../hooks/use-assistant-context';
import '../style/ground-llm.less';
import '../style/system-message-wrap.less';
import { TextToSpeechCode } from '../view-code/audio';
import {
  customVoice,
  isCosyVoice3,
  voiceError,
  voiceLabel,
  voiceParams
} from './cosyvoice';
import studioStyles from './forms/cosyvoice.module.less';
import TTSDataForm from './forms/tts-form';
import { useNonStreamTTS, useStreamTTS } from './hooks';

interface MessageProps {
  active: boolean;
  modelList: Global.BaseOption<string>[];
  asrModel?: string;
  loaded?: boolean;
  ref?: any;
}

const GroundTTS: React.FC<MessageProps> = forwardRef((props, ref) => {
  const { modelList, active } = props;
  const messageId = useRef<number>(0);
  const [messageList, setMessageList] = useState<
    {
      input: string;
      voice: string;
      format: string;
      speed: number;
      uid: number;
      autoplay: boolean;
      audioUrl: string;
    }[]
  >([]);
  const intl = useIntl();
  const [parameters, setParams] = useState<any>({
    model: '',
    voice: '',
    response_format: 'mp3'
  });
  usePlaygroundAssistantContext('speech', 'tts', parameters.model, active);

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tokenResult, setTokenResult] = useState<any>(null);
  const [collapse, setCollapse] = useState(false);
  const checkvalueRef = useRef<any>(true);
  const [currentPrompt, setCurrentPrompt] = useState<string>('');
  const formRef = useRef<any>(null);
  const inputRef = useRef<{ appendPrompt: (text: string) => void }>(null);

  const nonStreamTTS = useNonStreamTTS({
    onSuccess: (result) => {
      setMessageList([
        {
          input: currentPrompt,
          voice: currentVoice,
          format: parameters.response_format,
          speed: parameters.speed,
          uid: messageId.current,
          autoplay: checkvalueRef.current,
          audioUrl: result.url
        }
      ]);
    },
    onError: (error) => {
      setTokenResult({
        error: true,
        errorMessage: error
      });
      setMessageList([]);
    }
  });

  const playerRef = useRef<any>(null);

  const streamTTS = useStreamTTS({
    playerRef: playerRef,
    onUrlReady: (url) => {
      // Update messageList with stream URL when it's ready
      setMessageList((prev) => {
        if (prev.length > 0) {
          const updated = [...prev];
          updated[updated.length - 1].audioUrl = url;
          return updated;
        }
        return prev;
      });
    },
    onComplete: (audioUrl) => {
      setMessageList((prev) => {
        if (prev.length > 0) {
          const updated = [...prev];
          updated[updated.length - 1].audioUrl = audioUrl;
          return updated;
        }
        return prev;
      });
    },
    onError: (error) => {
      setTokenResult({
        error: true,
        errorMessage: error.message || _.toString(error)
      });
      setMessageList([]);
    }
  });

  // Playback of a PCM stream is owned by the stream player, not by an audio
  // element, so the player component reports its pause / resume back here.
  const handleOnPlay = () => {
    streamTTS.resume();
  };

  const handleOnPause = () => {
    streamTTS.pause();
  };

  useImperativeHandle(ref, () => {
    return {
      viewCode() {
        setShow(true);
      },
      setCollapse() {
        setCollapse(!collapse);
      },
      collapse: collapse
    };
  });

  const voiceText = (key: string) =>
    intl.formatMessage({ id: 'speechVoice.' + key });
  const cosy = isCosyVoice3(
    parameters.model,
    modelList.find((item) => item.value === parameters.model)?.meta
  );
  const currentVoice = cosy
    ? voiceLabel(parameters.voice, voiceText)
    : parameters.voice;

  const viewCodeContent = useMemo(() => {
    if (!show) return { curlCode: '', pythonCode: '', nodeJsCode: '' };
    return TextToSpeechCode({
      api: AUDIO_TEXT_TO_SPEECH_API,
      parameters: {
        ...voiceParams(parameters, cosy),
        input: currentPrompt
      }
    });
  }, [parameters, currentPrompt, cosy, show]);

  const setMessageId = () => {
    messageId.current = messageId.current + 1;
  };

  const handleStopConversation = () => {
    nonStreamTTS.abort();
    streamTTS.abort();
    setLoading(false);
  };

  const handleInputChange = (e: any) => {
    setCurrentPrompt(e.target.value);
  };

  const submitMessage = async (values: Record<string, any>) => {
    try {
      setLoading(true);
      setMessageId();
      setTokenResult(null);
      const inputText = currentPrompt;
      setCurrentPrompt(inputText);
      setMessageList([]);

      setRouteCache(routeCachekey['/playground/speech'], true);

      const params: any = {
        ...voiceParams(values, cosy),
        input: inputText
      };

      // Choose stream or non-stream based on parameters
      if (params.stream) {
        // Stream mode: create initial message entry, URL will be set via onUrlReady callback
        setMessageList([
          {
            input: inputText,
            voice: currentVoice,
            format: parameters.response_format,
            speed: parameters.speed,
            uid: messageId.current,
            autoplay: false,
            audioUrl: '' // Will be updated via onUrlReady callback
          }
        ]);
        await streamTTS.generate(params);
      } else {
        // Non-stream mode: get complete audio URL
        await nonStreamTTS.generate(params);
      }
    } catch (error: any) {
      console.error('Error generating TTS:', error);
      setTokenResult({
        error: true,
        errorMessage: error?.message || 'Unknown error'
      });
    } finally {
      setLoading(false);
      setRouteCache(routeCachekey['/playground/speech'], false);
    }
  };
  const handleClear = () => {
    setMessageId();
    setMessageList([]);
    setTokenResult(null);
  };

  const handleSendMessage = (message: Omit<MessageItem, 'uid'>) => {
    formRef.current?.form.submit();
  };

  const handleCloseViewCode = () => {
    setShow(false);
  };

  const updatateParams = (values: Record<string, any>) => {
    setTokenResult(null);
    setParams(values);
  };

  const handleOnCheckChange = (e: any) => {
    checkvalueRef.current = e.target.checked;
  };

  return (
    <div className="ground-left-wrapper media-workspace">
      <div className="ground-left">
        <div className="message-list-wrap">
          <div
            style={{
              height: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <div className="content" style={{ maxWidth: 1000 }}>
              {messageList.length ? (
                <SpeechContent
                  dataList={messageList}
                  loading={loading}
                  onPlay={handleOnPlay}
                  onPause={handleOnPause}
                  playerRef={playerRef}
                  streamPlayer={{
                    isPlaying: streamTTS.isPlaying,
                    currentTime: streamTTS.currentTime,
                    duration: streamTTS.duration,
                    downloadUrl: streamTTS.downloadUrl,
                    onSeek: streamTTS.seek
                  }}
                  analyserData={streamTTS.audioChunks}
                />
              ) : cosy ? (
                <div className={studioStyles.studio}>
                  <div className={studioStyles.signal} aria-hidden>
                    {[
                      6, 9, 13, 9, 18, 24, 13, 28, 39, 19, 12, 34, 48, 67, 44,
                      22, 41, 71, 56, 29, 42, 50, 26, 16, 27, 58, 76, 43, 22,
                      38, 46, 28, 10, 19, 32, 14, 8, 18, 12, 7, 5
                    ].map((height, i) => (
                      <i
                        key={i}
                        style={{
                          height,
                          opacity: 0.45 + height / 140,
                          backgroundColor:
                            'hsl(' + (228 - i * 1.04) + ',84%,55%)'
                        }}
                      />
                    ))}
                  </div>
                  <h3>{voiceText(loading ? 'creating' : 'studio')}</h3>
                  <p>
                    {!parameters.voice
                      ? voiceText('pick')
                      : parameters.voice === customVoice
                        ? voiceText('customHint')
                        : intl.formatMessage(
                            { id: 'speechVoice.selected' },
                            { voice: currentVoice }
                          )}
                  </p>
                  {!loading && !currentPrompt && (
                    <Button
                      onClick={() => {
                        const text = voiceText('example');
                        inputRef.current?.appendPrompt(text);
                        setCurrentPrompt(text);
                      }}
                    >
                      {voiceText('fillExample')}
                    </Button>
                  )}
                </div>
              ) : (
                <div className="flex-column font-size-14 flex-center gap-20 hold-wrapper">
                  <span>
                    <IconFont
                      type="icon-audio"
                      className="font-size-32 text-secondary"
                    ></IconFont>
                  </span>
                  <span>
                    {intl.formatMessage({
                      id: 'playground.audio.texttospeech.tips'
                    })}
                  </span>
                </div>
              )}
              {loading && (
                <Spin size="small">
                  <div style={{ height: '46px' }}></div>
                </Spin>
              )}
            </div>
          </div>
        </div>
        {tokenResult && (
          <div style={{ minHeight: 40 }}>
            <AlertInfo
              type="danger"
              message={
                cosy
                  ? voiceError(tokenResult?.errorMessage, voiceText)
                  : tokenResult?.errorMessage
              }
            ></AlertInfo>
          </div>
        )}
        <div className="ground-left-footer">
          <MessageInput
            ref={inputRef}
            variant="card"
            actions={['check']}
            checkLabel={intl.formatMessage({
              id: 'playground.toolbar.autoplay'
            })}
            placeholer={intl.formatMessage({
              id: 'playground.input.text.holder'
            })}
            defaultSize={{
              minRows: 2,
              maxRows: 6
            }}
            title={intl.formatMessage({ id: 'playground.audio.textinput' })}
            onCheck={handleOnCheckChange}
            loading={loading}
            disabled={!parameters.model}
            isEmpty={true}
            handleSubmit={handleSendMessage}
            handleAbortFetch={handleStopConversation}
            onInputChange={handleInputChange}
            clearAll={handleClear}
            shouldResetMessage={false}
          />
        </div>
      </div>
      <RightContainer collapsed={collapse}>
        <TTSDataForm
          ref={formRef}
          modelList={modelList}
          asrModel={props.asrModel}
          onFinish={submitMessage}
          onFinishFailed={() => {
            if (cosy) {
              setCollapse(false);
              setTokenResult({
                error: true,
                errorMessage: voiceText(
                  parameters.voice ? 'invalidReference' : 'pick'
                )
              });
            }
          }}
          updatateParams={updatateParams}
        />
      </RightContainer>
      <ViewCommonCode
        open={show}
        viewCodeContent={viewCodeContent}
        onCancel={handleCloseViewCode}
        title={intl.formatMessage({ id: 'playground.viewcode' })}
      ></ViewCommonCode>
    </div>
  );
});

export default GroundTTS;
