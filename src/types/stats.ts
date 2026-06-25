import type { HttpMethod } from './api';

export interface DashboardStats {
  totalApis: number;
  activeApis: number;
  inactiveApis: number;
  totalEndpoints: number;
  totalRequests24h: number;
  successRate24h: number;
  avgResponseTimeMs: number;
  mockEnabledCount: number;
}

export interface RecentRequest {
  id: string;
  apiName: string;
  endpoint: string;
  method: HttpMethod;
  statusCode: number;
  durationMs: number;
  timestamp: string;
}
