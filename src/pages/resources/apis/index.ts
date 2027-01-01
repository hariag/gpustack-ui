import { TOKENFLASH_API_BASE_URL } from '@/config/settings';
import { downloadFile } from '@/utils/download-stream';
import { request } from '@umijs/max';
import { message } from 'antd';
import qs from 'query-string';
import {
  GPUAllocations,
  GPUDeviceItem,
  GPUDeviceLabelsUpdate,
  GPUDeviceUpdate,
  ListItem,
  ModelFile,
  WorkerLabelOption,
  WorkerLabelsUpdate
} from '../config/types';
import { workerPrivateKeyFilename } from '../utils/ssh-access';

export const WORKERS_API = '/workers';
export const GPU_DEVICES_API = '/gpu-devices';
export const MODEL_FILES_API = '/model-files';

const matchFilename = (disposition: string | null): string | undefined => {
  if (!disposition) return '';

  const match = disposition.match(/filename="?([^"]+)"?/);
  const filename = match ? match[1] : '';
  return filename;
};

// download stream data and save as a csv file
export async function downloadWorkerPrivateKey({
  id
}: {
  id: string | number;
}) {
  try {
    const res = await fetch(
      `/${TOKENFLASH_API_BASE_URL}${WORKERS_API}/${id}/privatekey`
    );
    // header
    const contentDispostion = res.headers.get('content-Disposition');
    const filename =
      matchFilename(contentDispostion) || workerPrivateKeyFilename(id);
    if (res.ok) {
      const blob = await res.blob();
      downloadFile(blob, filename);
    }
  } catch (error) {
    message.error('Download failed');
  }
}

export async function queryWorkersList<T extends Record<string, any>>(
  params: Global.SearchParams & T,
  options?: {
    signal?: AbortSignal;
    token?: any;
    skipErrorHandler?: boolean;
  }
) {
  return request<Global.PageResponse<ListItem>>(`${WORKERS_API}`, {
    method: 'GET',
    params,
    paramsSerializer: (query) => qs.stringify(query),
    signal: options?.signal,
    cancelToken: options?.token,
    skipErrorHandler: options?.skipErrorHandler
  });
}

export async function queryWorker(
  id: string | number,
  options?: { skipErrorHandler?: boolean }
) {
  return request<ListItem>(`${WORKERS_API}/${id}`, {
    method: 'GET',
    skipErrorHandler: options?.skipErrorHandler
  });
}

export async function queryWorkerLabelOptions(
  params: { cluster_id?: number },
  options?: { token?: any; skipErrorHandler?: boolean }
) {
  return request<WorkerLabelOption[]>(`${WORKERS_API}/label-options`, {
    method: 'GET',
    params,
    cancelToken: options?.token,
    skipErrorHandler: options?.skipErrorHandler
  });
}

export async function queryGpuDevicesList<T extends Record<string, any>>(
  params: Global.SearchParams & T,
  options?: { token?: any; signal?: AbortSignal; skipErrorHandler?: boolean }
) {
  return request<Global.PageResponse<GPUDeviceItem>>(`${GPU_DEVICES_API}`, {
    method: 'GET',
    params,
    paramsSerializer: (query) => qs.stringify(query),
    signal: options?.signal,
    cancelToken: options?.token,
    skipErrorHandler: options?.skipErrorHandler
  });
}

export async function queryGPUDeviceItem(id: string) {
  return request<GPUDeviceItem>(
    `${GPU_DEVICES_API}/${encodeURIComponent(id)}`,
    {
      method: 'GET'
    }
  );
}

export async function queryGPUAllocations(
  id: string,
  options?: { token?: any; skipErrorHandler?: boolean }
) {
  return request<GPUAllocations>(
    `${GPU_DEVICES_API}/${encodeURIComponent(id)}/allocations`,
    {
      method: 'GET',
      cancelToken: options?.token,
      skipErrorHandler: options?.skipErrorHandler
    }
  );
}

export async function updateGPUDevice(id: string, data: GPUDeviceUpdate) {
  return request<GPUDeviceItem>(
    `${GPU_DEVICES_API}/${encodeURIComponent(id)}`,
    {
      method: 'PUT',
      data
    }
  );
}

export async function updateGPUDeviceLabels(
  data: GPUDeviceLabelsUpdate
): Promise<void> {
  return request<void>(`${GPU_DEVICES_API}/labels`, {
    method: 'POST',
    data
  });
}

export async function queryGPULabelOptions(
  params: { cluster_id?: number },
  options?: { token?: any; skipErrorHandler?: boolean }
) {
  return request<WorkerLabelOption[]>(`${GPU_DEVICES_API}/label-options`, {
    method: 'GET',
    params,
    cancelToken: options?.token,
    ignoreNotFound: true,
    skipErrorHandler: options?.skipErrorHandler
  }).catch(async (error) => {
    if ((error?.response?.status ?? error?.status) !== 404) throw error;
    const devices = await request<Global.PageResponse<GPUDeviceItem>>(
      GPU_DEVICES_API,
      {
        method: 'GET',
        params: { ...params, page: -1 },
        cancelToken: options?.token,
        skipErrorHandler: true
      }
    );
    const labels = new Map<string, Set<string>>();
    for (const gpu of devices.items) {
      for (const [key, value] of Object.entries(gpu.labels ?? {})) {
        if (!key || key.includes('=') || typeof value !== 'string') continue;
        const values = labels.get(key) ?? new Set<string>();
        values.add(value);
        labels.set(key, values);
      }
    }
    return Array.from(labels, ([key, values]) => ({
      key,
      values: Array.from(values)
    }));
  });
}

export async function deleteWorker(id: string | number) {
  return request(`${WORKERS_API}/${id}`, {
    method: 'DELETE'
  });
}

export async function updateWorker(id: string | number, data: any) {
  return request(`${WORKERS_API}/${id}`, {
    method: 'PUT',
    data
  });
}

export async function updateWorkerLabels(
  data: WorkerLabelsUpdate
): Promise<void> {
  return request<void>(`${WORKERS_API}/labels`, {
    method: 'POST',
    data
  });
}

export async function queryModelFilesList(
  params: Global.SearchParams,
  options?: Global.ListRequestOptions
) {
  return request<Global.PageResponse<ModelFile>>(MODEL_FILES_API, {
    ...(options?.token ? { cancelToken: options.token } : {}),
    ...(options?.skipErrorHandler ? { skipErrorHandler: true } : {}),
    method: 'GET',
    params
  });
}

export async function deleteModelFile(
  id: string | number,
  params: { checked: boolean }
) {
  return request<Global.PageResponse<ModelFile>>(
    `${MODEL_FILES_API}/${id}?cleanup=${params.checked}`,
    {
      method: 'DELETE'
    }
  );
}

export async function updateModelFile(id: string | number, data: any) {
  return request<Global.PageResponse<ModelFile>>(`${MODEL_FILES_API}/${id}`, {
    method: 'PUT',
    data
  });
}

export async function downloadModelFile(data: any) {
  return request<Global.PageResponse<ModelFile>>(MODEL_FILES_API, {
    method: 'POST',
    data
  });
}

export async function retryDownloadModelFile(id: string | number) {
  return request<Global.PageResponse<ModelFile>>(
    `${MODEL_FILES_API}/${id}/reset`,
    {
      method: 'POST'
    }
  );
}
