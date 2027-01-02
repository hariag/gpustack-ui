// A workspace stamp is a freshness precondition. Access is decided by the API.
import { request } from '@umijs/max';
import { createContext } from 'react';
import type { InspectionKind } from './api';

export type Workspace = {
  user_id: number;
  principal_id: number | null;
  role: 'admin' | 'owner' | 'member' | 'personal';
  space: 'platform' | 'organization' | 'personal';
  scope: string;
  skills: InspectionKind[];
  can_propose: boolean;
};
export type Preferences = {
  style: 'default' | 'steps' | 'brief';
  language: 'auto' | 'zh' | 'ja' | 'ko' | 'en';
  favorites: InspectionKind[];
  paused: boolean;
};
export type PersonalMemory = {
  revision?: string | null;
  expires_at?: string | null;
  preferences?: Preferences | null;
};
export type WorkspaceTurn = {
  scope: string;
  temporary: boolean;
  canInspect: boolean;
  revision?: string;
};
export const ActionWorkspace = createContext<string | undefined>(undefined);
export const workspaceHeaders = (scope?: string): Record<string, string> =>
  scope ? { 'X-TokenFlash-Assistant-Scope': scope } : {};

export function belongsTo(identity: string, workspace: Workspace) {
  const [user, org, role] = JSON.parse(identity);
  if (
    typeof workspace.scope !== 'string' ||
    !/^[0-9a-f]{64}$/.test(workspace.scope) ||
    user !== workspace.user_id ||
    !Array.isArray(workspace.skills)
  )
    return false;
  if (
    role &&
    role !== workspace.role &&
    !(role === 'platform_all' && workspace.space === 'personal')
  )
    return false;
  return (
    org === workspace.principal_id ||
    (org == null &&
      workspace.space === 'personal' &&
      workspace.principal_id === user)
  );
}

export function currentMemory(value: PersonalMemory | undefined) {
  return value?.revision &&
    value.preferences &&
    !value.preferences.paused &&
    Date.parse(value.expires_at || '') > Date.now()
    ? value
    : undefined;
}

export function checkWorkspace(signal: AbortSignal, scope?: string) {
  return request<Workspace>('/assistant/workspace', {
    signal,
    headers: workspaceHeaders(scope),
    skipErrorHandler: true
  });
}
export function readMemory(scope: string, signal?: AbortSignal) {
  return request<PersonalMemory>('/assistant/memory', {
    headers: workspaceHeaders(scope),
    signal,
    skipErrorHandler: true
  });
}
export function writeMemory(
  scope: string,
  revision: string | null | undefined,
  preferences: Preferences,
  days?: number
) {
  return request<PersonalMemory>('/assistant/memory', {
    method: 'PUT',
    headers: workspaceHeaders(scope),
    data: { revision, preferences, days },
    skipErrorHandler: true
  });
}
export function removeMemory(scope: string, revision: string) {
  return request<PersonalMemory>('/assistant/memory', {
    method: 'DELETE',
    headers: workspaceHeaders(scope),
    params: { revision },
    skipErrorHandler: true
  });
}
export function discardHints(scope: string, id: string) {
  return request<void>('/assistant/conversations/' + encodeURIComponent(id), {
    method: 'DELETE',
    headers: workspaceHeaders(scope),
    skipErrorHandler: true
  });
}
