import type { ApiSummary } from '@/types/api';
import { StatusIndicator } from '@/components/common/StatusIndicator';
import { Badge } from '@/components/common/Badge';
import { Toggle } from '@/components/common/Toggle';
import { formatDate } from '@/lib/utils';

interface ApiTableRowProps {
  api: ApiSummary;
  onSelect: (id: string) => void;
}

export function ApiTableRow({ api, onSelect }: ApiTableRowProps) {
  return (
    <tr
      className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
      onClick={() => onSelect(api.id)}
    >
      <td className="py-3 pr-4">
        <span className="font-medium text-gray-900">{api.name}</span>
      </td>
      <td className="py-3 pr-4 text-sm text-gray-500">{api.version}</td>
      <td className="py-3 pr-4">
        <StatusIndicator status={api.status} />
      </td>
      <td className="py-3 pr-4">
        <Badge variant={api.mockEnabled ? 'success' : 'default'} size="sm">
          {api.mockEnabled ? 'Mock' : 'Live'}
        </Badge>
      </td>
      <td className="py-3 pr-4 text-sm text-gray-500">{api.endpointCount}</td>
      <td className="py-3 pr-4 text-sm text-gray-500">{formatDate(api.createdAt)}</td>
      <td className="py-3">
        <Toggle
          enabled={api.mockEnabled}
          onChange={() => {}}
          label=""
        />
      </td>
    </tr>
  );
}
