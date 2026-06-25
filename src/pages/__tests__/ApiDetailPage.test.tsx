import { render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { http, HttpResponse } from 'msw';
import { ApiDetailPage } from '@/pages/ApiDetailPage';
import { server } from '@/tests/server';

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

function renderPage(apiId = 'api-001') {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[`/apis/${apiId}`]}>
        <Routes>
          <Route path="/apis/:apiId" element={<ApiDetailPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('ApiDetailPage', () => {
  it('shows loading spinner initially', () => {
    renderPage();
    expect(screen.getByText('Loading API details...')).toBeInTheDocument();
  });

  it('renders API name in page title', async () => {
    renderPage();
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: 'User Service' })).toBeInTheDocument();
    });
  });

  it('renders API overview section', async () => {
    renderPage();
    await waitFor(() => {
      expect(screen.getByText('https://api.example.com/v2/users')).toBeInTheDocument();
    });
  });

  it('renders endpoints section', async () => {
    renderPage();
    await waitFor(() => {
      expect(screen.getByText('Endpoints')).toBeInTheDocument();
    });
    const paths = screen.getAllByText('/users');
    expect(paths.length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('/users/:id')).toBeInTheDocument();
    expect(screen.getByText('List all users')).toBeInTheDocument();
    expect(screen.getByText('Get user by ID')).toBeInTheDocument();
    expect(screen.getByText('Create user')).toBeInTheDocument();
  });

  it('renders edit and delete buttons', async () => {
    renderPage();
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument();
    });
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument();
  });

  it('renders mock server toggle', async () => {
    renderPage();
    await waitFor(() => {
      expect(screen.getByRole('switch')).toBeInTheDocument();
    });
    const labels = screen.getAllByText('Mock Server');
    expect(labels.length).toBeGreaterThan(0);
  });

  it('shows not found state for missing API', async () => {
    server.use(
      http.get('/api/apis/:id', () => {
        return new HttpResponse(null, { status: 404 });
      }),
    );
    renderPage('nonexistent');
    await waitFor(() => {
      expect(screen.getByText('API not found')).toBeInTheDocument();
    });
  });

  it('renders different API detail', async () => {
    renderPage('api-002');
    await waitFor(() => {
      const headings = screen.getAllByRole('heading', { level: 1 });
      expect(headings[0]).toHaveTextContent('Payment Gateway');
    });
    expect(screen.getByText('/charges')).toBeInTheDocument();
  });
});
