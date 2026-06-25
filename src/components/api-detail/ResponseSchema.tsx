import type { ResponseSchema as ResponseSchemaType } from '@/types/api';
import { Badge } from '@/components/common/Badge';

interface ResponseSchemaProps {
  responses: ResponseSchemaType[];
}

const statusBadgeVariant = (code: number): 'success' | 'danger' | 'warning' | 'default' => {
  if (code >= 200 && code < 300) return 'success';
  if (code >= 400 && code < 500) return 'warning';
  if (code >= 500) return 'danger';
  return 'default';
};

export function ResponseSchema({ responses }: ResponseSchemaProps) {
  if (responses.length === 0) {
    return <p className="text-sm text-gray-500 italic">No responses defined</p>;
  }

  return (
    <div className="space-y-2">
      {responses.map((resp, idx) => (
        <div key={idx} className="flex items-start gap-3 text-sm">
          <Badge variant={statusBadgeVariant(resp.statusCode)} size="sm">
            {resp.statusCode}
          </Badge>
          <div className="flex-1">
            <p className="text-gray-700">{resp.description}</p>
            <p className="text-xs text-gray-500 mt-0.5">{resp.contentType}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
