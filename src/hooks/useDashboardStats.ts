import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { DashboardStats, RecentRequest } from '@/types/stats';

const statsQueryKeys = {
  all: ['stats'] as const,
  dashboard: ['stats', 'dashboard'] as const,
  recent: (limit: number) => ['stats', 'recent', limit] as const,
};

export function useDashboardStats() {
  return useQuery<{ data: DashboardStats }>({
    queryKey: statsQueryKeys.dashboard,
    queryFn: () => api.get<{ data: DashboardStats }>('/stats/dashboard'),
    staleTime: 30_000,
  });
}

export function useRecentRequests(limit: number = 5) {
  return useQuery<{ data: RecentRequest[] }>({
    queryKey: statsQueryKeys.recent(limit),
    queryFn: () => api.get<{ data: RecentRequest[] }>(`/stats/recent?limit=${limit}`),
    staleTime: 30_000,
  });
}

export { statsQueryKeys };
