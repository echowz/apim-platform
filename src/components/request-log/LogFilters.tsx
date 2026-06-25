import { Select } from '@/components/common/Select';

interface LogFiltersProps {
  apiId?: string;
  method?: string;
  status?: string;
  onApiIdChange: (v: string) => void;
  onMethodChange: (v: string) => void;
  onStatusChange: (v: string) => void;
}

const methods: { value: string; label: string }[] = [
  { value: '', label: 'All Methods' },
  { value: 'GET', label: 'GET' },
  { value: 'POST', label: 'POST' },
  { value: 'PUT', label: 'PUT' },
  { value: 'PATCH', label: 'PATCH' },
  { value: 'DELETE', label: 'DELETE' },
];

const statuses: { value: string; label: string }[] = [
  { value: '', label: 'All Statuses' },
  { value: 'success', label: 'Success' },
  { value: 'error', label: 'Error' },
  { value: 'pending', label: 'Pending' },
];

export function LogFilters({
  method = '',
  status = '',
  onMethodChange,
  onStatusChange,
}: LogFiltersProps) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-40">
        <Select
          value={method}
          onChange={onMethodChange}
          options={methods}
          placeholder="Method"
        />
      </div>
      <div className="w-40">
        <Select
          value={status}
          onChange={onStatusChange}
          options={statuses}
          placeholder="Status"
        />
      </div>
    </div>
  );
}
