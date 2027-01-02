import assert from 'node:assert/strict';
import test from 'node:test';
import { mediaCode } from '../../view-code/media';
import {
  audioFields,
  buildAudioOperationFormData,
  getASRModelCapabilities,
  getAudioOperationDefinition
} from '../audio-operations';
import {
  buildMinerUFileParsePayload,
  buildVLMChatRequest,
  getModelOCRProfile,
  getOCRPreviewPageNumbers,
  isOCRFileSupported,
  normalizeOCRResult
} from '../ocr';

test('OCR profile is inferred from explicit capability before model aliases', () => {
  assert.equal(
    getModelOCRProfile({
      label: 'A',
      value: 'A',
      meta: { tokenflash: { ocr_profile: 'mineru' } }
    })?.id,
    'mineru'
  );
  assert.equal(
    getModelOCRProfile({
      label: 'B',
      value: 'B',
      meta: { ocr_profile: 'deepseek' }
    })?.id,
    'deepseek'
  );
  assert.equal(
    getModelOCRProfile({ label: 'c', value: 'DeepSeek-OCR-2' })?.id,
    'deepseek'
  );
  assert.equal(
    getModelOCRProfile({ label: 'd', value: 'onejev1.6-0.8b' }),
    undefined
  );
  assert.equal(isOCRFileSupported('mineru', 'a.pdf'), false);
  assert.equal(isOCRFileSupported('mineru', 'a.WebP'), true);
  assert.equal(isOCRFileSupported('DeepSeek-OCR', 'a.pdf'), true);
});

