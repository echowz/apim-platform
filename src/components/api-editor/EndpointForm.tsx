import type { Endpoint, HttpMethod } from '@/types/api';
import { MethodBadge } from '@/components/api-detail/MethodBadge';
import { ParameterEditor } from './ParameterEditor';
import { ResponseSchemaEditor } from './ResponseSchemaEditor';
import { Button } from '@/components/common/Button';

interface EndpointFormProps {
  endpoint: Endpoint;
  index: number;
  onChange: (index: number, endpoint: Endpoint) => void;
  onRemove: (index: number) => void;
  errors: Record<string, string>;
}

const methods: HttpMethod[] = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

export function EndpointForm({
  endpoint,
  index,
  onChange,
  onRemove,
  errors,
}: EndpointFormProps) {
  const update = (patch: Partial<Endpoint>) => {
    onChange(index, { ...endpoint, ...patch });
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <select
            value={endpoint.method}
            onChange={(e) => update({ method: e.target.value as HttpMethod })}
            className="border border-gray-300 rounded px-2 py-1 text-xs font-bold"
          >
            {methods.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          {endpoint.path && <MethodBadge method={endpoint.method} />}
        </div>
        <Button variant="danger" size="sm" onClick={() => onRemove(index)}>
          Remove
        </Button>
      </div>
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">
          Path <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={endpoint.path}
          onChange={(e) => update({ path: e.target.value })}
          className={`w-full border rounded px-3 py-2 text-sm font-mono ${
            errors.path ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="/resource"
        />
        {errors.path && <p className="mt-1 text-xs text-red-500">{errors.path}</p>}
      </div>
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">Summary</label>
        <input
          type="text"
          value={endpoint.summary}
          onChange={(e) => update({ summary: e.target.value })}
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
          placeholder="Brief description of this endpoint"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">Description</label>
        <textarea
          value={endpoint.description}
          onChange={(e) => update({ description: e.target.value })}
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
          rows={2}
          placeholder="Detailed description..."
        />
      </div>
      <div>
        <h5 className="text-xs font-semibold text-gray-500 uppercase mb-1">Parameters</h5>
        <ParameterEditor
          parameters={endpoint.parameters}
          onChange={(params) => update({ parameters: params })}
        />
      </div>
      <div>
        <h5 className="text-xs font-semibold text-gray-500 uppercase mb-1">Responses</h5>
        <ResponseSchemaEditor
          responses={endpoint.responses}
          onChange={(resps) => update({ responses: resps })}
        />
      </div>
    </div>
  );
}
