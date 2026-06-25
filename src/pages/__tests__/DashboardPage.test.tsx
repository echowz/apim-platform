import { render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { http, HttpResponse } from 'msw';
import { DashboardPage } from '@/pages/DashboardPage';
import { server } from '@/tests/server';

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('DashboardPage', () => {
  it('shows loading spinner initially', () => {
    renderPage();
    expect(screen.getByText('Loading dashboard...')).toBeInTheDocument();
  });

  it('renders dashboard stats after loading', async () => {
    renderPage();
    await waitFor(() => {
      expect(screen.getByText('Total APIs')).toBeInTheDocument();
    });
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('Active APIs')).toBeInTheDocument();
    expect(screen.getByText('Total Endpoints')).toBeInTheDocument();
    expect(screen.getByText('Mock Enabled')).toBeInTheDocument();
  });

  it('renders api status summary', async () => {
    renderPage();
    await waitFor(() => {
      expect(screen.getByText('3 total')).toBeInTheDocument();
    });
    expect(screen.getByText('2 active')).toBeInTheDocument();
    expect(screen.getByText('1 inactive')).toBeInTheDocument();
  });

  it('renders recent requests widget after loading', async () => {
    renderPage();
    await waitFor(() => {
      expect(screen.getByText('Recent Requests')).toBeInTheDocument();
    });
    const userServiceEntries = screen.getAllByText('User Service');
    expect(userServiceEntries.length).toBeGreaterThan(0);
    expect(screen.getByText('Payment Gateway')).toBeInTheDocument();
    expect(screen.getByText('Notification Service')).toBeInTheDocument();
  });

  it('shows error state on API failure', async () => {
    server.use(
      http.get('/api/stats/dashboard', () => {
        return new HttpResponse(null, { status: 500 });
      }),
    );
    renderPage();
    await waitFor(() => {
      expect(screen.getByText('Failed to load dashboard stats.')).toBeInTheDocument();
    });
  });
});
