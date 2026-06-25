import { useParams, useNavigate } from 'react-router-dom';
import { useApiDetail } from '@/hooks/useApiDetail';
import { useDeleteApi } from '@/hooks/useDeleteApi';
import { useUiStore } from '@/stores/uiStore';
import { ApiOverview } from '@/components/api-detail/ApiOverview';
import { EndpointList } from '@/components/api-detail/EndpointList';
import { MockServerToggle } from '@/components/api-detail/MockServerToggle';
import { Button } from '@/components/common/Button';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { Card } from '@/components/common/Card';
import { apiEditPath } from '@/routes';

export function ApiDetailPage() {
  const { apiId } = useParams<{ apiId: string }>();
  const navigate = useNavigate();
  const { showConfirm, addToast } = useUiStore();
  const deleteMutation = useDeleteApi();

  const { data, isLoading, isError } = useApiDetail(apiId ?? null);

  if (isLoading) return <LoadingSpinner size="lg" label="Loading API details..." />;

  if (isError || !data?.data) {
    return (
      <EmptyState
        title="API not found"
        description="The API you're looking for doesn't exist or has been deleted."
        action={
          <Button variant="primary" onClick={() => navigate('/apis')}>
            Back to APIs
          </Button>
        }
      />
    );
  }

  const api = data.data;

  const handleDelete = () => {
    showConfirm(
      'Delete API',
      `Are you sure you want to delete "${api.name}"? This action cannot be undone.`,
      () => {
        deleteMutation.mutate(api.id, {
          onSuccess: () => {
            addToast({ type: 'success', message: `"${api.name}" deleted successfully` });
            navigate('/apis');
          },
          onError: () => {
            addToast({ type: 'error', message: `Failed to delete "${api.name}"` });
          },
        });
      }
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">{api.name}</h1>
        <div className="flex items-center gap-3">
          <MockServerToggle apiId={api.id} enabled={api.mockEnabled} />
          <Button variant="secondary" onClick={() => navigate(apiEditPath(api.id))}>
            Edit
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </div>

      <Card>
        <ApiOverview api={api} />
      </Card>

      <Card title="Endpoints">
        <EndpointList endpoints={api.endpoints} />
      </Card>
    </div>
  );
}
