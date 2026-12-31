import { request } from '@umijs/max';
import type {
  McpClientInput,
  McpGrant,
  McpIssuedClient,
  McpMember,
  McpQuery,
  McpRecipe,
  McpResult,
  McpWorkspace
} from '../config/types';

const root = '/gateway/mcp';

export const loadRecipes = (language: 'zh' | 'en', signal: AbortSignal) =>
  request<{ items: McpRecipe[] }>(root + '/recipes', {
    method: 'GET',
    signal,
    params: language === 'en' ? { language } : undefined,
    skipErrorHandler: true
  });
const action = <T = unknown>(path: string, data: unknown) =>
  request<T>(root + path, {
    method: 'POST',
    headers: { 'X-TokenFlash-Action': '1' },
    data,
    skipErrorHandler: true
  });

export async function loadWorkspace(signal: AbortSignal) {
  const data = await request<McpWorkspace>(root, {
    method: 'GET',
    signal,
    skipErrorHandler: true
  });
  // An older server may expose a different MCP registry on the same route.
  // Only render an explicitly scoped, managed workspace.
  if (
    !data ||
    !Number.isSafeInteger(data.scope_id) ||
    !Number.isSafeInteger(data.actor_id) ||
    typeof data.can_manage !== 'boolean' ||
    typeof data.personal !== 'boolean' ||
    ![data.catalog, data.tools, data.clients, data.events].every(Array.isArray)
  ) {
    throw new Error('unsupported-mcp-workspace');
  }
  return data;
}

export const loadMembers = (signal: AbortSignal) =>
  request<{ items: McpMember[] }>(root + '/members', {
    method: 'GET',
    signal,
    skipErrorHandler: true
  });

export const updateAccess = (slug: string, data: McpGrant) =>
  action('/tools/' + encodeURIComponent(slug), data);

export const createClient = (data: McpClientInput) =>
  action<McpIssuedClient>('/clients', data);

export const revokeClient = (id: string, scope_id: number) =>
  action('/clients/' + encodeURIComponent(id) + '/revoke', { scope_id });

export const callTool = (data: McpQuery) =>
  action<McpResult>('/call', { ...data, source: 'console' });
