export const customVoice = '__tokenflash_reference__';
export function isCosyVoice3(name?: string, meta?: Record<string, unknown>) {
  return (
    meta?.tts_adapter === 'cosyvoice3' ||
    /cosy[-_ ]?voice[-_ ]?3(?!\d)/i.test(name ?? '')
  );
}

export function voiceLabel(name: string, t: (key: string) => string) {
  if (name === 'tokenflash-female') return t('female');
  if (name === 'tokenflash-male') return t('male');
  if (name === customVoice) return t('custom');
  return name;
}

// A refresh must not replace a chosen speaker with another person's voice.
// A custom recording remains valid even if the server changes its presets.
export function refreshedVoice(
  voice: string | undefined,
  voices: string[]
): string | undefined {
  if (voice === customVoice || (voice && voices.includes(voice))) return voice;
  return voices.length ? undefined : customVoice;
}

export function voiceParams(
  values: Record<string, any>,
  cosy: boolean
): Record<string, any> {
  if (!cosy) {
    const result = { ...values };
    const optional = [
      'task_type',
      'instructions',
      'max_new_tokens',
      'ref_audio',
      'ref_text',
      'language',
      'x_vector_only_mode'
    ];
    for (const key of optional) if (!result[key]) delete result[key];
    return result;
  }
  const {
    model,
    voice,
    response_format,
    stream,
    ref_audio,
    ref_text,
    max_new_tokens
  } = values;
  const payload: Record<string, any> = {
    model,
    response_format: stream ? 'pcm' : response_format || 'mp3'
  };
  if (stream) {
    // vLLM-Omni defaults to SSE. The Web Audio player consumes raw PCM.
    payload.stream = true;
    payload.stream_format = 'audio';
  }
  if (Number.isInteger(max_new_tokens) && max_new_tokens > 0)
    payload.max_new_tokens = max_new_tokens;
  if (voice === customVoice) {
    if (ref_audio) payload.ref_audio = ref_audio;
    if (ref_text?.trim()) payload.ref_text = ref_text.trim();
  } else if (voice) {
    payload.voice = voice;
  }
  return payload;
}

export function voiceError(message: unknown, t: (key: string) => string) {
  const text = String(message || '');
  if (/voice preset is unavailable/i.test(text)) return t('presetUnavailable');
  if (/ref_audio|ref_text|reference audio|unknown voice/i.test(text)) {
    return t(/unknown voice/i.test(text) ? 'voiceMissing' : 'invalidReference');
  }
  return text;
}
