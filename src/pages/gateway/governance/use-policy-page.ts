import { PaginationKey } from '@/config/settings';
import { usePaginationStatus } from '@/hooks/use-pagination-status';
import {
  type PaginatedResponse,
  queryQuotaStatus,
  type QuotaStatusItem
} from '@/services/enterprise/apis';
import { useCallback, useEffect, useRef, useState } from 'react';

const DEFAULT_PAGE_SIZE = 10;

interface PageOptions<T> {
  tableName: string;
  query: (params: Record<string, unknown>) => Promise<PaginatedResponse<T>>;
  initialScopeType?: string;
  initialScopeId?: number;
}

export default function usePolicyPage<T>({
  tableName,
  query,
  initialScopeType,
  initialScopeId
}: PageOptions<T>) {
  const { pagination, setPagination } = usePaginationStatus(tableName);
  const [perPage, setPerPage] = useState<number>(
    pagination.perPage || DEFAULT_PAGE_SIZE
  );
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [items, setItems] = useState<T[]>([]);
  const [statuses, setStatuses] = useState<QuotaStatusItem[]>([]);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  const requestNumber = useRef(0);

  const loadData = useCallback(async () => {
    const ticket = ++requestNumber.current;
    setLoading(true);
    setFailed(false);
    const filters = {
      ...(initialScopeType && { scope_type: initialScopeType }),
      ...(initialScopeId != null && { scope_id: initialScopeId })
    };
    try {
      const [data, meta] = await Promise.all([
        query({ page, perPage, ...filters }),
        tableName === PaginationKey.QuotaPolicies
          ? queryQuotaStatus(filters)
          : undefined
      ]);
      if (ticket !== requestNumber.current) return;
      const { total: count, totalPage } = data.pagination;
      if (page > Math.max(totalPage, 1)) {
        setPage(Math.max(totalPage, 1));
        return;
      }
      setItems(data.items);
      setTotal(count);
      setStatuses(meta?.items ?? []);
    } catch {
      if (ticket !== requestNumber.current) return;
      setFailed(true);
      setItems([]);
      setStatuses([]);
      setTotal(0);
    } finally {
      if (ticket === requestNumber.current) setLoading(false);
    }
  }, [page, perPage, query, tableName, initialScopeType, initialScopeId]);

  useEffect(() => {
    void loadData();
    return () => {
      requestNumber.current++;
    };
  }, [loadData]);
  return {
    failed,
    loading,
    items,
    statuses,
    loadData,
    refreshAfterCreate: () => (page === 1 ? loadData() : setPage(1)),
    paging: {
      size: 'middle' as const,
      pageSize: perPage,
      current: page,
      total,
      showSizeChanger: true,
      hideOnSinglePage: perPage === DEFAULT_PAGE_SIZE,
      onChange: (next: number, size: number) => {
        setPage(size === perPage ? next : 1);
        setPerPage(size);
        setPagination({ perPage: size });
      }
    }
  };
}
