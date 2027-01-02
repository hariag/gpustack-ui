export type AudioOperation =
  | 'transcription'
  | 'vad'
  | 'punctuation'
  | 'diarization';

export type AudioOperationInput = 'audio' | 'text';
export type AudioOperationEncoding = 'multipart' | 'json';
export type AudioOperationResponse = 'text' | 'json';
export type AudioOperationKind = 'end_to_end' | 'atomic';

export interface AudioOperationUsage {
  title: string;
  description: string;
  input: string;
  output: string;
}

export interface AudioOperationDefinition {
  endpoint: string;
  input: AudioOperationInput;
  encoding: AudioOperationEncoding;
  response: AudioOperationResponse;
  label: string;
  kind: AudioOperationKind;
  usage: AudioOperationUsage;
}

export interface ASRModelCapabilities {
  audioProfile?: string;
  supportsEnhancement: boolean;
  supportsTimestamp: boolean;
  supportsStreaming: boolean;
  supportsSpeakerEmbedding: boolean;
  timestampGranularities: string[];
  timestampChunkSeconds?: number;
}

export const DEFAULT_ASR_MODEL_CAPABILITIES: ASRModelCapabilities = {
  supportsEnhancement: false,
  supportsTimestamp: false,
  supportsStreaming: false,
  supportsSpeakerEmbedding: false,
  timestampGranularities: []
};

export const getASRModelCapabilities = (
  model?: Global.BaseOption<string>
): ASRModelCapabilities => {
  const meta = { ...model?.meta, ...model?.meta?.tokenflash };
  const enhanced =
    meta.customer_asr_compatible === true ||
    meta.audio_profile === 'funasr_customer_compatible';
  return {
    supportsEnhancement: enhanced,
    audioProfile: meta.audio_profile,
    supportsTimestamp: meta.supports_timestamp === true,
    supportsStreaming:
      meta.supports_streaming ?? (!enhanced && !meta.audio_profile),
    supportsSpeakerEmbedding: meta.supports_speaker_embedding === true,
    timestampGranularities: Array.isArray(meta.timestamp_granularities)
      ? meta.timestamp_granularities
      : [],
    timestampChunkSeconds:
      meta.forced_aligner?.max_chunk_seconds || meta.timestamp_chunk_seconds
  };
};

export const ASR_TIMESTAMP_GRANULARITY_OPTIONS = [
  { label: 'word', value: 'word' },
  { label: 'character', value: 'character' }
];

export const AUDIO_OPERATION_DEFINITIONS: Record<
  AudioOperation,
  AudioOperationDefinition
> = {
  transcription: {
    endpoint: '/v1/audio/transcriptions',
    input: 'audio',
    encoding: 'multipart',
    response: 'text',
    label: 'playground.audio.operation.transcription',
    kind: 'end_to_end',
    usage: {
      title: 'playground.audio.usage.transcription.title',
      description: 'playground.audio.usage.transcription.description',
      input: 'playground.audio.usage.transcription.input',
      output: 'playground.audio.usage.transcription.output'
    }
  },
  vad: {
    endpoint: '/v1/audio/vad',
    input: 'audio',
    encoding: 'multipart',
    response: 'json',
    label: 'playground.audio.operation.vad',
    kind: 'atomic',
    usage: {
      title: 'playground.audio.usage.vad.title',
      description: 'playground.audio.usage.vad.description',
      input: 'playground.audio.usage.vad.input',
      output: 'playground.audio.usage.vad.output'
    }
  },
  punctuation: {
    endpoint: '/v1/text/punctuation',
    input: 'text',
    encoding: 'json',
    response: 'text',
    label: 'playground.audio.operation.punctuation',
    kind: 'atomic',
    usage: {
      title: 'playground.audio.usage.punctuation.title',
      description: 'playground.audio.usage.punctuation.description',
      input: 'playground.audio.usage.punctuation.input',
      output: 'playground.audio.usage.punctuation.output'
    }
  },
  diarization: {
    endpoint: '/v1/audio/diarization',
    input: 'audio',
    encoding: 'multipart',
    response: 'json',
    label: 'playground.audio.operation.diarization',
    kind: 'atomic',
    usage: {
      title: 'playground.audio.usage.diarization.title',
      description: 'playground.audio.usage.diarization.description',
      input: 'playground.audio.usage.diarization.input',
      output: 'playground.audio.usage.diarization.output'
    }
  }
};

export const AUDIO_MODEL_PLACEHOLDER = '<selected-model>';
const punctuationSamples: Record<string, string> = {
  'zh-CN':
    '小闪今天的模型发布顺利吗新副本已经就绪我们正在分批切换流量接下来请关注请求延迟和错误率',
  'en-US':
    'Flash how did the model rollout go today the new replicas are ready we are shifting traffic gradually please watch the latency and error rate',
  'ja-JP':
    'Flash 今日のモデルのリリースは順調ですか新しいレプリカの準備が整い段階的にトラフィックを切り替えています引き続き応答時間とエラー率を確認してください',
  'ko-KR':
    'Flash 오늘 모델 배포는 잘 진행됐나요 새 복제본이 준비되어 트래픽을 단계적으로 전환하고 있습니다 앞으로도 응답 시간과 오류율을 확인해 주세요'
};

export const punctuationSample = (locale: string) =>
  punctuationSamples[locale] ?? punctuationSamples['zh-CN'];

