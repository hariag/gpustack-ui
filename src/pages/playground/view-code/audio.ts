import _ from 'lodash';
import { MODEL_PROXY, OPENAI_COMPATIBLE } from '../apis';
import {
  fomatNodeJsParams,
  formatCurlArgs,
  formatPyObject,
  formatPyParams
} from './utils';

export const generateSpeechToTextCurlCode = ({
  api: url,
  modelProxy,
  routeID,
  parameters
}: Record<string, any>) => {
  const host = window.location.origin;
  // replace url OPENAI_COMPATIBLE with TOKENFLASH
  const api = modelProxy ? `${MODEL_PROXY}/${routeID}/\${YOUR_API_PATH}` : url;

  // ========================= Curl =========================
  const curlCode = `
curl ${host}${api} \\
-H "Content-Type: multipart/form-data" \\
-H "Authorization: Bearer $\{YOUR_TOKENFLASH_API_KEY}" \\
-F model="${parameters.model}" \\
-F file="@/path/to/file/audio.mp3;type=audio/mpeg" \\
${formatCurlArgs(_.omit(parameters, 'model'), true)}`
    .trim()
    .replace(/\\$/g, '');

  return curlCode;
};

export const speechToTextCode = ({
  api: url,
  parameters
}: Record<string, any>) => {
  const host = window.location.origin;

  // ========================= Curl =========================
  const curlCode = generateSpeechToTextCurlCode({ api: url, parameters });

  // ========================= Python =========================
  const pythonCode = `
from openai import OpenAI\n
audio_file = open("audio.mp3", "rb")
client = OpenAI(
  base_url="${host}/${OPENAI_COMPATIBLE}", 
  api_key="YOUR_TOKENFLASH_API_KEY"
)

response = client.audio.transcriptions.create(\n${formatPyParams({
    ...parameters,
    file: 'audio_file'
  }).replace(/"audio_file"/, 'audio_file')})\n
print('response:', response.text)`.trim();

  // ========================= Node.js =========================
  const jsonParams = fomatNodeJsParams({
    ...parameters,
    file: `fs.createReadStream(audio.mp3)`
  });
  const params = jsonParams.replace(
    /"fs.createReadStream\(audio.mp3\)"/g,
    'fs.createReadStream("audio.mp3")'
  );
  const nodeJsCode = `
const fs = require("fs")
const OpenAI = require("openai");

const openai = new OpenAI({
  "apiKey": "YOUR_TOKENFLASH_API_KEY",
  "baseURL": "${host}/${OPENAI_COMPATIBLE}"
});

async function main() {
  const params = ${params}; 
  const response = await openai.audio.transcriptions.create(params);
  console.log(response.text);
}

main();`.trim();

  return {
    curlCode,
    pythonCode,
    nodeJsCode
  };
};

// Keep recordings and their transcripts out of code copied from the browser.
// Use a fixed local file name, never a path supplied by the uploaded file.
function speechExample(parameters: Record<string, any>) {
  const { ref_audio, ref_text, ...values } = parameters;
  if (!ref_audio && !ref_text) return { values, python: '', node: '' };
  const match = /^data:audio\/(mpeg|mp4|wav|flac|ogg);base64,/i.exec(
    String(ref_audio || '')
  );
  const mime = match?.[1].toLowerCase() || 'wav';
  const ext = mime === 'mpeg' ? 'mp3' : mime === 'mp4' ? 'm4a' : mime;
  const path = `reference.${ext}`;
  const prefix = `data:audio/${mime};base64,`;
  const transcript = !!ref_text || !parameters.voice;
  const python = [
    `body["ref_audio"] = "${prefix}" + b64encode(Path("${path}").read_bytes()).decode("ascii")`,
    ...(transcript
      ? [
          'body["ref_text"] = Path("reference.txt").read_text(encoding="utf-8").strip()'
        ]
      : [])
  ].join('\n');
  const node = [
    `params.ref_audio = "${prefix}" + fs.readFileSync("${path}").toString("base64");`,
    ...(transcript
      ? ['params.ref_text = fs.readFileSync("reference.txt", "utf8").trim();']
      : [])
  ].join('\n  ');
  return { values, python, node };
}

export const generateTextToSpeechCurlCode = ({
  api: url,
  modelProxy,
  routeID,
  parameters
}: Record<string, any>) => {
  const host = window.location.origin;
  const api = modelProxy ? `${MODEL_PROXY}/${routeID}/\${YOUR_API_PATH}` : url;

  const { values, python } = speechExample(parameters);
  // Stream large recordings into curl instead of expanding a shell argument.
  const pipe = python
    ? `(
python3 - <<'PY'
import json
from base64 import b64encode
from pathlib import Path
body = ${formatPyObject(values)}
${python}
print(json.dumps(body))
PY
) | `
    : '';
  const curlCode = `
${pipe}curl ${host}${api} \\
-H "Content-Type: application/json" \\
-H "Authorization: Bearer $\{YOUR_TOKENFLASH_API_KEY}" \\
${python ? '--data-binary @-' : formatCurlArgs(values, false)} \\\n--output output.${parameters.response_format || 'mp3'}`.trim();

  return curlCode;
};

export const TextToSpeechCode = ({
  api: url,
  parameters
}: Record<string, any>) => {
  const host = window.location.origin;

  // ========================= Curl =========================
  const curlCode = generateTextToSpeechCurlCode({ api: url, parameters });
  const { values, python, node } = speechExample(parameters);

  // ========================= Python =========================
  const extraBody = _.pickBy(
    values,
    (value: any, key: string) =>
      !['model', 'response_format', 'input', 'voice'].includes(key) &&
      value !== '' &&
      value !== undefined
  );

  const pythonParams = {
    ...(python && !values.voice ? { voice: '' } : {}),
    ..._.pick(values, ['model', 'response_format', 'input', 'voice']),
    extra_body:
      !python && Object.keys(extraBody).length > 0 ? extraBody : undefined
  };
  const reference = python
    ? `from base64 import b64encode\nbody = ${formatPyObject(extraBody)}\n${python}\n\n`
    : '';

  const pythonCode = `
from pathlib import Path
from openai import OpenAI\n
${reference}output_file_path = Path("output.${parameters.response_format || 'mp3'}")
client = OpenAI(
  base_url="${host}/${OPENAI_COMPATIBLE}", 
  api_key="YOUR_TOKENFLASH_API_KEY"
)

response = client.audio.speech.create(\n${formatPyParams(pythonParams)}${python ? '  extra_body=body,\n' : ''})\n
with open(output_file_path, "wb") as f:
    for chunk in response.iter_bytes(): 
        f.write(chunk)

print(f"Audio saved to {output_file_path}")`.trim();

  // ========================= Node.js =========================
  const params = fomatNodeJsParams(values);

  const nodeJsCode = `
const fs = require("fs");
const path = require("path");
const OpenAI = require("openai");

const outputFile = path.resolve("./output.${parameters.response_format || 'mp3'}");

const openai = new OpenAI({
  "apiKey": "YOUR_TOKENFLASH_API_KEY",
  "baseURL": "${host}/${OPENAI_COMPATIBLE}"
});

async function main() {
  const params = ${params};${node ? '\n  ' + node : ''}
  const response = await openai.audio.speech.create(params);
  const buffer = Buffer.from(await response.arrayBuffer());
  await fs.promises.writeFile(outputFile, buffer);
  console.log(outputFile);
}
main();`.trim();

  return {
    curlCode,
    pythonCode,
    nodeJsCode
  };
};
