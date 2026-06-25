import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { ApiDefinition } from '@/types/api';
import { queryKeys } from './useApis';

export function useToggleMockServer(apiId: string) {
  const queryClient = useQueryClient();

  return useMutation<{ data: ApiDefinition }, Error, { enabled: boolean }, { previous: { data: ApiDefinition } | undefined }>({
    mutationFn: ({ enabled }: { enabled: boolean }) =>
      api.patch<{ data: ApiDefinition }>(`/apis/${apiId}/mock`, { enabled }),
    onMutate: async ({ enabled }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.detail(apiId) });
      const previous = queryClient.getQueryData<{ data: ApiDefinition }>(queryKeys.detail(apiId));
      if (previous) {
        queryClient.setQueryData<{ data: ApiDefinition }>(queryKeys.detail(apiId), {
          ...previous,
          data: { ...previous.data, mockEnabled: enabled },
        });
      }
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(queryKeys.detail(apiId), context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.detail(apiId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.all });
    },
  });
}
