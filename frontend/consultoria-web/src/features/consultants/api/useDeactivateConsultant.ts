import { useQueryClient } from '@tanstack/react-query';

import {
  getGetApiV1ConsultoresQueryKey,
  useDeleteApiV1ConsultoresId,
} from '@/shared/api/generated/endpoints/consultores/consultores';

import { useToast } from '@/shared/feedback/useToast';

interface UseDeactivateConsultantOptions {
  onSuccess?: () => void;
}

export function useDeactivateConsultant({ onSuccess }: UseDeactivateConsultantOptions = {}) {
  const queryClient = useQueryClient();

  const { showSuccess, showError } = useToast();

  return useDeleteApiV1ConsultoresId({
    mutation: {
      onSuccess: async (response) => {
        if (response.status !== 200) {
          return;
        }

        await queryClient.invalidateQueries({
          queryKey: getGetApiV1ConsultoresQueryKey(),
        });

        showSuccess('Consultor desactivado correctamente.');

        onSuccess?.();
      },

      onError: (error) => {
        showError(error.message);
      },
    },
  });
}
