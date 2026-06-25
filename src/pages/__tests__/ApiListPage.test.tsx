import { render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { ApiListPage } from '@/pages/ApiListPage';
import { server } from '@/tests/server';
import { useFilterStore } from '@/stores/filterStore';

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }));
afterEach(() => {
  server.resetHandlers();
  useFilterStore.setState({
    searchQuery: '',
    statusFilter: 'all',
    sortField: 'createdAt',
    sortDirection: 'desc',
    page: 1,
    pageSize: 10,
  });
});
afterAll(() => server.close());

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={['/apis']}>
        <ApiListPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('ApiListPage', () => {
  it('shows loading spinner initially', () => {
    renderPage();
    expect(screen.getByText('Loading APIs...')).toBeInTheDocument();
  });

  it('renders API list after loading', async () => {
    renderPage();
    await waitFor(() => {
      expect(screen.getByText('User Service')).toBeInTheDocument();
    });
    expect(screen.getByText('Payment Gateway')).toBeInTheDocument();
    expect(screen.getByText('Notification Service')).toBeInTheDocument();
  });

  it('renders page title and New API button', async () => {
    renderPage();
    await waitFor(() => {
      expect(screen.getByText('APIs')).toBeInTheDocument();
    });
    expect(screen.getByText('New API')).toBeInTheDocument();
  });

  it('renders API versions', async () => {
    renderPage();
    await waitFor(() => {
      expect(screen.getByText('2.1.0')).toBeInTheDocument();
    });
    expect(screen.getByText('1.0.0')).toBeInTheDocument();
    expect(screen.getByText('0.5.0')).toBeInTheDocument();
  });

  it('renders pagination when total exceeds page size', async () => {
    useFilterStore.setState({ pageSize: 2 });
    renderPage();
    await waitFor(() => {
      const pageButtons = screen.getAllByRole('button').filter((b) => b.textContent === '2');
      expect(pageButtons.length).toBeGreaterThan(0);
    });
  });

  it('renders search filter', async () => {
    renderPage();
    await waitFor(() => {
      expect(screen.getByPlaceholderText('Search APIs...')).toBeInTheDocument();
    });
  });

  it('renders status filter', async () => {
    renderPage();
    await waitFor(() => {
      expect(screen.getByText('All Statuses')).toBeInTheDocument();
    });
  });
});
