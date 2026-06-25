import type { ApiSummary } from '@/types/api';
import { ApiTableRow } from './ApiTableRow';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';

interface ApiTableProps {
  apis: ApiSummary[];
  loading: boolean;
  onSelect: (id: string) => void;
}

export function ApiTable({ apis, loading, onSelect }: ApiTableProps) {
  if (loading) return <LoadingSpinner size="md" label="Loading APIs..." />;

  if (apis.length === 0) {
    return (
      <EmptyState
        title="No APIs found"
        description="No APIs match your search. Try different keywords."
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-500 border-b border-gray-200">
            <th className="pb-3 pr-4 font-medium">Name</th>
            <th className="pb-3 pr-4 font-medium">Version</th>
            <th className="pb-3 pr-4 font-medium">Status</th>
            <th className="pb-3 pr-4 font-medium">Mode</th>
            <th className="pb-3 pr-4 font-medium">Endpoints</th>
            <th className="pb-3 pr-4 font-medium">Created</th>
            <th className="pb-3 font-medium">Mock</th>
          </tr>
        </thead>
        <tbody>
          {apis.map((api) => (
            <ApiTableRow key={api.id} api={api} onSelect={onSelect} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
