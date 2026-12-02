import { useQueryClient } from '@tanstack/react-query';

import {
  getGetApiV1ConsultoresQueryKey,
  usePatchApiV1ConsultoresIdActivar,
} from '@/shared/api/generated/endpoints/consultores/consultores';

import { useToast } from '@/shared/feedback/useToast';

interface UseActivateConsultantOptions {
  onSuccess?: () => void;
}

export function useActivateConsultant({ onSuccess }: UseActivateConsultantOptions = {}) {
  const queryClient = useQueryClient();

  const { showSuccess, showError } = useToast();

  return usePatchApiV1ConsultoresIdActivar({
    mutation: {
      onSuccess: async (response) => {
        if (response.status !== 200) {
          return;
        }

        await queryClient.invalidateQueries({
          queryKey: getGetApiV1ConsultoresQueryKey(),
        });

        showSuccess('Consultor reactivado correctamente.');

        onSuccess?.();
      },

      onError: (error) => {
        showError(error.message);
      },
    },
  });
}
