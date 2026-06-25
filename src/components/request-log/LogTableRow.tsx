import type { RequestLog } from '@/types/log';
import { MethodBadge } from '@/components/api-detail/MethodBadge';
import { formatRelativeTime, formatDuration } from '@/lib/utils';

const statusColors: Record<string, string> = {
  success: 'text-green-600',
  error: 'text-red-600',
  pending: 'text-yellow-600',
};

interface LogTableRowProps {
  log: RequestLog;
  selected: boolean;
  onSelect: (id: string) => void;
}

export function LogTableRow({ log, selected, onSelect }: LogTableRowProps) {
  return (
    <tr
      className={`border-b border-gray-100 cursor-pointer ${
        selected ? 'bg-brand-50' : 'hover:bg-gray-50'
      }`}
      onClick={() => onSelect(log.id)}
    >
      <td className="py-2 pr-3">
        <MethodBadge method={log.method} />
      </td>
      <td className="py-2 pr-3 text-sm text-gray-900">{log.apiName}</td>
      <td className="py-2 pr-3 font-mono text-xs text-gray-600">{log.endpoint}</td>
      <td className={`py-2 pr-3 text-sm font-medium ${statusColors[log.status]}`}>
        {log.statusCode}
      </td>
      <td className="py-2 pr-3 text-sm text-gray-500">{formatDuration(log.durationMs)}</td>
      <td className="py-2 text-sm text-gray-500">{formatRelativeTime(log.timestamp)}</td>
    </tr>
  );
}
