import type { RequestLog } from '@/types/log';
import { MethodBadge } from '@/components/api-detail/MethodBadge';
import { formatDate, formatDuration } from '@/lib/utils';

interface LogDetailPanelProps {
  log: RequestLog;
  onClose: () => void;
}

export function LogDetailPanel({ log, onClose }: LogDetailPanelProps) {
  return (
    <div className="fixed right-0 top-0 h-full w-full max-w-lg bg-white shadow-xl border-l border-gray-200 z-40 overflow-y-auto">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Request Details</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-gray-100 text-gray-400"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <MethodBadge method={log.method} />
            <span className="font-mono text-sm">{log.endpoint}</span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-gray-500">API:</span>{' '}
              <span className="font-medium text-gray-900">{log.apiName}</span>
            </div>
            <div>
              <span className="text-gray-500">Status:</span>{' '}
              <span className="font-medium">{log.statusCode}</span>
            </div>
            <div>
              <span className="text-gray-500">Duration:</span>{' '}
              <span className="font-medium">{formatDuration(log.durationMs)}</span>
            </div>
            <div>
              <span className="text-gray-500">Timestamp:</span>{' '}
              <span className="font-medium">{formatDate(log.timestamp)}</span>
            </div>
            {log.ip && (
              <div>
                <span className="text-gray-500">IP:</span>{' '}
                <span className="font-medium">{log.ip}</span>
              </div>
            )}
            {log.userAgent && (
              <div className="col-span-2">
                <span className="text-gray-500">User Agent:</span>{' '}
                <span className="font-medium text-xs">{log.userAgent}</span>
              </div>
            )}
          </div>

          {log.requestBody && (
            <div>
              <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Request Body</h4>
              <pre className="text-xs bg-gray-50 p-3 rounded overflow-x-auto">
                {JSON.stringify(JSON.parse(log.requestBody), null, 2)}
              </pre>
            </div>
          )}

          {log.responseBody && (
            <div>
              <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Response Body</h4>
              <pre className="text-xs bg-gray-50 p-3 rounded overflow-x-auto">
                {JSON.stringify(JSON.parse(log.responseBody), null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
