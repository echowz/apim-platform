import { http, HttpResponse, delay } from 'msw';
import { mockDashboardStats, mockRecentRequests } from '@/mocks/data/stats';

export const statsHandlers = [
  http.get('/api/stats/dashboard', async () => {
    await delay(100 + Math.random() * 200);
    return HttpResponse.json({ data: mockDashboardStats });
  }),

  http.get('/api/stats/recent', async ({ request }) => {
    await delay(100 + Math.random() * 150);
    const url = new URL(request.url);
    const limit = parseInt(url.searchParams.get('limit') || '5', 10);
    return HttpResponse.json({ data: mockRecentRequests.slice(0, limit) });
  }),
];
