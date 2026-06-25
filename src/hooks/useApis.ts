import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { ApiSummary } from '@/types/api';
import type { FilterStore } from './types';

const queryKeys = {
  all: ['apis'] as const,
  list: (params: Record<string, unknown>) => ['apis', 'list', params] as const,
  detail: (id: string) => ['apis', 'detail', id] as const,
};

export { queryKeys };

export function useApis(filters: Pick<FilterStore, 'searchQuery' | 'statusFilter' | 'sortField' | 'sortDirection' | 'page' | 'pageSize'>) {
  const params = new URLSearchParams();
  if (filters.searchQuery) params.set('search', filters.searchQuery);
  if (filters.statusFilter !== 'all') params.set('status', filters.statusFilter);
  params.set('sort', filters.sortField);
  params.set('dir', filters.sortDirection);
  params.set('page', String(filters.page));
  params.set('pageSize', String(filters.pageSize));

  const queryString = params.toString();

  return useQuery<{ data: ApiSummary[]; total: number; page: number; pageSize: number }>({
    queryKey: queryKeys.list({ ...filters }),
    queryFn: () =>
      api.get<{ data: ApiSummary[]; total: number; page: number; pageSize: number }>(
        `/apis${queryString ? `?${queryString}` : ''}`
      ),
    placeholderData: (previousData) => previousData,
  });
}
