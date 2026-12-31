export type McpCatalogItem = {
  network?: 'online' | 'offline';
  example?: string;
  scenario?: string;
  availability?: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  provider: string;
  source: string;
  endpoint: string;
  auth: 'none' | 'oauth' | 'bearer' | 'api_key';
  setupHint: string;
  pilot: string;
  count: number | null;
  restrict: string;
};

export type McpTool = {
  blocked?: boolean;
  slug: string;
  name: string;
  tool: string;
  enabled: boolean;
  allowed: boolean;
  revision: number;
  allow_external: boolean;
  user_ids: number[];
  updated_at: string | null;
};

export type McpClient = {
  revisions?: Record<string, number>;
  id: string;
  label: string;
  slugs: string[];
  expires_at: string;
  revoked: boolean;
  created_at: string;
  path: string;
};

export type McpEvent = {
  id: string;
  source: 'assistant' | 'playground' | 'console' | 'external' | 'admin';
  slug: string;
  actor_id: number;
  status: 'pending' | 'succeeded' | 'denied' | 'failed' | 'unknown';
  reason: string;
  created_at: string;
  duration_ms: number;
};

export type McpWorkspace = {
  external_origin?: string;
  scope_id: number;
  actor_id: number;
  can_manage: boolean;
  personal: boolean;
  catalog: McpCatalogItem[];
  tools: McpTool[];
  clients: McpClient[];
  events: McpEvent[];
};

export type McpMember = { id: number; name: string };

export type McpRecipe = {
  slug: string;
  product: string;
  title: string;
  summary: string;
  source: string;
  steps: string[];
  prerequisites: string[];
  kind: 'recipe' | 'skill';
  prompt: string;
};
export type McpGrant = Pick<
  McpTool,
  'enabled' | 'revision' | 'allow_external' | 'user_ids'
> & { scope_id: number };
export type McpClientInput = Pick<McpClient, 'label' | 'slugs'> & {
  days: number;
  scope_id: number;
};
export type McpIssuedClient = { token: string; client: McpClient };
export type McpQuery = {
  slug: string;
  query: string;
  call_id: string;
  scope_id: number;
  revision: number;
};
export type McpResult = {
  slug: string;
  text: string;
  call_id: string;
  receipt_id: string;
};
