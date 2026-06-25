import { Badge } from '@/components/common/Badge';

interface ApiStatusSummaryProps {
  active: number;
  inactive: number;
  total: number;
}

export function ApiStatusSummary({ active, inactive, total }: ApiStatusSummaryProps) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-sm text-gray-500">
        {total} total
      </span>
      <Badge variant="success" size="sm">
        {active} active
      </Badge>
      <Badge variant="default" size="sm">
        {inactive} inactive
      </Badge>
    </div>
  );
}
