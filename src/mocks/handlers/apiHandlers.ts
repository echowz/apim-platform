import { http, HttpResponse, delay } from 'msw';
import type { ApiDefinition, CreateApiPayload, UpdateApiPayload } from '@/types/api';
import { mockApis, mockApiSummaries } from '@/mocks/data/apis';

const apis: ApiDefinition[] = [...mockApis];

let nextApiId = 100;
let nextEpId = 100;

export const apiHandlers = [
  http.get('/api/apis', async ({ request }) => {
    await delay(200 + Math.random() * 300);
    const url = new URL(request.url);
    const search = url.searchParams.get('search')?.toLowerCase() || '';
    const status = url.searchParams.get('status') || '';
    const sort = url.searchParams.get('sort') || 'createdAt';
    const dir = url.searchParams.get('dir') || 'desc';
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const pageSize = parseInt(url.searchParams.get('pageSize') || '10', 10);

    let filtered = [...mockApiSummaries];

    if (search) {
      filtered = filtered.filter(
        (a) =>
          a.name.toLowerCase().includes(search) ||
          a.id.toLowerCase().includes(search)
      );
    }
    if (status && status !== 'all') {
      filtered = filtered.filter((a) => a.status === status);
    }

    filtered.sort((a, b) => {
      const aVal = String(a[sort as keyof typeof a] ?? '');
      const bVal = String(b[sort as keyof typeof b] ?? '');
      const cmp = aVal.localeCompare(bVal);
      return dir === 'asc' ? cmp : -cmp;
    });

    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const paged = filtered.slice(start, start + pageSize);

    return HttpResponse.json({ data: paged, total, page, pageSize });
  }),

  http.get('/api/apis/:id', async ({ params }) => {
    await delay(150 + Math.random() * 200);
    const { id } = params;
    const api = apis.find((a) => a.id === id);
    if (!api) {
      return new HttpResponse(null, { status: 404 });
    }
    return HttpResponse.json({ data: api });
  }),

  http.post('/api/apis', async ({ request }) => {
    await delay(200 + Math.random() * 300);
    const body = (await request.json()) as CreateApiPayload;
    const now = new Date().toISOString();
    const newApi: ApiDefinition = {
      id: `api-${nextApiId++}`,
      name: body.name,
      version: body.version,
      description: body.description,
      baseUrl: body.baseUrl,
      status: 'active',
      mockEnabled: false,
      endpoints: body.endpoints.map((ep) => ({
        ...ep,
        id: `ep-${nextEpId++}`,
      })),
      createdAt: now,
      updatedAt: now,
    };
    apis.push(newApi);
    return HttpResponse.json({ data: newApi }, { status: 201 });
  }),

  http.put('/api/apis/:id', async ({ params, request }) => {
    await delay(200 + Math.random() * 300);
    const { id } = params;
    const body = (await request.json()) as UpdateApiPayload;
    const index = apis.findIndex((a) => a.id === id);
    if (index === -1) {
      return new HttpResponse(null, { status: 404 });
    }
    const updated: ApiDefinition = {
      ...apis[index],
      ...body,
      endpoints: body.endpoints
        ? body.endpoints.map((ep) => ({
            ...ep,
            id: `ep-${nextEpId++}`,
          }))
        : apis[index].endpoints,
      updatedAt: new Date().toISOString(),
    };
    apis[index] = updated;
    return HttpResponse.json({ data: updated });
  }),

  http.delete('/api/apis/:id', async ({ params }) => {
    await delay(100 + Math.random() * 200);
    const { id } = params;
    const index = apis.findIndex((a) => a.id === id);
    if (index === -1) {
      return new HttpResponse(null, { status: 404 });
    }
    apis.splice(index, 1);
    return HttpResponse.json({ success: true });
  }),

  http.patch('/api/apis/:id/mock', async ({ params, request }) => {
    await delay(100 + Math.random() * 200);
    const { id } = params;
    const body = (await request.json()) as { enabled: boolean };
    const api = apis.find((a) => a.id === id);
    if (!api) {
      return new HttpResponse(null, { status: 404 });
    }
    api.mockEnabled = body.enabled;
    api.updatedAt = new Date().toISOString();
    return HttpResponse.json({ data: api });
  }),

  http.patch('/api/apis/:id/status', async ({ params, request }) => {
    await delay(100 + Math.random() * 200);
    const { id } = params;
    const body = (await request.json()) as { status: 'active' | 'inactive' };
    const api = apis.find((a) => a.id === id);
    if (!api) {
      return new HttpResponse(null, { status: 404 });
    }
    api.status = body.status;
    api.updatedAt = new Date().toISOString();
    return HttpResponse.json({ data: api });
  }),
];