test('OCR pages default to eight, allow sparse ranges and reject invalid selections', () => {
  assert.deepEqual(getOCRPreviewPageNumbers('', 11), [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual(getOCRPreviewPageNumbers('9,2，9-10', 11), [2, 9, 10]);
  for (const input of [
    '0',
    '2-1',
    '100',
    '1-9',
    '1,2,3,4,5,6,7,8,10',
    '1e3',
    '5-',
    '1-300000000'
  ]) {
    assert.deepEqual(getOCRPreviewPageNumbers(input, 11), []);
  }
});

test('MinerU sends multiple binary files under the repeated files field', async () => {
  const files = [
    new File(['page1'], 'one.png'),
    new File(['page2'], 'two.png')
  ];
  const payload = buildMinerUFileParsePayload({
    model: 'mineru',
    fileName: files[0].name,
    parameters: { return_md: true, table_enable: false }
  });
  assert.equal(payload.endpoint, '/v1/ocr/file_parse');
  const data = buildAudioOperationFormData({
    ...payload.fields,
    [payload.fileField]: files
  });
  assert.equal(data.get('return_md'), 'true');
  assert.equal(data.get('table_enable'), 'false');
  const uploaded = data.getAll('files') as File[];
  assert.deepEqual(
    uploaded.map((f) => f.name),
    ['one.png', 'two.png']
  );
  assert.deepEqual(await Promise.all(uploaded.map((f) => f.text())), [
    'page1',
    'page2'
  ]);
});

test('MinerU layout coordinates and text retain their source page', () => {
  const result = normalizeOCRResult({
    text: 'XYZ',
    pages: [
      { blocks: [] },
      {
        blocks: [
          { content: 'XYZ', bbox: [0.1, 0.25, 0.8, 1] },
          { bbox: [-1, 0, 0, 0] }
        ]
      }
    ]
  });
  assert.deepEqual(result.blocks, [
    { text: 'XYZ', page: 1, box: [100, 250, 800, 1000] }
  ]);
  assert.equal(result.raw, 'XYZ');
});

test('VLM request keeps system instructions, zero-valued options and typed image blocks', () => {
  const { endpoint, body } = buildVLMChatRequest({
    profile: 'unlimited',
    model: 'a',
    systemMessage: '  keep titles  ',
    taskPrompt: 'Read',
    images: ['data:1', 'data:2'],
    parameters: { seed: 0, temperature: 0, image_mode: 'base' }
  });
  assert.equal(endpoint, '/v1/chat/completions');
  assert.equal(body.messages[0].content, 'keep titles');
  assert.equal(body.messages[1].content[0].text, '<image>Read');
  assert.equal(body.messages[1].content[2].image_url.url, 'data:2');
  assert.deepEqual(body.images_config, { image_mode: 'base' });
  assert.equal(body.temperature, 0);
  assert.equal(body.seed, 0);
});

test('switching to a standard ASR model removes all extra FunASR fields', () => {
  const caps = getASRModelCapabilities({
    value: 'sensevoice-small',
    label: 'SenseVoice'
  });
  const settings = {
    language: 'zh',
    stream: true,
    enhance: true,
    hotword: 'word',
    return_spk_embedding: true,
    chunk_size_s: 25
  };
  assert.equal(caps.supportsEnhancement, false);
  assert.deepEqual(audioFields('transcription', 'sv', '', settings, caps), {
    model: 'sv',
    language: 'zh',
    stream: true
  });
});

test('enhanced ASR uses verbose output for speaker vectors and isolates atomic requests', () => {
  const caps = getASRModelCapabilities({
    value: 'asr',
    label: 'asr',
    meta: {
      tokenflash: {
        audio_profile: 'funasr_customer_compatible',
        supports_speaker_embedding: true
      }
    }
  });
  const settings = {
    language: 'zh',
    stream: true,
    enhance: true,
    hotword: ' 范特 ',
    return_spk_embedding: true,
    postprocess_hotwords: '帆特=>范特',
    response_format: 'json'
  };
  const params = audioFields('transcription', 'asr', '', settings, caps);
  assert.equal(caps.supportsEnhancement, true);
  assert.equal(params.response_format, 'verbose_json');
  assert.equal(params.hotword, '范特');
  assert.equal(params.stream, undefined);
  assert.equal(params.postprocess_hotwords, '帆特=>范特');
  assert.deepEqual(
    audioFields('punctuation', 'asr', ' hello ', settings, caps),
    { model: 'asr', text: 'hello' }
  );
  assert.equal(getAudioOperationDefinition('punctuation').encoding, 'json');
  for (const op of ['vad', 'diarization'] as const) {
    assert.deepEqual(audioFields(op, 'asr', 'extra', settings, caps), {
      model: 'asr'
    });
    assert.equal(getAudioOperationDefinition(op).endpoint, '/v1/audio/' + op);
  }
});

test('timestamp options only reflect supported granularities', () => {
  const caps = getASRModelCapabilities({
    value: 'asr',
    label: 'asr',
    meta: {
      tokenflash: {
        supports_timestamp: true,
        timestamp_granularities: ['word', 'character']
      }
    }
  });
  const fields = audioFields(
    'transcription',
    'asr',
    '',
    {
      timestamp_granularities: ['word', 'segment', 'character'],
      chunk_size_s: 20
    },
    caps
  );
  const data = buildAudioOperationFormData(fields);
  assert.deepEqual(data.getAll('timestamp_granularities'), [
    'word',
    'character'
  ]);
  assert.equal(data.get('chunk_size_s'), '20');
});

test('API samples preserve repeated field names and only use safe example paths', () => {
  const samples = mediaCode({
    url: 'http://localhost/v1/ocr/file_parse',
    fields: { model: "model's", notes: '$HOME' },
    files: [
      { key: 'files', name: 'a.png' },
      { key: 'files', name: 'b\n;c.png' }
    ]
  });
  assert.equal(samples.curlCode.match(/files=@/g)?.length, 2);
  assert.match(samples.curlCode, /b__c.png/);
  assert.equal(samples.nodeJsCode.match(/body.append\("files"/g)?.length, 2);
  assert.match(samples.pythonCode, /os.environ/);
  assert.ok(!samples.curlCode.includes("model's"));
});

test('punctuation examples follow the interface language without replacing user text', async () => {
  const { punctuationSample, getAudioOperationExample } =
    await import('../audio-operations');
  const examples = ['zh-CN', 'ja-JP', 'ko-KR', 'en-US'].map(punctuationSample);
  assert.equal(new Set(examples).size, 4);
  assert.match(examples[1], /モデル/);
  assert.match(examples[2], /모델/);
  assert.equal(
    getAudioOperationExample('punctuation', {}, 'keep me', undefined, 'ko-KR')
      .text,
    'keep me'
  );
  assert.equal(
    getAudioOperationExample('punctuation', {}, '', undefined, 'ja-JP').text,
    examples[1]
  );
});
