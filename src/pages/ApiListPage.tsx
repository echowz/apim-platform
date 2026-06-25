import { useNavigate } from 'react-router-dom';
import { useApis } from '@/hooks/useApis';
import { useFilterStore } from '@/stores/filterStore';
import { ApiTable } from '@/components/api-list/ApiTable';
import { ApiTableFilters } from '@/components/api-list/ApiTableFilters';
import { ApiTablePagination } from '@/components/api-list/ApiTablePagination';
import { Button } from '@/components/common/Button';
import { apiDetailPath } from '@/routes';

export function ApiListPage() {
  const navigate = useNavigate();
  const filters = useFilterStore();
  const { data, isLoading } = useApis(filters);
  const apis = data?.data ?? [];
  const total = data?.total ?? 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">APIs</h1>
        <Button variant="primary" onClick={() => navigate('/apis/new')}>
          New API
        </Button>
      </div>
      <ApiTableFilters
        searchQuery={filters.searchQuery}
        statusFilter={filters.statusFilter}
        onSearchChange={filters.setSearch}
        onStatusChange={(s) => filters.setStatusFilter(s as 'all' | 'active' | 'inactive')}
      />
      <div className="bg-white rounded-lg border border-gray-200">
        <ApiTable
          apis={apis}
          loading={isLoading}
          onSelect={(id) => navigate(apiDetailPath(id))}
        />
      </div>
      <ApiTablePagination
        page={filters.page}
        pageSize={filters.pageSize}
        total={total}
        onPageChange={filters.setPage}
      />
    </div>
  );
}
