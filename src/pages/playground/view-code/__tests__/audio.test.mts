import assert from 'node:assert/strict';
import test, { mock } from 'node:test';

mock.module(new URL('../../apis/index.ts', import.meta.url).href, {
  namedExports: { MODEL_PROXY: '/model/proxy', OPENAI_COMPATIBLE: 'v1' }
});
Object.defineProperty(globalThis, 'window', {
  configurable: true,
  value: { location: { origin: 'http://localhost:8080' } }
});
const { TextToSpeechCode } = await import('../audio');
const api = '/v1/audio/speech';
const base = {
  model: 'fun-cosyvoice3',
  response_format: 'wav',
  input: "It's sunny. 今天放晴了。"
};

test('preset examples use the selected voice without reading files', () => {
  const examples = TextToSpeechCode({
    api,
    parameters: { ...base, voice: 'tokenflash-male' }
  });
  for (const example of Object.values(examples)) {
    assert.match(example, /tokenflash-male/);
    assert.doesNotMatch(example, /reference\.|ref_audio|ref_text/);
  }
});

test('examples read custom audio locally and never copy the sample or transcript', async () => {
  const parameters = {
    ...base,
    ref_audio: 'data:audio/mpeg;base64,' + 'QUJD'.repeat(50000),
    ref_text: 'PRIVATE_REFERENCE',
    max_new_tokens: 512
  };
  const { curlCode, pythonCode, nodeJsCode } = TextToSpeechCode({
    api,
    parameters
  });
  for (const code of [curlCode, pythonCode, nodeJsCode]) {
    assert.ok(code.length < 2000);
    assert.doesNotMatch(code, /QUJD|PRIVATE_REFERENCE/);
    assert.match(code, /reference\.mp3/);
    assert.match(code, /reference\.txt/);
  }
  assert.match(curlCode, /--data-binary @-/);
  assert.match(pythonCode, /extra_body=body/);
  assert.match(pythonCode, /voice=""/);
  assert.equal(parameters.ref_text, 'PRIVATE_REFERENCE');
  let actual: unknown;
  const fs = {
    readFileSync: (name: string) =>
      name === 'reference.mp3' ? Buffer.from('audio') : 'hi\n',
    promises: { writeFile: async () => {} }
  };
  class OpenAI {
    audio = {
      speech: {
        create: async (args: unknown) => {
          actual = args;
          return { arrayBuffer: async () => new ArrayBuffer(0) };
        }
      }
    };
  }
  const modules: Record<string, unknown> = {
    fs,
    openai: OpenAI,
    path: { resolve: (s: string) => s }
  };
  const execute = new Function(
    'require',
    'console',
    nodeJsCode.replace(/\nmain\(\);$/, '\nreturn main();')
  );
  await execute((key: string) => modules[key], { log: () => {} });
  assert.deepEqual(actual, {
    ...base,
    max_new_tokens: 512,
    ref_audio: 'data:audio/mpeg;base64,YXVkaW8=',
    ref_text: 'hi'
  });
});
