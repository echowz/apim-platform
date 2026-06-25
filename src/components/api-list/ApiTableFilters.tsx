import { SearchInput } from '@/components/common/SearchInput';
import { Select } from '@/components/common/Select';

interface ApiTableFiltersProps {
  searchQuery: string;
  statusFilter: string;
  onSearchChange: (q: string) => void;
  onStatusChange: (s: string) => void;
}

export function ApiTableFilters({
  searchQuery,
  statusFilter,
  onSearchChange,
  onStatusChange,
}: ApiTableFiltersProps) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex-1">
        <SearchInput
          value={searchQuery}
          onChange={onSearchChange}
          placeholder="Search APIs..."
        />
      </div>
      <div className="w-44">
        <Select
          value={statusFilter}
          onChange={onStatusChange}
          options={[
            { value: 'all', label: 'All Statuses' },
            { value: 'active', label: 'Active' },
            { value: 'inactive', label: 'Inactive' },
          ]}
        />
      </div>
    </div>
  );
}
