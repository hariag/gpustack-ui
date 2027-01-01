import { getCurrentTenantScope } from './scope-store';

/**
 * Return tenant scope HTTP headers injected onto API, fetch, and SSE calls.
 */
export const getTenantRequestHeaders = (
  _method?: string
): Record<string, string> => {
  const scope = getCurrentTenantScope();
  if (scope.kind === 'organization' || scope.kind === 'personal') {
    const value = String(scope.id);
    return {
      'X-Organization-Id': value,
      'X-TokenFlash-Organization-Id': value
    };
  }
  return {};
};

export const injectTenantHeadersInterceptor = (
  url: string,
  options: Record<string, any>
) => {
  const tenantHeaders = getTenantRequestHeaders(options?.method);
  if (Object.keys(tenantHeaders).length === 0) {
    return { url, options };
  }
  return {
    url,
    options: {
      ...options,
      headers: {
        ...tenantHeaders,
        ...(options?.headers || {})
      }
    }
  };
};
