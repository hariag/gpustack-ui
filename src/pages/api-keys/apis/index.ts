import { request } from '@umijs/max';
import { FormData, ListItem } from '../config/types';

export const APIS_KEYS_API = '/api-keys';

export async function queryApisKeysList(
  params: Global.SearchParams,
  options?: Global.ListRequestOptions
) {
  return request<Global.PageResponse<ListItem>>(`${APIS_KEYS_API}`, {
    ...(options?.token ? { cancelToken: options.token } : {}),
    ...(options?.skipErrorHandler ? { skipErrorHandler: true } : {}),
    method: 'GET',
    params
  });
}

export async function createApisKey(params: { data: FormData }) {
  return request<ListItem>(`${APIS_KEYS_API}`, {
    method: 'POST',
    data: params.data
  });
}

// A partial body: the update is a partial one on the server too, which
// writes only the fields the client set.
export async function updateApisKey(
  id: number,
  params: { data: Partial<FormData> }
) {
  return request<ListItem>(`${APIS_KEYS_API}/${id}`, {
    method: 'PUT',
    data: params.data
  });
}

export async function deleteApisKey(id: number) {
  return request(`${APIS_KEYS_API}/${id}`, {
    method: 'DELETE'
  });
}
