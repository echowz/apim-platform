import type { Endpoint } from '@/types/api';
import { EndpointForm } from './EndpointForm';
import { Button } from '@/components/common/Button';
import { EmptyState } from '@/components/common/EmptyState';

interface EndpointEditorProps {
  endpoints: Endpoint[];
  onChange: (endpoints: Endpoint[]) => void;
  errors?: Record<number, Record<string, string>>;
}

let epIdCounter = 0;

function createEndpoint(): Endpoint {
  return {
    id: `ep-new-${++epIdCounter}`,
    path: '',
    method: 'GET',
    summary: '',
    description: '',
    parameters: [],
    responses: [],
  };
}

export function EndpointEditor({ endpoints, onChange, errors = {} }: EndpointEditorProps) {
  const updateEndpoint = (index: number, updated: Endpoint) => {
    const list = endpoints.map((ep, i) => (i === index ? updated : ep));
    onChange(list);
  };

  const removeEndpoint = (index: number) => {
    onChange(endpoints.filter((_, i) => i !== index));
  };

  const addEndpoint = () => {
    onChange([...endpoints, createEndpoint()]);
  };

  return (
    <div className="space-y-4">
      {endpoints.length === 0 ? (
        <EmptyState
          title="No endpoints yet"
          description="Click 'Add Endpoint' to define one."
        />
      ) : (
        endpoints.map((ep, idx) => (
          <EndpointForm
            key={ep.id}
            endpoint={ep}
            index={idx}
            onChange={updateEndpoint}
            onRemove={removeEndpoint}
            errors={errors[idx] || {}}
          />
        ))
      )}
      <Button variant="secondary" onClick={addEndpoint}>
        + Add Endpoint
      </Button>
    </div>
  );
}
