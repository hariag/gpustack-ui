import { request } from '@umijs/max';
import type {
  CatalogRow,
  ExternalItem,
  ExternalSource
} from '../components/catalog/external-catalog';
import {
  catalogQuery,
  sameArtifact
} from '../components/catalog/external-catalog';
import { getPublicHFEndpoint } from '../components/catalog/hf-endpoint';
import { queryCatalogList } from './index';

const EXTERNAL_CATALOG = '/model-catalog/external';

function endpointFor(source: ExternalSource) {
  return source === 'huggingface' ? getPublicHFEndpoint() : '';
}

export async function queryExternalCatalog(
  params: Global.SearchParams & { source: ExternalSource },
  options?: Global.ListRequestOptions
) {
  const endpoint = endpointFor(params.source);
  // Keep the public mirror request limited to catalog filters. In particular
  // callers cannot inject a different address or any private hub credentials.
  const query = { ...params };
  delete query.hf_endpoint;
  const page = await request<Global.PageResponse<ExternalItem>>(
    EXTERNAL_CATALOG,
    {
      method: 'GET',
      params: endpoint
        ? {
            ...catalogQuery({ ...params, origin: params.source }),
            hf_endpoint: endpoint
          }
        : query,
      cancelToken: options?.token,
      skipErrorHandler: options?.skipErrorHandler
    }
  );
  if (endpoint !== endpointFor(params.source))
    throw new Error('Hugging Face endpoint changed');
  return page;
}

export async function queryCatalogPage(
  params: Global.SearchParams,
  options?: Global.ListRequestOptions
): Promise<Global.PageResponse<CatalogRow>> {
  const query = catalogQuery(params);
  if ('source' in query && query.source) {
    const origin = query.source;
    const { items, pagination } = await queryExternalCatalog(
      { ...query, source: origin },
      options
    );
    if (items.some((item) => item.source !== origin))
      throw new Error('Unexpected catalog source');
    return { pagination, items: items.map((item) => ({ origin, item })) };
  }
  const { items, pagination } = await queryCatalogList(query, options);
  return {
    pagination,
    items: items.map((item) => ({ origin: 'builtin', item }))
  };
}

export async function queryExternalItem(
  item: ExternalItem,
  signal: AbortSignal
) {
  const endpoint = endpointFor(item.source);
  const detail = await request<ExternalItem>(EXTERNAL_CATALOG + '/detail', {
    method: 'GET',
    params: {
      source: item.source,
      id: item.id,
      ...(endpoint ? { hf_endpoint: endpoint } : {})
    },
    signal,
    skipErrorHandler: true
  });
  if (endpoint !== endpointFor(item.source) || !sameArtifact(item, detail))
    throw new Error('Catalog item changed');
  return detail;
}
