import type { ApiDefinition } from '@/types/api';
import { Badge } from '@/components/common/Badge';
import { StatusIndicator } from '@/components/common/StatusIndicator';
import { formatDate } from '@/lib/utils';

interface ApiOverviewProps {
  api: ApiDefinition;
}

export function ApiOverview({ api }: ApiOverviewProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <h2 className="text-xl font-bold text-gray-900">{api.name}</h2>
        <Badge variant={api.mockEnabled ? 'warning' : 'default'} size="sm">
          {api.mockEnabled ? 'Mock Server' : 'Live'}
        </Badge>
      </div>
      <p className="text-sm text-gray-600">{api.description}</p>
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="text-gray-500">Version:</span>{' '}
          <span className="font-medium text-gray-900">{api.version}</span>
        </div>
        <div>
          <span className="text-gray-500">Status:</span>{' '}
          <StatusIndicator status={api.status} />
        </div>
        <div>
          <span className="text-gray-500">Base URL:</span>{' '}
          <span className="font-mono text-xs text-gray-900">{api.baseUrl}</span>
        </div>
        <div>
          <span className="text-gray-500">Endpoints:</span>{' '}
          <span className="font-medium text-gray-900">{api.endpoints.length}</span>
        </div>
        <div>
          <span className="text-gray-500">Created:</span>{' '}
          <span className="text-gray-900">{formatDate(api.createdAt)}</span>
        </div>
        <div>
          <span className="text-gray-500">Updated:</span>{' '}
          <span className="text-gray-900">{formatDate(api.updatedAt)}</span>
        </div>
      </div>
    </div>
  );
}
