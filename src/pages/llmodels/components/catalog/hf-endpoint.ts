import {
  TENANT_CHANGE_EVENT,
  TENANT_SCOPE_STORAGE_KEY,
  getCurrentTenantScope,
  readStoredTenantScope
} from '@/tenant/scope-store';
import { useSyncExternalStore } from 'react';

export const PUBLIC_HF_ENDPOINT = 'https://hf-mirror.com';
const CHANGE_EVENT = 'tokenflash:hf-endpoint-change';
// Mirrors the user atom's namespaced USER_INFO_KEY. Read persisted identity
// directly so an API call also sees a change made in another tab.
const USER_KEY = 'tokenflash:userInfo';

function preferenceKey() {
  if (typeof window === 'undefined') return;
  const storage = window.localStorage;
  const userId = JSON.parse(storage.getItem(USER_KEY) || 'null')?.id;
  if (!Number.isSafeInteger(userId) || userId <= 0) return;
  const scope = readStoredTenantScope();
  // The request interceptor keeps the prior scope in memory if an adjacent
  // tab removes its storage key. Do not apply a platform preference to it.
  if (
    !scope &&
    (storage.getItem(TENANT_SCOPE_STORAGE_KEY) !== null ||
      getCurrentTenantScope().kind !== 'platform_all')
  )
    return;
  const prefix = 'tokenflash:hf-public-mirror:v1:' + userId + ':';
  if (!scope || scope.kind === 'platform_all') return prefix + 'platform_all';
  if (Number.isSafeInteger(scope.id) && scope.id > 0)
    return prefix + scope.kind + ':' + scope.id;
  return undefined;
}

export function getPublicHFEndpoint(): string {
  try {
    const key = preferenceKey();
    return key && window.localStorage.getItem(key) === '1'
      ? PUBLIC_HF_ENDPOINT
      : '';
  } catch {
    return '';
  }
}

export function setPublicHFEndpoint(enabled: boolean): boolean {
  try {
    const key = preferenceKey();
    if (!key) return false;
    // A boolean flag only. Never store or accept a user-supplied URL or token.
    if (enabled) window.localStorage.setItem(key, '1');
    else window.localStorage.removeItem(key);
    window.dispatchEvent(new window.Event(CHANGE_EVENT));
    return true;
  } catch {
    return false;
  }
}

function subscribe(notify: () => void) {
  const events = [CHANGE_EVENT, TENANT_CHANGE_EVENT, 'storage'];
  events.forEach((event) => window.addEventListener(event, notify));
  return () =>
    events.forEach((event) => window.removeEventListener(event, notify));
}

export function usePublicHFEndpoint(): string {
  return useSyncExternalStore(subscribe, getPublicHFEndpoint, () => '');
}
