import type { DashboardStats, RecentRequest } from '@/types/stats';
import { mockLogs } from './logs';

export const mockDashboardStats: DashboardStats = {
  totalApis: 3,
  activeApis: 2,
  inactiveApis: 1,
  totalEndpoints: 6,
  totalRequests24h: 1247,
  successRate24h: 97.2,
  avgResponseTimeMs: 63,
  mockEnabledCount: 1,
};

export const mockRecentRequests: RecentRequest[] = mockLogs.slice(0, 5).map((log) => ({
  id: log.id,
  apiName: log.apiName,
  endpoint: log.endpoint,
  method: log.method,
  statusCode: log.statusCode,
  durationMs: log.durationMs,
  timestamp: log.timestamp,
}));
