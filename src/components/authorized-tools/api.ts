import { request } from '@umijs/max';
import { callId } from '../../pages/gateway/mcp/config/access';
import {
  documentText,
  readGrants,
  sameGrant,
  toolQuery,
  type Grant,
  type SearchSource
} from './protocol';

export async function availableTools(signal: AbortSignal) {
  return readGrants(
    await request<Parameters<typeof readGrants>[0]>('/gateway/mcp/available', {
      method: 'GET',
      signal,
      skipErrorHandler: true
    })
  );
}

export async function callSearch(
  grant: Grant,
  query: string,
  source: SearchSource,
  signal: AbortSignal
) {
  if (!query || query !== toolQuery(grant, query))
    throw new Error('invalid-query');
  // The session cookie can change in another tab while the preview is open.
  // Recheck the actor as well as the server-enforced scope and revision.
  const grants = await availableTools(signal);
  if (signal.aborted || !grants.some((current) => sameGrant(current, grant))) {
    throw new Error('stale-grant');
  }
  const call_id = callId();
  const { slug, revision, scope_id } = grant;
  // Deliberately do not spread model arguments, service definitions or history.
  const result = await request<{ call_id: string; slug: string; text: string }>(
    '/gateway/mcp/call',
    {
      method: 'POST',
      headers: { 'X-TokenFlash-Action': '1' },
      data: { slug, query, source, call_id, scope_id, revision },
      signal,
      skipErrorHandler: true
    }
  );
  if (
    result?.call_id !== call_id ||
    result.slug !== slug ||
    typeof result.text !== 'string' ||
    !result.text.trim()
  ) {
    throw new Error('invalid-search-response');
  }
  const text = documentText(result.text);
  if (!text) throw new Error('invalid-search-response');
  return { grant, query, text };
}
