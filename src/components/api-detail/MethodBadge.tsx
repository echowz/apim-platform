import type { HttpMethod } from '@/types/api';

interface MethodBadgeProps {
  method: HttpMethod;
}

const methodColors: Record<HttpMethod, string> = {
  GET: 'bg-green-100 text-green-800',
  POST: 'bg-blue-100 text-blue-800',
  PUT: 'bg-orange-100 text-orange-800',
  PATCH: 'bg-yellow-100 text-yellow-800',
  DELETE: 'bg-red-100 text-red-800',
  HEAD: 'bg-purple-100 text-purple-800',
  OPTIONS: 'bg-gray-100 text-gray-800',
};

export function MethodBadge({ method }: MethodBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold font-mono uppercase ${methodColors[method]}`}
    >
      {method}
    </span>
  );
}
