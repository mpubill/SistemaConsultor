import { useQueryClient } from '@tanstack/react-query';

import {
  getGetApiV1ConsultoresQueryKey,
  usePutApiV1ConsultoresId,
} from '@/shared/api/generated/endpoints/consultores/consultores';

import { useToast } from '@/shared/feedback/useToast';

interface UseUpdateConsultantOptions {
  onUpdated?: () => void;
}

export function useUpdateConsultant({ onUpdated }: UseUpdateConsultantOptions = {}) {
  const queryClient = useQueryClient();

  const { showSuccess, showError } = useToast();

  return usePutApiV1ConsultoresId({
    mutation: {
      onSuccess: async (response) => {
        if (response.status !== 200) {
          return;
        }

        await queryClient.invalidateQueries({
          queryKey: getGetApiV1ConsultoresQueryKey(),
        });

        showSuccess('Consultor actualizado correctamente.');

        onUpdated?.();
      },

      onError: (error) => {
        if (error.status === 409) {
          return;
        }

        showError(error.message);
      },
    },
  });
}
