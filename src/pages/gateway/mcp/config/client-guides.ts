export const clientNames = [
  'Codex',
  'Claude Code',
  'Hermes Agent',
  'WorkBuddy'
] as const;
export type ClientName = (typeof clientNames)[number];
export type Example = {
  file: string;
  language: 'json' | 'toml' | 'yaml';
  code: string;
};
const tokenKey = 'TOKENFLASH_MCP_TOKEN';
const auth = 'Bearer ${TOKENFLASH_MCP_TOKEN}';

export function clientExamples(
  name: ClientName,
  url: string,
  docUrl: string,
  label: string,
  description: string
): Example[] {
  const json = (file: string, data: unknown): Example => ({
    file,
    language: 'json',
    code: JSON.stringify(data, null, 2)
  });
  const quoted = JSON.stringify(url);
  if (name === 'Codex')
    return [
      {
        file: '~/.codex/config.toml',
        language: 'toml',
        code: [
          '[mcp_servers.tokenflash]',
          'url = ' + quoted,
          'bearer_token_env_var = "' + tokenKey + '"'
        ].join('\n')
      }
    ];
  if (name === 'Hermes Agent')
    return [
      {
        file: '~/.hermes/config.yaml',
        language: 'yaml',
        code: [
          'mcp_servers:',
          '  tokenflash:',
          '    url: ' + quoted,
          '    headers:',
          '      Authorization: "' + auth + '"'
        ].join('\n')
      }
    ];
  const workbuddy = name === 'WorkBuddy';
  const mcp = json(workbuddy ? 'mcp.json' : '.mcp.json', {
    mcpServers: {
      tokenflash: {
        type: workbuddy ? 'streamableHttp' : 'http',
        url,
        headers: { Authorization: auth }
      }
    }
  });
  if (!workbuddy) return [mcp];
  return [
    mcp,
    json('connector-meta.json', {
      auth_mode: 'token',
      minWorkbuddyVersion: '4.23.0'
    }),
    json('token-schema.json', {
      title: 'TokenFlash MCP',
      description,
      docUrl,
      fields: [{ key: tokenKey, label, type: 'password', required: true }]
    })
  ];
}

export const clientDocs: Record<ClientName, string> = {
  Codex: 'https://developers.openai.com/codex/mcp/',
  'Claude Code': 'https://code.claude.com/docs/en/mcp',
  'Hermes Agent':
    'https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp/',
  WorkBuddy: 'https://open.workbuddy.cn/docs/connector'
};
