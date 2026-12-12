import { getTenantHeaders } from '@/request.extensions';
import { createTenantFetch } from './tenant-fetch';

let installed = false;
let nativeManagementFetch: typeof fetch | undefined;

// Narrow, opt-in boundary for the read-only organization workbench. It sends a
// captured scope and must not inherit the global enterprise header injector.
export const getNativeManagementFetch = (): typeof fetch => {
  if (!nativeManagementFetch) throw new Error('Management transport not ready');
  return nativeManagementFetch;
};

export const installTenantFetch = (): void => {
  if (installed || typeof window === 'undefined' || !window.fetch) {
    return;
  }
  installed = true;

  nativeManagementFetch = window.fetch.bind(window);
  window.fetch = createTenantFetch(
    nativeManagementFetch,
    getTenantHeaders,
    window.location.href
  );
};
