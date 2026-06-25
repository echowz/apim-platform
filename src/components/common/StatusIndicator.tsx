import type { ApiStatus } from '@/types/api';

interface StatusIndicatorProps {
  status: ApiStatus;
}

export function StatusIndicator({ status }: StatusIndicatorProps) {
  const isActive = status === 'active';
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className={`inline-block w-2 h-2 rounded-full ${
          isActive ? 'bg-green-500' : 'bg-gray-300'
        }`}
      />
      <span className={`text-sm font-medium ${isActive ? 'text-green-700' : 'text-gray-500'}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    </span>
  );
}
