import type { HttpMethod } from './api';

export type LogStatus = 'success' | 'error' | 'pending';

export interface RequestLog {
  id: string;
  apiId: string;
  apiName: string;
  endpoint: string;
  method: HttpMethod;
  statusCode: number;
  status: LogStatus;
  durationMs: number;
  requestBody?: string;
  responseBody?: string;
  timestamp: string;
  ip?: string;
  userAgent?: string;
}

export interface LogFilterParams {
  apiId?: string;
  method?: HttpMethod;
  statusCode?: number;
  status?: LogStatus;
  from?: string;
  to?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}
