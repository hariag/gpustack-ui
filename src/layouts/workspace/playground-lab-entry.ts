const lab = '/v2/workspace-playground-lab';
const dedicated = '/v2/workspace-playground';

const entries = {
  'lab-json': { models: `${lab}/models`, chat: `${lab}/chat`, stream: false },
  'lab-stream': {
    models: `${lab}/models`,
    chat: `${lab}/chat-stream`,
    stream: true
  },
  'dedicated-recovery': {
    models: `${dedicated}/models`,
    chat: `${dedicated}/chat-stream`,
    prepare: `${dedicated}/submissions`,
    status: `${dedicated}/submission-status`,
    stream: true
  },
  'dedicated-stream': {
    models: `${dedicated}/models`,
    chat: `${dedicated}/chat-stream`,
    stream: true
  }
} as const;

export type PlaygroundEntry = keyof typeof entries;
export type PlaygroundEndpoint =
  | (typeof entries)[PlaygroundEntry]['models' | 'chat']
  | (typeof entries)['dedicated-recovery']['prepare' | 'status'];

export function workspacePlaygroundEndpoints(entry?: PlaygroundEntry) {
  return entry && Object.prototype.hasOwnProperty.call(entries, entry)
    ? entries[entry]
    : undefined;
}

export function selectWorkspacePlaygroundEntry({
  workbench,
  enterprise,
  dedicatedIngress,
  submissionRecovery,
  lab,
  labStreaming,
  protocol
}: {
  workbench?: string;
  enterprise?: string;
  dedicatedIngress?: string;
  submissionRecovery?: string;
  lab?: string;
  labStreaming?: string;
  protocol?: string;
}): PlaygroundEntry | undefined {
  if (workbench !== 'true' || enterprise === 'true') return undefined;
  // Operator choice, not negotiation: no legacy route on an insecure origin
  // or if the selected ingress disallows the request or is unavailable.
  if (submissionRecovery === 'true') {
    return dedicatedIngress === 'true' && protocol === 'https:'
      ? 'dedicated-recovery'
      : undefined;
  }
  if (dedicatedIngress === 'true') {
    return protocol === 'https:' ? 'dedicated-stream' : undefined;
  }
  if (lab === 'true')
    return labStreaming === 'true' ? 'lab-stream' : 'lab-json';
  return undefined;
}
