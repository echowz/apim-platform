import type { Endpoint } from '@/types/api';
import { EndpointCard } from './EndpointCard';
import { EmptyState } from '@/components/common/EmptyState';

interface EndpointListProps {
  endpoints: Endpoint[];
}

export function EndpointList({ endpoints }: EndpointListProps) {
  if (endpoints.length === 0) {
    return (
      <EmptyState
        title="No endpoints defined"
        description="This API has no endpoints yet. Add one in the editor."
      />
    );
  }

  return (
    <div className="space-y-2">
      {endpoints.map((ep) => (
        <EndpointCard key={ep.id} endpoint={ep} />
      ))}
    </div>
  );
}
