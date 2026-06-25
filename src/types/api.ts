export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS';

export type ParameterLocation = 'query' | 'path' | 'header' | 'cookie';

export type ApiStatus = 'active' | 'inactive';

export interface Parameter {
  id: string;
  name: string;
  location: ParameterLocation;
  type: 'string' | 'integer' | 'boolean' | 'number' | 'array' | 'object';
  required: boolean;
  description: string;
  defaultValue?: string;
  example?: string;
}

export interface ResponseSchema {
  statusCode: number;
  contentType: string;
  body: Record<string, unknown>;
  description: string;
}

export interface Endpoint {
  id: string;
  path: string;
  method: HttpMethod;
  summary: string;
  description: string;
  parameters: Parameter[];
  requestBody?: Record<string, unknown>;
  responses: ResponseSchema[];
}

export interface ApiDefinition {
  id: string;
  name: string;
  version: string;
  description: string;
  baseUrl: string;
  status: ApiStatus;
  mockEnabled: boolean;
  endpoints: Endpoint[];
  createdAt: string;
  updatedAt: string;
}

export type ApiSummary = Pick<
  ApiDefinition,
  'id' | 'name' | 'version' | 'status' | 'mockEnabled' | 'createdAt' | 'updatedAt'
> & { endpointCount: number };

export interface CreateApiPayload {
  name: string;
  version: string;
  description: string;
  baseUrl: string;
  endpoints: Omit<Endpoint, 'id'>[];
}

export interface UpdateApiPayload {
  name?: string;
  version?: string;
  description?: string;
  baseUrl?: string;
  status?: ApiStatus;
  mockEnabled?: boolean;
  endpoints?: Omit<Endpoint, 'id'>[];
}
