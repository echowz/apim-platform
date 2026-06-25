import type { RequestLog } from '@/types/log';
import { LogTableRow } from './LogTableRow';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';

interface LogTableProps {
  logs: RequestLog[];
  loading: boolean;
  onSelect: (id: string) => void;
  selectedId?: string;
}

export function LogTable({ logs, loading, onSelect, selectedId }: LogTableProps) {
  if (loading) return <LoadingSpinner size="md" label="Loading logs..." />;

  if (logs.length === 0) {
    return (
      <EmptyState
        title="No request logs"
        description="No requests logged yet. Try calling an API endpoint."
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-500 border-b border-gray-200">
            <th className="pb-2 pr-3 font-medium">Method</th>
            <th className="pb-2 pr-3 font-medium">API</th>
            <th className="pb-2 pr-3 font-medium">Endpoint</th>
            <th className="pb-2 pr-3 font-medium">Status</th>
            <th className="pb-2 pr-3 font-medium">Duration</th>
            <th className="pb-2 font-medium">Time</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <LogTableRow
              key={log.id}
              log={log}
              selected={selectedId === log.id}
              onSelect={onSelect}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
