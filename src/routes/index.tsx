export const ROUTES = {
  DASHBOARD: '/',
  API_LIST: '/apis',
  API_CREATE: '/apis/new',
  API_DETAIL: '/apis/:apiId',
  API_EDIT: '/apis/:apiId/edit',
  REQUEST_LOGS: '/logs',
} as const;

export type AppRoutes = (typeof ROUTES)[keyof typeof ROUTES];

export function apiDetailPath(apiId: string): string {
  return `/apis/${apiId}`;
}

export function apiEditPath(apiId: string): string {
  return `/apis/${apiId}/edit`;
}
