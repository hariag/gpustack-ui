import assert from 'node:assert/strict';
import { type Blob, resolveObjectURL } from 'node:buffer';
import test, { mock } from 'node:test';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';

mock.module('@umijs/max', {
  namedExports: {
    request: () => {},
    useIntl: () => ({ formatMessage: ({ id }: { id: string }) => id })
  }
});
mock.module('ahooks', { namedExports: { useMemoizedFn: (fn: any) => fn } });
mock.module(
  new URL('../../../../../config/settings.ts', import.meta.url).href,
  {
    namedExports: { TOKENFLASH_API_BASE_URL: '/v2', OPENAI_COMPATIBLE: 'v1' }
  }
);
const { useNonStreamTTS } = await import('../use-non-stream-tts');

function hook() {
  const errors: string[] = [];
  const blobs: Blob[] = [];
  let player!: ReturnType<typeof useNonStreamTTS>;
  function Probe() {
    player = useNonStreamTTS({
      onError: (message) => errors.push(message),
      onSuccess: ({ url }) => {
        blobs.push(resolveObjectURL(url)!);
        URL.revokeObjectURL(url);
      }
    });
    return null;
  }
  renderToString(createElement(Probe));
  const run = (format = 'mp3') =>
    player.generate({
      model: 'demo',
      input: 'test',
      voice: 'tokenflash-female',
      response_format: format
    });
  return { errors, blobs, run, stop: player.abort };
}

test('TTS surfaces network, HTTP and model errors, ignoring aborted responses', async (t) => {
  const { errors, blobs, run, stop } = hook();
  const fetch = t.mock.method(globalThis, 'fetch', async () => {
    throw new TypeError('Failed to fetch');
  });
  await run();
  fetch.mock.mockImplementation(
    async () => new Response('<html>bad gateway</html>', { status: 502 })
  );
  await run();
  fetch.mock.mockImplementation(async () =>
    Response.json({ error: { message: 'unknown voice' } }, { status: 400 })
  );
  await run();
  fetch.mock.mockImplementation(
    async () => new Response(null, { status: 204 })
  );
  await run();
  const cancelled = run();
  stop();
  await cancelled;
  assert.deepEqual(errors, [
    'models.search.networkerror',
    'HTTP 502',
    'unknown voice',
    'playground.audio.error'
  ]);
  assert.equal(blobs.length, 0);
});

test('only raw PCM gets a WAV header for binary responses', async (t) => {
  const { errors, blobs, run } = hook();
  const bytes = new Uint8Array([1, 2, 3, 4]);
  let type = 'application/octet-stream';
  t.mock.method(
    globalThis,
    'fetch',
    async () => new Response(bytes, { headers: { 'content-type': type } })
  );
  await run('pcm');
  await run('mp3');
  await run('wav');
  type = 'audio/pcm;rate=24000';
  await run('pcm');
  type = 'audio/mpeg';
  await run('mp3');
  assert.deepEqual(errors, []);
  assert.deepEqual(
    blobs.map(({ type, size }) => [type, size]),
    [
      ['audio/wav', 48],
      ['audio/mpeg', 4],
      ['audio/wav', 4],
      ['audio/wav', 48],
      ['audio/mpeg', 4]
    ]
  );
  assert.equal(await blobs[0].slice(0, 4).text(), 'RIFF');
  assert.deepEqual(
    new Uint8Array(await blobs[0].slice(44).arrayBuffer()),
    bytes
  );
});
