import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LogTable } from '@/components/request-log/LogTable';
import type { RequestLog } from '@/types/log';

const mockLogs: RequestLog[] = [
  {
    id: 'log-001',
    apiId: 'api-001',
    apiName: 'User Service',
    endpoint: '/users',
    method: 'GET',
    statusCode: 200,
    status: 'success',
    durationMs: 45,
    timestamp: '2026-06-25T10:30:00Z',
  },
  {
    id: 'log-002',
    apiId: 'api-002',
    apiName: 'Payment Gateway',
    endpoint: '/charges',
    method: 'POST',
    statusCode: 402,
    status: 'error',
    durationMs: 120,
    timestamp: '2026-06-25T10:28:00Z',
  },
];

describe('LogTable', () => {
  it('shows loading spinner while loading', () => {
    render(<LogTable logs={[]} loading={true} onSelect={() => {}} />);
    expect(screen.getByText('Loading logs...')).toBeInTheDocument();
  });

  it('shows empty state when no logs', () => {
    render(<LogTable logs={[]} loading={false} onSelect={() => {}} />);
    expect(screen.getByText('No request logs')).toBeInTheDocument();
  });

  it('renders log rows', () => {
    render(<LogTable logs={mockLogs} loading={false} onSelect={() => {}} />);
    expect(screen.getByText('User Service')).toBeInTheDocument();
    expect(screen.getByText('Payment Gateway')).toBeInTheDocument();
  });

  it('renders method badges for each log', () => {
    render(<LogTable logs={mockLogs} loading={false} onSelect={() => {}} />);
    const badges = screen.getAllByText(/GET|POST/);
    expect(badges.length).toBeGreaterThanOrEqual(2);
  });

  it('calls onSelect when a row is clicked', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<LogTable logs={mockLogs} loading={false} onSelect={onSelect} />);
    await user.click(screen.getByText('User Service'));
    expect(onSelect).toHaveBeenCalledWith('log-001');
  });

  it('highlights selected row', () => {
    render(<LogTable logs={mockLogs} loading={false} onSelect={() => {}} selectedId="log-001" />);
    const rows = screen.getAllByRole('row');
    const selectedRow = rows[1];
    expect(selectedRow.className).toContain('bg-brand-50');
  });

  it('renders table headers', () => {
    render(<LogTable logs={mockLogs} loading={false} onSelect={() => {}} />);
    expect(screen.getByText('Method')).toBeInTheDocument();
    expect(screen.getByText('API')).toBeInTheDocument();
    expect(screen.getByText('Endpoint')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
    expect(screen.getByText('Duration')).toBeInTheDocument();
    expect(screen.getByText('Time')).toBeInTheDocument();
  });
});
