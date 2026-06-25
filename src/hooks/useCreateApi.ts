import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { ApiDefinition, CreateApiPayload } from '@/types/api';
import { queryKeys } from './useApis';

export function useCreateApi() {
  const queryClient = useQueryClient();

  return useMutation<{ data: ApiDefinition }, Error, CreateApiPayload>({
    mutationFn: (payload: CreateApiPayload) =>
      api.post<{ data: ApiDefinition }>('/apis', payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.all });
    },
  });
}