export const AUDIO_TRANSCRIPTION_EXAMPLE_PARAMETERS = {
  language: 'auto',
  enhance: 'true',
  enable_dedup: 'true',
  response_format: 'verbose_json',
  return_diagnostics: 'false',
  return_spk_embedding: 'false'
} as const;

export const normalizeASRTranscriptionParameters = (
  parameters: Record<string, any> = {},
  capabilities?: ASRModelCapabilities
) => {
  const normalized = { ...parameters };
  const embeddingEnabled =
    normalized.return_spk_embedding === true ||
    normalized.return_spk_embedding === 'true';

  if (capabilities && !capabilities.supportsSpeakerEmbedding) {
    delete normalized.return_spk_embedding;
  } else if (embeddingEnabled) {
    normalized.return_spk_embedding = 'true';
    normalized.response_format = 'verbose_json';
  }

  return normalized;
};

export const getSpeakerEmbeddingSegments = (result: any) => {
  if (
    !result ||
    typeof result !== 'object' ||
    !Array.isArray(result.segments)
  ) {
    return [];
  }
  return result.segments.filter((segment: any) =>
    Array.isArray(segment?.spk_embedding)
  );
};

export const getAudioOperationExample = (
  operation: AudioOperation,
  currentParameters: Record<string, any> = {},
  currentText = '',
  capabilities?: ASRModelCapabilities,
  locale = 'zh-CN'
) => {
  const model = currentParameters.model || AUDIO_MODEL_PLACEHOLDER;

  if (operation === 'transcription') {
    const parameters = normalizeASRTranscriptionParameters(
      Object.fromEntries(
        Object.entries({
          ...AUDIO_TRANSCRIPTION_EXAMPLE_PARAMETERS,
          ...currentParameters,
          model
        }).filter(
          ([, value]) => value !== undefined && value !== null && value !== ''
        )
      ),
      capabilities
    );
    return { parameters, text: '' };
  }

  if (operation === 'punctuation') {
    return {
      parameters: { model },
      text: currentText.trim() || punctuationSample(locale)
    };
  }

  return { parameters: { model }, text: '' };
};

export const AUDIO_OPERATION_OPTIONS = (
  Object.keys(AUDIO_OPERATION_DEFINITIONS) as AudioOperation[]
).map((value) => ({
  value,
  label: AUDIO_OPERATION_DEFINITIONS[value].label
}));

export const getAudioOperationDefinition = (operation: AudioOperation) =>
  AUDIO_OPERATION_DEFINITIONS[operation];

export const buildAudioOperationFormData = (data: Record<string, any>) => {
  const formData = new FormData();
  Object.entries(data).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    if (typeof Blob !== 'undefined' && value instanceof Blob) {
      const fileName =
        typeof File !== 'undefined' && value instanceof File
          ? value.name
          : undefined;
      if (fileName) {
        formData.append(key, value, fileName);
      } else {
        formData.append(key, value);
      }
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((item) => {
        if (item instanceof Blob) formData.append(key, item);
        else formData.append(key, String(item));
      });
      return;
    }
    formData.append(key, String(value));
  });
  return formData;
};

export const formatAudioOperationResult = (
  operation: AudioOperation,
  result: any,
  parameters: Record<string, any> = {}
) => {
  const definition = getAudioOperationDefinition(operation);

  if (definition.response === 'text') {
    if (
      operation === 'transcription' &&
      parameters.response_format === 'verbose_json' &&
      result &&
      typeof result === 'object' &&
      Array.isArray(result.segments)
    ) {
      return JSON.stringify(result, null, 2) || '';
    }
    if (typeof result === 'string') {
      return result;
    }
    if (typeof result?.text === 'string') {
      return result.text;
    }
  }

  if (typeof result === 'string') {
    return result;
  }

  return JSON.stringify(result, null, 2) || '';
};

/** Build one request for both real execution and the API sample. */
export function audioFields(
  operation: AudioOperation,
  model: string,
  text: string,
  values: Record<string, any>,
  caps: ASRModelCapabilities
): Record<string, any> {
  if (operation === 'punctuation') return { model, text: text.trim() };
  if (operation !== 'transcription') return { model };
  const params: Record<string, any> = {
    model,
    language: values.language || 'auto'
  };
  if (caps.supportsStreaming && values.stream) params.stream = true;
  if (caps.supportsEnhancement) {
    params.enhance = values.enhance;
    if (values.enhance) params.enable_dedup = values.enable_dedup;
    params.return_diagnostics = values.return_diagnostics;
    for (const field of ['hotword', 'postprocess_hotwords']) {
      if (values[field]?.trim()) params[field] = values[field].trim();
    }
  }
  if (caps.supportsSpeakerEmbedding)
    params.return_spk_embedding = values.return_spk_embedding;
  if (
    caps.supportsTimestamp ||
    caps.supportsEnhancement ||
    caps.supportsSpeakerEmbedding
  ) {
    params.response_format = values.response_format || 'verbose_json';
  }
  if (
    caps.supportsTimestamp &&
    caps.timestampGranularities.length &&
    !params.stream &&
    params.response_format === 'verbose_json'
  ) {
    const granularities = values.timestamp_granularities?.filter((v: string) =>
      caps.timestampGranularities.includes(v)
    );
    params.timestamp_granularities = granularities?.length
      ? granularities
      : [caps.timestampGranularities[0]];
    if (values.chunk_size_s) params.chunk_size_s = values.chunk_size_s;
  }
  return normalizeASRTranscriptionParameters(params, caps);
}
