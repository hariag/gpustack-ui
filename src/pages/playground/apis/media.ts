import { readStreamData } from '@/utils/fetch-chunk-data';
import { buildAudioOperationFormData } from '../config/audio-operations';

export type MediaBody = Record<string, any>;

export const sendMediaRequest = async (
  path: string,
  data: MediaBody,
  signal: AbortSignal,
  json: boolean,
  onDelta?: (text: string) => void
) => {
  const response = await fetch(path, {
    method: 'POST',
    signal,
    headers: json ? { 'Content-Type': 'application/json' } : undefined,
    body: json ? JSON.stringify(data) : buildAudioOperationFormData(data)
  });
  const type = response.headers.get('content-type') || '';
  if (!response.ok) {
    const text = await response.text();
    let error;
    try {
      error = JSON.parse(text);
    } catch {
      /* A proxy can return a non-JSON error. */
    }
    throw new Error(
      error?.error?.message ||
        error?.message ||
        (typeof error?.detail === 'string' && error.detail) ||
        'HTTP ' + response.status
    );
  }
  if (type.includes('text/event-stream') && response.body) {
    let text = '';
    let reasoning = '';
    let usage;
    let streamError: string | undefined;
    await readStreamData(
      response.body.getReader(),
      new TextDecoder(),
      (event: any) => {
        if (signal.aborted || streamError) return;
        if (event?.error) {
          streamError = event.error.message || 'Invalid stream';
          return;
        }
        const delta = event?.choices?.[0]?.delta;
        reasoning += delta?.reasoning_content || delta?.reasoning || '';
        const next = delta?.content ?? event?.delta ?? event?.text;
        if (typeof next === 'string') {
          text += next;
          onDelta?.(text);
        }
        if (event?.usage) usage = event.usage;
      },
      60,
      signal
    );
    signal.throwIfAborted();
    if (streamError) throw new Error(streamError);
    return { text, reasoning, usage };
  }
  const body = type.includes('json')
    ? await response.json()
    : await response.text();
  if (body?.status_code >= 400) throw new Error('HTTP ' + body.status_code);
  if (body?.error) throw new Error(body.error?.message || String(body.error));
  return body;
};
