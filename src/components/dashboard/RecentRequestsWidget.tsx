import { useRecentRequests } from '@/hooks/useDashboardStats';
import { Card } from '@/components/common/Card';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { formatRelativeTime, formatDuration, getLogStatusColor } from '@/lib/utils';

export function RecentRequestsWidget() {
  const { data, isLoading, isError } = useRecentRequests();

  if (isLoading) return <LoadingSpinner size="sm" label="Loading recent requests..." />;
  if (isError) return <div className="text-sm text-red-500">Failed to load recent requests.</div>;
  if (!data?.data?.length) {
    return (
      <EmptyState
        title="No recent requests"
        description="Try calling an API endpoint to see requests here."
      />
    );
  }

  const requests = data.data;
  return (
    <Card title="Recent Requests">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b border-gray-200">
              <th className="pb-2 font-medium">API</th>
              <th className="pb-2 font-medium">Endpoint</th>
              <th className="pb-2 font-medium">Status</th>
              <th className="pb-2 font-medium">Duration</th>
              <th className="pb-2 font-medium">Time</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-2 pr-4 text-gray-900">{req.apiName}</td>
                <td className="py-2 pr-4">
                  <span className="font-mono text-xs">{req.endpoint}</span>
                </td>
                <td className={`py-2 pr-4 font-medium ${getLogStatusColor(req.statusCode < 400 ? 'success' : 'error')}`}>
                  {req.statusCode}
                </td>
                <td className="py-2 pr-4 text-gray-500">{formatDuration(req.durationMs)}</td>
                <td className="py-2 text-gray-500">{formatRelativeTime(req.timestamp)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
