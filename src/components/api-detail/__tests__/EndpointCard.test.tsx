import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EndpointCard } from '@/components/api-detail/EndpointCard';
import type { Endpoint } from '@/types/api';

const mockEndpoint: Endpoint = {
  id: 'ep-001',
  path: '/users',
  method: 'GET',
  summary: 'List all users',
  description: 'Retrieves a paginated list of users.',
  parameters: [
    { id: 'param-001', name: 'page', location: 'query', type: 'integer', required: false, description: 'Page number' },
    { id: 'param-002', name: 'limit', location: 'query', type: 'integer', required: false, description: 'Items per page' },
  ],
  responses: [
    { statusCode: 200, contentType: 'application/json', body: { users: [] }, description: 'Successful response' },
    { statusCode: 400, contentType: 'application/json', body: { error: '' }, description: 'Bad request' },
  ],
};

describe('EndpointCard', () => {
  it('renders method badge', () => {
    render(<EndpointCard endpoint={mockEndpoint} />);
    expect(screen.getByText('GET')).toBeInTheDocument();
  });

  it('renders endpoint path', () => {
    render(<EndpointCard endpoint={mockEndpoint} />);
    expect(screen.getByText('/users')).toBeInTheDocument();
  });

  it('renders summary', () => {
    render(<EndpointCard endpoint={mockEndpoint} />);
    expect(screen.getByText('List all users')).toBeInTheDocument();
  });

  it('collapses by default', () => {
    render(<EndpointCard endpoint={mockEndpoint} />);
    expect(screen.queryByText('Retrieves a paginated list of users.')).not.toBeInTheDocument();
  });

  it('expands when clicked', async () => {
    const user = userEvent.setup();
    render(<EndpointCard endpoint={mockEndpoint} />);
    await user.click(screen.getByText('/users'));
    expect(screen.getByText('Retrieves a paginated list of users.')).toBeInTheDocument();
  });

  it('shows parameters and responses sections when expanded', async () => {
    const user = userEvent.setup();
    render(<EndpointCard endpoint={mockEndpoint} />);
    await user.click(screen.getByText('/users'));

    expect(screen.getByText('Parameters')).toBeInTheDocument();
    expect(screen.getByText('Responses')).toBeInTheDocument();
    expect(screen.getByText('Page number')).toBeInTheDocument();
    expect(screen.getByText('Successful response')).toBeInTheDocument();
  });

  it('starts expanded when defaultExpanded is true', () => {
    render(<EndpointCard endpoint={mockEndpoint} defaultExpanded={true} />);
    expect(screen.getByText('Retrieves a paginated list of users.')).toBeInTheDocument();
  });

  it('shows request body when present', async () => {
    const user = userEvent.setup();
    const epWithBody: Endpoint = {
      ...mockEndpoint,
      requestBody: { name: 'string', email: 'string' },
    };
    render(<EndpointCard endpoint={epWithBody} />);
    await user.click(screen.getByText('/users'));
    expect(screen.getByText('Request Body')).toBeInTheDocument();
  });
});
