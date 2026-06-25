import { useState } from 'react';
import type { Endpoint } from '@/types/api';
import { MethodBadge } from './MethodBadge';
import { ParameterTable } from './ParameterTable';
import { ResponseSchema } from './ResponseSchema';

interface EndpointCardProps {
  endpoint: Endpoint;
  defaultExpanded?: boolean;
}

export function EndpointCard({ endpoint, defaultExpanded = false }: EndpointCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 px-4 py-3 bg-gray-50 hover:bg-gray-100 text-left"
      >
        <MethodBadge method={endpoint.method} />
        <span className="font-mono text-sm font-medium text-gray-900">{endpoint.path}</span>
        <span className="flex-1 text-sm text-gray-500 truncate">{endpoint.summary}</span>
        <svg
          className={`w-4 h-4 text-gray-400 transition-transform ${expanded ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {expanded && (
        <div className="px-4 py-3 space-y-4">
          <p className="text-sm text-gray-600">{endpoint.description}</p>
          {endpoint.requestBody && (
            <div>
              <h5 className="text-xs font-semibold text-gray-500 uppercase mb-1">Request Body</h5>
              <pre className="text-xs bg-gray-50 p-2 rounded overflow-x-auto">
                {JSON.stringify(endpoint.requestBody, null, 2)}
              </pre>
            </div>
          )}
          <div>
            <h5 className="text-xs font-semibold text-gray-500 uppercase mb-1">Parameters</h5>
            <ParameterTable parameters={endpoint.parameters} />
          </div>
          <div>
            <h5 className="text-xs font-semibold text-gray-500 uppercase mb-1">Responses</h5>
            <ResponseSchema responses={endpoint.responses} />
          </div>
        </div>
      )}
    </div>
  );
}
