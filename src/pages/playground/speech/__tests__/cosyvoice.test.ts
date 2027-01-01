import assert from 'node:assert/strict';
import test from 'node:test';
import {
  customVoice,
  isCosyVoice3,
  refreshedVoice,
  voiceError,
  voiceLabel,
  voiceParams
} from '../cosyvoice';

const model = 'fun-cosyvoice3-0.5b-2512';
const t = (key: string) => key;

test('a same-size refresh preserves valid choices without substituting another speaker', () => {
  const presets = ['tokenflash-female', 'tokenflash-male'];
  assert.equal(refreshedVoice(presets[1], presets), presets[1]);
  assert.equal(refreshedVoice(customVoice, presets), customVoice);
  assert.equal(
    refreshedVoice(presets[1], ['tokenflash-female', 'new']),
    undefined
  );
  assert.equal(refreshedVoice(presets[1], []), customVoice);
});

test('CosyVoice3 detection supports routing aliases but not older engines', () => {
  assert.ok(isCosyVoice3(model));
  assert.ok(isCosyVoice3('org/Fun-CosyVoice-3.0'));
  assert.ok(isCosyVoice3('studio', { tts_adapter: 'cosyvoice3' }));
  assert.ok(!isCosyVoice3('CosyVoice2'));
  assert.ok(!isCosyVoice3('CosyVoice30'));
  assert.ok(!isCosyVoice3('Qwen3-TTS'));
});
test('presets keep samples out of requests and copied examples', () => {
  const raw = {
    model,
    voice: 'tokenflash-female',
    ref_audio: 'user audio',
    ref_text: 'user transcript',
    language: 'en',
    task_type: 'Base'
  };
  assert.deepEqual(voiceParams(raw, true), {
    model,
    voice: 'tokenflash-female',
    response_format: 'mp3'
  });
  assert.equal(raw.ref_audio, 'user audio');
  assert.equal(voiceLabel('tokenflash-female', t), 'female');
  assert.equal(voiceLabel('tokenflash-male', t), 'male');
  assert.equal(voiceLabel(customVoice, t), 'custom');
  assert.equal(voiceLabel('native_voice', t), 'native_voice');
});
test('custom audio forwards a matching transcript, without a preset or internal flags', () => {
  assert.deepEqual(
    voiceParams(
      {
        model,
        voice: customVoice,
        ref_audio: 'data:audio/wav;base64,AA',
        ref_text: '  Today. ',
        max_new_tokens: 123
      },
      true
    ),
    {
      model,
      response_format: 'mp3',
      ref_audio: 'data:audio/wav;base64,AA',
      ref_text: 'Today.',
      max_new_tokens: 123
    }
  );
});
test('streaming always requests PCM and leaves ordinary output formats alone', () => {
  const raw = {
    model,
    voice: 'tokenflash-male',
    stream: true,
    response_format: 'wav'
  };
  assert.deepEqual(voiceParams(raw, true), {
    ...raw,
    response_format: 'pcm',
    stream_format: 'audio'
  });
  assert.equal(
    voiceParams({ ...raw, stream: false }, true).response_format,
    'wav'
  );
});
test('other backends retain their own registered voices and tuning options', () => {
  const other = {
    model: 'Qwen3-TTS',
    language: 'Chinese',
    voice: 'model-voice',
    task_type: 'Base',
    x_vector_only_mode: true
  };
  assert.deepEqual(
    voiceParams({ ...other, ref_audio: '', ref_text: '' }, false),
    other
  );
});
test('voice validation failures use the current locale and preserve unrelated errors', () => {
  assert.equal(
    voiceError(
      "CosyVoice3 requires 'ref_audio' (reference audio for voice cloning)",
      t
    ),
    'invalidReference'
  );
  assert.equal(
    voiceError("CosyVoice3 requires 'ref_text'", t),
    'invalidReference'
  );
  assert.equal(voiceError('Unknown voice: foo', t), 'voiceMissing');
  assert.equal(
    voiceError(
      'This voice preset is unavailable for the current deployment. Refresh the model list and select an available voice.',
      t
    ),
    'presetUnavailable'
  );
  assert.equal(voiceError('Server unavailable', t), 'Server unavailable');
});
