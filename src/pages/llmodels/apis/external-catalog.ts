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
import { queryCatalogList } from './index';

const EXTERNAL_CATALOG = '/model-catalog/external';

export function queryExternalCatalog(
  params: Global.SearchParams & { source: ExternalSource },
  options?: Global.ListRequestOptions
) {
  return request<Global.PageResponse<ExternalItem>>(EXTERNAL_CATALOG, {
    method: 'GET',
    params,
    cancelToken: options?.token,
    skipErrorHandler: options?.skipErrorHandler
  });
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
  const detail = await request<ExternalItem>(EXTERNAL_CATALOG + '/detail', {
    method: 'GET',
    params: { source: item.source, id: item.id },
    signal,
    skipErrorHandler: true
  });
  if (!sameArtifact(item, detail)) throw new Error('Catalog item changed');
  return detail;
}
