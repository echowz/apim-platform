import type { ApiDefinition, ApiSummary } from '@/types/api';

export const mockApis: ApiDefinition[] = [
  {
    id: 'api-001',
    name: 'User Service',
    version: '2.1.0',
    description: 'User management API for authentication and profiles.',
    baseUrl: 'https://api.example.com/v2/users',
    status: 'active',
    mockEnabled: true,
    endpoints: [
      {
        id: 'ep-001',
        path: '/users',
        method: 'GET',
        summary: 'List all users',
        description: 'Retrieves a paginated list of users.',
        parameters: [
          { id: 'param-001', name: 'page', location: 'query', type: 'integer', required: false, description: 'Page number', defaultValue: '1' },
          { id: 'param-002', name: 'limit', location: 'query', type: 'integer', required: false, description: 'Items per page', defaultValue: '20' },
        ],
        responses: [
          { statusCode: 200, contentType: 'application/json', body: { users: [], total: 0 }, description: 'Successful response' },
          { statusCode: 400, contentType: 'application/json', body: { error: 'string' }, description: 'Bad request' },
        ],
      },
      {
        id: 'ep-002',
        path: '/users/:id',
        method: 'GET',
        summary: 'Get user by ID',
        description: 'Retrieves a single user by their unique ID.',
        parameters: [
          { id: 'param-003', name: 'id', location: 'path', type: 'string', required: true, description: 'User ID' },
        ],
        responses: [
          { statusCode: 200, contentType: 'application/json', body: { id: 'string', name: 'string', email: 'string' }, description: 'Successful response' },
          { statusCode: 404, contentType: 'application/json', body: { error: 'string' }, description: 'User not found' },
        ],
      },
      {
        id: 'ep-003',
        path: '/users',
        method: 'POST',
        summary: 'Create user',
        description: 'Creates a new user.',
        parameters: [],
        requestBody: { name: 'string', email: 'string', password: 'string' },
        responses: [
          { statusCode: 201, contentType: 'application/json', body: { id: 'string', name: 'string', email: 'string' }, description: 'User created' },
          { statusCode: 422, contentType: 'application/json', body: { error: 'string' }, description: 'Validation error' },
        ],
      },
    ],
    createdAt: '2026-01-15T10:00:00Z',
    updatedAt: '2026-06-20T14:30:00Z',
  },
  {
    id: 'api-002',
    name: 'Payment Gateway',
    version: '1.0.0',
    description: 'Payment processing API for transactions and invoices.',
    baseUrl: 'https://api.example.com/v1/payments',
    status: 'active',
    mockEnabled: false,
    endpoints: [
      {
        id: 'ep-004',
        path: '/charges',
        method: 'POST',
        summary: 'Create a charge',
        description: 'Processes a payment charge.',
        parameters: [],
        requestBody: { amount: 'number', currency: 'string', source: 'string' },
        responses: [
          { statusCode: 200, contentType: 'application/json', body: { id: 'string', amount: 0, currency: 'string', status: 'string' }, description: 'Charge created' },
          { statusCode: 402, contentType: 'application/json', body: { error: 'string' }, description: 'Payment failed' },
        ],
      },
      {
        id: 'ep-005',
        path: '/charges/:id',
        method: 'GET',
        summary: 'Retrieve charge',
        description: 'Gets charge details by ID.',
        parameters: [
          { id: 'param-004', name: 'id', location: 'path', type: 'string', required: true, description: 'Charge ID' },
        ],
        responses: [
          { statusCode: 200, contentType: 'application/json', body: { id: 'string', amount: 0, currency: 'string', status: 'string' }, description: 'Charge details' },
        ],
      },
    ],
    createdAt: '2026-03-01T08:00:00Z',
    updatedAt: '2026-06-18T09:15:00Z',
  },
  {
    id: 'api-003',
    name: 'Notification Service',
    version: '0.5.0',
    description: 'Email and push notification delivery API. Currently in beta.',
    baseUrl: 'https://api.example.com/v1/notifications',
    status: 'inactive',
    mockEnabled: false,
    endpoints: [
      {
        id: 'ep-006',
        path: '/send',
        method: 'POST',
        summary: 'Send notification',
        description: 'Sends an email or push notification.',
        parameters: [],
        requestBody: { type: 'string', to: 'string', subject: 'string', body: 'string' },
        responses: [
          { statusCode: 200, contentType: 'application/json', body: { id: 'string', status: 'string' }, description: 'Notification sent' },
        ],
      },
    ],
    createdAt: '2026-05-10T12:00:00Z',
    updatedAt: '2026-06-01T16:45:00Z',
  },
];

export const mockApiSummaries: ApiSummary[] = mockApis.map((a) => ({
  id: a.id,
  name: a.name,
  version: a.version,
  status: a.status,
  mockEnabled: a.mockEnabled,
  endpointCount: a.endpoints.length,
  createdAt: a.createdAt,
  updatedAt: a.updatedAt,
}));
