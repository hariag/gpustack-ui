import { request } from '@umijs/max';

export async function queryCurrentUserState(opts?: Record<string, any>) {
  return request<Global.UserInfo>(`/users/me`, {
    method: 'GET',
    skipErrorHandler: true,
    ...opts
  });
}

export async function queryVersionInfo() {
  return request(`/version`, {
    // Optional build metadata must not interrupt sign-in.
    method: 'GET',
    skipErrorHandler: true
  });
}

export async function updateCheck() {
  return request(`/update/`, {
    method: 'GET'
  });
}
