type Message = (key: string) => string;

// Previews must be inert. The API receives only uncommented fields.
export function workerTemplate(kubernetes: boolean, text: Message): string {
  return [
    '# ' + text('intro'),
    '# debug: false',
    '',
    '# ' + text('paths'),
    '# cache_dir: "/var/lib/tokenflash/cache"',
    '# log_dir: "/var/lib/tokenflash/log"',
    '',
    '# ' + text('images'),
    '# image_repo: "tokenflash/tokenflash"',
    '',
    '# ' + text('network'),
    '# ' + text('device'),
    '# kv_transfer_ifname: "ens5f0"',
    ...(kubernetes ? ['# service_discovery_name: "worker"'] : []),
    '# worker_port: 10150',
    '# worker_metrics_port: 10151',
    '# service_port_range: "40000-40063"',
    '# ray_port_range: "41000-41999"',
    '',
    '# ' + text('reserve'),
    '# system_reserved:',
    '#   ram: 2',
    '#   vram: 1',
    '',
    '# ' + text('tls'),
    '# insecure_tls: false',
    '',
    '# ' + text('monitor'),
    '# disable_worker_metrics: false',
    '# proxy_mode: worker',
    ''
  ].join('\n');
}

export function helmTemplate(text: Message): string {
  return [
    '# ' + text('chart'),
    '# ' + text('merge'),
    '# ' + text('scope'),
    '',
    '# debug: true',
    '# clusterDomain: cluster.local',
    '',
    '# ' + text('component'),
    '# ' + text('warning'),
    '# ' + text('loss'),
    '# tokenflash-operator:',
    '#   csi-driver-s3:',
    '#     enabled: false',
    '#   worker:',
    '#     replicas: 2',
    '#     resources:',
    '#       limits:',
    '#         cpu: "2"',
    '#         memory: 4Gi',
    ''
  ].join('\n');
}

// Localize Monaco completions without mutating the shared schema or changing
// the API field names, enum values or constraints.
export function workerSchema<T extends { properties: Record<string, any> }>(
  schema: T,
  text: Message
): T {
  const localized = JSON.parse(JSON.stringify(schema)) as T;
  for (const [key, property] of Object.entries(localized.properties)) {
    property.description = text(property.deprecated ? 'legacy' : key);
    if (key === 'system_reserved') {
      for (const field of ['ram', 'vram']) {
        property.properties[field].description = text(field);
      }
    }
  }
  return localized;
}

export function workerPortIssue(
  config: Record<string, unknown>,
  kubernetes: boolean
): 'invalidPort' | 'samePort' | undefined {
  const port = config.worker_port ?? 10150;
  const metrics = config.worker_metrics_port ?? 10151;
  if (
    ![port, metrics].every(
      (value) =>
        typeof value === 'number' &&
        Number.isInteger(value) &&
        value >= 1 &&
        value <= 65535
    )
  ) {
    return 'invalidPort';
  }
  // Helm declares both ports on the same Service even if scraping is off.
  if (
    port === metrics &&
    (kubernetes || config.disable_worker_metrics !== true)
  ) {
    return 'samePort';
  }
  return undefined;
}

export function helmPortIssue(
  config: Record<string, unknown>,
  values: Record<string, any> | null
): 'invalidPort' | 'samePort' | undefined {
  const patch = values?.worker;
  if (!patch || typeof patch !== 'object') return undefined;
  if (!('port' in patch || 'metricsPort' in patch)) return undefined;
  if (patch.port === null || patch.metricsPort === null) return 'invalidPort';
  return workerPortIssue(
    {
      worker_port: patch.port ?? config.worker_port,
      worker_metrics_port: patch.metricsPort ?? config.worker_metrics_port
    },
    true
  );
}
