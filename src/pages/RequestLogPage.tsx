import { useState } from 'react';
import { useRequestLogs } from '@/hooks/useRequestLogs';
import { LogTable } from '@/components/request-log/LogTable';
import { LogFilters } from '@/components/request-log/LogFilters';
import { LogDetailPanel } from '@/components/request-log/LogDetailPanel';
import type { RequestLog } from '@/types/log';
import type { HttpMethod } from '@/types/api';

export function RequestLogPage() {
  const [method, setMethod] = useState('');
  const [status, setStatus] = useState('');
  const [selectedLogId, setSelectedLogId] = useState<string | null>(null);

  const filters = {
    method: (method || undefined) as HttpMethod | undefined,
    status: (status || undefined) as 'success' | 'error' | 'pending' | undefined,
    page: 1,
    pageSize: 20,
  };

  const { data, isLoading } = useRequestLogs(filters);
  const logs = data?.data ?? [];
  const selectedLog = logs.find((l: RequestLog) => l.id === selectedLogId) ?? null;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">Request Logs</h1>
      <LogFilters
        method={method}
        status={status}
        onApiIdChange={() => {}}
        onMethodChange={setMethod}
        onStatusChange={setStatus}
      />
      <div className="bg-white rounded-lg border border-gray-200">
        <LogTable
          logs={logs}
          loading={isLoading}
          onSelect={setSelectedLogId}
          selectedId={selectedLogId ?? undefined}
        />
      </div>
      {selectedLog && (
        <LogDetailPanel
          log={selectedLog}
          onClose={() => setSelectedLogId(null)}
        />
      )}
    </div>
  );
}
