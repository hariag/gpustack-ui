interface Options {
  url: string;
  fields: Record<string, unknown>;
  files?: { key: string; name: string }[];
}

const shell = (value: string) => "'" + value.replaceAll("'", "'\\''") + "'";
const safeFile = (name: string) =>
  name.replace(/[^a-z0-9_\-\u4e00-\u9fa5.]/gi, '_');

// Do not copy binary previews, browser credentials or private file paths to examples.
export const mediaCode = ({ url, fields, files }: Options) => {
  const token = 'YOUR_TOKENFLASH_API_KEY';
  const data = JSON.stringify(fields, null, 2);
  const fileParts = (files || []).map(({ key, name }) => [
    key,
    '/path/to/' + safeFile(name)
  ]);
  const entries = Object.entries(fields).flatMap(([key, val]) =>
    (Array.isArray(val) ? val : [val])
      .filter((item) => item !== null && item !== undefined)
      .map((item) => [key, String(item)])
  );
  const args = files
    ? [
        ...entries.map(([k, v]) => '--form-string ' + shell(k + '=' + v)),
        ...fileParts.map(([k, v]) => '-F ' + shell(k + '=@' + v))
      ]
    : ['-H "Content-Type: application/json"', '-d ' + shell(data)];
  const curlCode = [
    'curl ' + shell(url),
    '-H "Authorization: Bearer $' + token + '"',
    ...args
  ].join(' \\\n  ');
  const py = JSON.stringify;
  const setup = files
    ? [
        'data = ' + py(entries, null, 2),
        'files = [',
        ...fileParts.map(
          ([k, v]) => '    (' + py(k) + ', open(' + py(v) + ', "rb")),'
        ),
        ']'
      ]
    : ['data = json.loads(' + py(data) + ')'];
  const pythonCode = [
    'import os, json, requests',
    '',
    'url = ' + py(url),
    'headers = {"Authorization": "Bearer " + os.environ[' + py(token) + ']}',
    ...setup,
    'response = requests.post(url, headers=headers, ' +
      (files ? 'data=data, files=files' : 'json=data') +
      ', stream=True)',
    'response.raise_for_status()',
    'for line in response.iter_lines():',
    '    if line:',
    '        print(line.decode("utf-8"))'
  ].join('\n');
  const nodeJsCode = [
    ...(files ? ['import { readFileSync } from "node:fs";', ''] : []),
    'const headers = { Authorization: "Bearer " + process.env.' + token + ' };',
    ...(files
      ? [
          'const body = new FormData();',
          ...entries.map(
            ([k, v]) => 'body.append(' + py(k) + ', ' + py(v) + ');'
          ),
          ...fileParts.map(
            ([k, v]) =>
              'body.append(' +
              py(k) +
              ', new Blob([readFileSync(' +
              py(v) +
              ')]), ' +
              py(v.split('/').pop()) +
              ');'
          )
        ]
      : [
          'headers["Content-Type"] = "application/json";',
          'const body = JSON.stringify(' + data + ');'
        ]),
    'const res = await fetch(' +
      py(url) +
      ', { method: "POST", headers, body });',
    'if (!res.ok) throw new Error(await res.text());',
    'console.log(await res.text());'
  ].join('\n');
  return { curlCode, pythonCode, nodeJsCode };
};
