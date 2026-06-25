import { useDashboardStats } from '@/hooks/useDashboardStats';
import { StatsGrid } from '@/components/dashboard/StatsGrid';
import { ApiStatusSummary } from '@/components/dashboard/ApiStatusSummary';
import { RecentRequestsWidget } from '@/components/dashboard/RecentRequestsWidget';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

export function DashboardPage() {
  const { data, isLoading, isError } = useDashboardStats();

  if (isLoading) return <LoadingSpinner size="lg" label="Loading dashboard..." />;
  if (isError) return <div className="text-red-500">Failed to load dashboard stats.</div>;

  const stats = data?.data;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        {stats && (
          <ApiStatusSummary
            active={stats.activeApis}
            inactive={stats.inactiveApis}
            total={stats.totalApis}
          />
        )}
      </div>
      {stats && <StatsGrid stats={stats} loading={false} />}
      <RecentRequestsWidget />
    </div>
  );
}
