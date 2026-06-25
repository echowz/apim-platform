import { http, HttpResponse, delay } from 'msw';
import { mockLogs } from '@/mocks/data/logs';

export const logHandlers = [
  http.get('/api/logs', async ({ request }) => {
    await delay(150 + Math.random() * 200);
    const url = new URL(request.url);
    const apiId = url.searchParams.get('apiId') || '';
    const method = url.searchParams.get('method') || '';
    const status = url.searchParams.get('status') || '';
    const search = url.searchParams.get('search')?.toLowerCase() || '';
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const pageSize = parseInt(url.searchParams.get('pageSize') || '20', 10);

    let filtered = [...mockLogs];

    if (apiId) filtered = filtered.filter((l) => l.apiId === apiId);
    if (method) filtered = filtered.filter((l) => l.method === method);
    if (status) filtered = filtered.filter((l) => l.status === status);
    if (search) {
      filtered = filtered.filter(
        (l) =>
          l.apiName.toLowerCase().includes(search) ||
          l.endpoint.toLowerCase().includes(search)
      );
    }

    filtered.sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const paged = filtered.slice(start, start + pageSize);

    return HttpResponse.json({ data: paged, total, page, pageSize });
  }),

  http.get('/api/logs/:id', async ({ params }) => {
    await delay(100 + Math.random() * 150);
    const { id } = params;
    const log = mockLogs.find((l) => l.id === id);
    if (!log) {
      return new HttpResponse(null, { status: 404 });
    }
    return HttpResponse.json({ data: log });
  }),
];
