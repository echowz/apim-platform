import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { ApiDefinition } from '@/types/api';
import { queryKeys } from './useApis';

export function useApiDetail(id: string | null) {
  return useQuery<{ data: ApiDefinition }>({
    queryKey: queryKeys.detail(id ?? ''),
    queryFn: () => api.get<{ data: ApiDefinition }>(`/apis/${id}`),
    enabled: !!id,
  });
}
