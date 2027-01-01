import { pcmToWav } from '@/utils/pcm-to-wav';
import { useIntl } from '@umijs/max';
import { useMemoizedFn } from 'ahooks';
import { useEffect, useRef, useState } from 'react';
import { textToSpeech } from '../../apis';
import { extractErrorMessage } from '../../config';

interface UseNonStreamTTSParams {
  onSuccess?: (result: { url: string; type: string }) => void;
  onError?: (error: any) => void;
}

interface TTSParams {
  model: string;
  voice: string;
  response_format: string;
  speed?: number;
  input: string;
  [key: string]: any;
}

async function playableAudio(blob: Blob, format: string) {
  if (!blob.size) return;
  const mime = blob.type.split(';')[0].trim().toLowerCase();
  const binary = mime === 'application/octet-stream';
  if (mime === 'audio/pcm' || (binary && format === 'pcm')) {
    if (blob.size % 2) return;
    return pcmToWav(await blob.arrayBuffer());
  }
  if (binary && (format === 'mp3' || format === 'wav')) {
    return blob.slice(
      0,
      blob.size,
      format === 'wav' ? 'audio/wav' : 'audio/mpeg'
    );
  }
  return mime.startsWith('audio/') ? blob : undefined;
}

export const useNonStreamTTS = (params?: UseNonStreamTTSParams) => {
  const intl = useIntl();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  const generate = useMemoizedFn(async (ttsParams: TTSParams) => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    const { signal } = controller;
    try {
      setLoading(true);
      setError(null);

      const res: any = await textToSpeech({
        data: ttsParams,
        signal
      });
      if (signal.aborted) return null;
      if (!res?.audioBlob || res?.error) {
        throw new Error(extractErrorMessage(res));
      }

      const audio = await playableAudio(
        res.audioBlob,
        ttsParams.response_format
      );
      if (signal.aborted) return null;
      if (!audio) {
        throw new Error(intl.formatMessage({ id: 'playground.audio.error' }));
      }
      params?.onSuccess?.({
        url: URL.createObjectURL(audio),
        type: audio.type
      });
      return res;
    } catch (err: any) {
      if (signal.aborted || err?.name === 'AbortError') return null;
      const errorMessage =
        err instanceof TypeError
          ? intl.formatMessage({ id: 'models.search.networkerror' })
          : extractErrorMessage(err?.response?.data || err);
      setError({ error: true, errorMessage });
      params?.onError?.(errorMessage);
      return null;
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  });

  const abort = useMemoizedFn(() => {
    controllerRef.current?.abort();
    setLoading(false);
  });

  return {
    generate,
    abort,
    loading,
    error
  };
};
