import { Toggle } from '@/components/common/Toggle';
import { useToggleMockServer } from '@/hooks/useToggleMockServer';
import { useUiStore } from '@/stores/uiStore';

interface MockServerToggleProps {
  apiId: string;
  enabled: boolean;
}

export function MockServerToggle({ apiId, enabled }: MockServerToggleProps) {
  const { addToast } = useUiStore();
  const mutation = useToggleMockServer(apiId);

  const handleChange = (newEnabled: boolean) => {
    mutation.mutate(
      { enabled: newEnabled },
      {
        onSuccess: () => {
          addToast({
            type: 'success',
            message: `Mock server ${newEnabled ? 'enabled' : 'disabled'} successfully`,
          });
        },
        onError: () => {
          addToast({
            type: 'error',
            message: `Failed to ${newEnabled ? 'enable' : 'disable'} mock server`,
          });
        },
      }
    );
  };

  return (
    <Toggle
      enabled={enabled}
      onChange={handleChange}
      disabled={mutation.isPending}
      label="Mock Server"
    />
  );
}
