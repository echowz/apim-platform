import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { ApiDefinition, UpdateApiPayload } from '@/types/api';
import { queryKeys } from './useApis';

export function useUpdateApi(id: string) {
  const queryClient = useQueryClient();

  return useMutation<{ data: ApiDefinition }, Error, UpdateApiPayload>({
    mutationFn: (payload: UpdateApiPayload) =>
      api.put<{ data: ApiDefinition }>(`/apis/${id}`, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.detail(id) });
    },
  });
}
