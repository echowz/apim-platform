import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { RequestLog, LogFilterParams } from '@/types/log';

const logQueryKeys = {
  all: ['logs'] as const,
  list: (params: LogFilterParams) => ['logs', 'list', params] as const,
};

export function useRequestLogs(filters: LogFilterParams) {
  const params = new URLSearchParams();
  if (filters.apiId) params.set('apiId', filters.apiId);
  if (filters.method) params.set('method', filters.method);
  if (filters.status) params.set('status', filters.status);
  if (filters.page) params.set('page', String(filters.page));
  if (filters.pageSize) params.set('pageSize', String(filters.pageSize));
  if (filters.search) params.set('search', filters.search);

  const queryString = params.toString();

  return useQuery<{ data: RequestLog[]; total: number; page: number; pageSize: number }>({
    queryKey: logQueryKeys.list(filters),
    queryFn: () =>
      api.get<{ data: RequestLog[]; total: number; page: number; pageSize: number }>(
        `/logs${queryString ? `?${queryString}` : ''}`
      ),
    placeholderData: (previousData) => previousData,
  });
}

export { logQueryKeys };
