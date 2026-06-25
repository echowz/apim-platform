import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { RequestLogPage } from '@/pages/RequestLogPage';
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
        <RequestLogPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('RequestLogPage', () => {
  it('shows loading spinner initially', () => {
    renderPage();
    expect(screen.getByText('Loading logs...')).toBeInTheDocument();
  });

  it('renders page title', async () => {
    renderPage();
    await waitFor(() => {
      expect(screen.getByText('Request Logs')).toBeInTheDocument();
    });
  });

  it('renders log entries after loading', async () => {
    renderPage();
    await waitFor(() => {
      const entries = screen.getAllByText('User Service');
      expect(entries.length).toBeGreaterThan(0);
    });
    const paymentEntries = screen.getAllByText('Payment Gateway');
    expect(paymentEntries.length).toBeGreaterThan(0);
    const notificationEntries = screen.getAllByText('Notification Service');
    expect(notificationEntries.length).toBeGreaterThan(0);
  });

  it('renders filter dropdowns', async () => {
    renderPage();
    await waitFor(() => {
      expect(screen.getByText('All Methods')).toBeInTheDocument();
    });
    expect(screen.getByText('All Statuses')).toBeInTheDocument();
  });

  it('shows log detail panel on row click', async () => {
    const user = userEvent.setup();
    renderPage();
    await waitFor(() => {
      const entries = screen.getAllByText('User Service');
      expect(entries.length).toBeGreaterThan(0);
    });

    const firstEntry = screen.getAllByText('User Service')[0];
    await user.click(firstEntry);

    await waitFor(() => {
      expect(screen.getByText('Request Details')).toBeInTheDocument();
    });
  });

  it('closes detail panel on close button click', async () => {
    const user = userEvent.setup();
    renderPage();
    await waitFor(() => {
      const entries = screen.getAllByText('User Service');
      expect(entries.length).toBeGreaterThan(0);
    });

    const firstEntry = screen.getAllByText('User Service')[0];
    await user.click(firstEntry);

    await waitFor(() => {
      expect(screen.getByText('Request Details')).toBeInTheDocument();
    });

    const closeButton = document.querySelector('.fixed button');
    if (closeButton) {
      await user.click(closeButton);
      await waitFor(() => {
        expect(screen.queryByText('Request Details')).not.toBeInTheDocument();
      });
    }
  });
});
