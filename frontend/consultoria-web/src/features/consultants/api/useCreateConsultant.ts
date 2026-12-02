import { useQueryClient } from '@tanstack/react-query';

import {
  getGetApiV1ConsultoresQueryKey,
  usePostApiV1Consultores,
} from '@/shared/api/generated/endpoints/consultores/consultores';

import { useToast } from '@/shared/feedback/useToast';

interface UseCreateConsultantOptions {
  onCreated?: () => void;
}

export function useCreateConsultant({ onCreated }: UseCreateConsultantOptions = {}) {
  const queryClient = useQueryClient();

  const { showSuccess, showError } = useToast();

  return usePostApiV1Consultores({
    mutation: {
      onSuccess: async (response) => {
        if (response.status !== 201) {
          return;
        }

        await queryClient.invalidateQueries({
          queryKey: getGetApiV1ConsultoresQueryKey(),
        });

        showSuccess('Consultor creado correctamente.');

        onCreated?.();
      },

      onError: (error) => {
        showError(error.message);
      },
    },
  });
}
