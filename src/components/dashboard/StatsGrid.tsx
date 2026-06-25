import type { DashboardStats } from '@/types/stats';
import { StatsCard } from './StatsCard';

interface StatsGridProps {
  stats: DashboardStats;
  loading: boolean;
}

export function StatsGrid({ stats, loading }: StatsGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatsCard
        title="Total APIs"
        value={stats.totalApis}
        loading={loading}
      />
      <StatsCard
        title="Active APIs"
        value={stats.activeApis}
        loading={loading}
      />
      <StatsCard
        title="Total Endpoints"
        value={stats.totalEndpoints}
        loading={loading}
      />
      <StatsCard
        title="Mock Enabled"
        value={stats.mockEnabledCount}
        loading={loading}
      />
      <StatsCard
        title="Requests (24h)"
        value={stats.totalRequests24h}
        loading={loading}
        trend={{ value: stats.successRate24h, direction: stats.successRate24h >= 95 ? 'up' : 'down' }}
      />
      <StatsCard
        title="Success Rate"
        value={`${stats.successRate24h}%`}
        loading={loading}
      />
      <StatsCard
        title="Avg Response Time"
        value={`${stats.avgResponseTimeMs}ms`}
        loading={loading}
      />
      <StatsCard
        title="Inactive APIs"
        value={stats.inactiveApis}
        loading={loading}
      />
    </div>
  );
}
