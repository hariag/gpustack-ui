import type { McpCatalogItem, McpClient, McpTool, McpWorkspace } from './types';

export const categories: Record<string, string> = {
  金融与财务: 'finance',
  制造与供应链: 'manufacturing',
  医疗与科研: 'research',
  零售与电商: 'retail',
  地理与出行: 'travel',
  企业管理: 'management',
  计算与分析: 'analysis',
  开发文档: 'docs',
  研发协作: 'engineering',
  云与运维: 'cloud',
  模型与数据: 'data',
  搜索与采集: 'search',
  协作办公: 'office',
  客户与运营: 'business',
  设计与内容: 'design'
};

export function accessState(tool?: McpTool) {
  if (!tool) return 'listed';
  if (tool.blocked) return 'blocked';
  if (!tool.enabled) return 'off';
  return tool.allowed ? 'available' : 'restricted';
}

export function externalTools({
  catalog,
  tools
}: Pick<McpWorkspace, 'catalog' | 'tools'>) {
  const approved = new Set(
    catalog
      .filter((item) => item.availability !== 'restricted')
      .map((item) => item.slug)
  );
  return tools.filter(
    (tool) =>
      approved.has(tool.slug) &&
      accessState(tool) === 'available' &&
      tool.allow_external
  );
}

export type Filter = {
  network?: 'offline' | 'online';
  search?: string;
  auth?: string;
  category?: string;
  status?: string;
};

// The reviewed roster is authoritative. A discovery count or a suggested
// pilot tool in the catalogue never implies approval or a user grant.
export function filterCatalog(
  catalog: McpCatalogItem[],
  tools: Map<string, McpTool>,
  filter: Filter,
  categoryLabel: (name: string) => string
) {
  const query = filter.search?.trim().toLowerCase();
  return catalog.filter((entry) => {
    const tool = tools.get(entry.slug);
    const status = filter.status;
    if (
      status &&
      (status === 'reviewed' ? !tool : accessState(tool) !== status)
    )
      return false;
    if (filter.auth && entry.auth !== filter.auth) return false;
    if (filter.network && (entry.network || 'online') !== filter.network)
      return false;
    if (filter.category && entry.category !== filter.category) return false;
    return (
      !query ||
      [
        entry.name,
        entry.provider,
        entry.slug,
        entry.description,
        entry.scenario,
        tool?.tool,
        categoryLabel(entry.category),
        hostname(entry.endpoint)
      ]
        .join(' ')
        .toLowerCase()
        .includes(query)
    );
  });
}

export function browserLink(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' && !parsed.username && !parsed.password)
      return parsed.href;
    return undefined;
  } catch {
    return undefined;
  }
}

export function hostname(url: string) {
  const href = browserLink(url);
  return href ? new URL(href).hostname : '';
}

export function clientState(
  client: McpClient,
  versions: Map<string, number>,
  now = Date.now()
) {
  if (client.revoked) return 'revoked';
  if (!(Date.parse(client.expires_at) > now)) return 'expired';
  const active = client.slugs.filter(
    (slug) =>
      versions.has(slug) &&
      (!client.revisions || client.revisions[slug] === versions.get(slug))
  );
  if (!active.length) return 'paused';
  return active.length === client.slugs.length ? 'active' : 'partial';
}

export function externalOrigin(configured: string | undefined, local: string) {
  const address = browserLink(configured || local);
  if (!address) return undefined;
  const url = new URL(address);
  return url.pathname === '/' && !url.search && !url.hash
    ? url.origin
    : undefined;
}

// Never interpolate the issued secret or accept an absolute URL from the server.
export function clientConfig(origin: string, path: string) {
  if (
    !origin.startsWith('https://') ||
    !path.startsWith('/v2/') ||
    /[?#\\\s]/.test(path)
  )
    return undefined;
  const target = new URL(path, origin);
  if (target.origin !== origin || !target.pathname.startsWith('/v2/'))
    return undefined;
  return { url: target.href };
}

export function workspaceKey(space: McpWorkspace) {
  return [
    space.scope_id,
    space.actor_id,
    space.can_manage,
    space.personal
  ].join(':');
}

export function callId() {
  // crypto.randomUUID is unavailable on plain HTTP installations.
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  return Array.from(
    bytes,
    (b, index) =>
      ([4, 6, 8, 10].includes(index) ? '-' : '') +
      b.toString(16).padStart(2, '0')
  ).join('');
}

export function failureKey(error: unknown, fallback: string) {
  const status = (error as { response?: { status?: number } })?.response
    ?.status;
  if (status === 409) return 'conflict';
  if (status === 403 || status === 401) return 'deniedHint';
  if (status === 429) return 'limit';
  if (status === 400 || status === 422) return 'invalid';
  if (
    status === 404 ||
    (error instanceof Error && error.message === 'unsupported-mcp-workspace')
  )
    return 'unsupported';
  return fallback;
}
