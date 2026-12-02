import { useQueryClient } from '@tanstack/react-query';

import {
  getGetApiV1AreasEspecializacionQueryKey,
  useDeleteApiV1AreasEspecializacionId,
  usePatchApiV1AreasEspecializacionIdActivar,
  usePostApiV1AreasEspecializacion,
  usePutApiV1AreasEspecializacionId,
} from '@/shared/api/generated/endpoints/especializacion-areas/especializacion-areas';

import { useToast } from '@/shared/feedback/useToast';

interface MutationCallbacks {
  onSuccess?: () => void;
}

export function useCreateArea({ onSuccess }: MutationCallbacks = {}) {
  const queryClient = useQueryClient();

  const { showSuccess, showError } = useToast();

  return usePostApiV1AreasEspecializacion({
    mutation: {
      onSuccess: async (response) => {
        if (response.status !== 201) {
          return;
        }

        await queryClient.invalidateQueries({
          queryKey: getGetApiV1AreasEspecializacionQueryKey(),
        });

        showSuccess('Área creada correctamente.');

        onSuccess?.();
      },

      onError: (error) => {
        showError(error.message);
      },
    },
  });
}

export function useUpdateArea({ onSuccess }: MutationCallbacks = {}) {
  const queryClient = useQueryClient();

  const { showSuccess, showError } = useToast();

  return usePutApiV1AreasEspecializacionId({
    mutation: {
      onSuccess: async (response) => {
        if (response.status !== 200) {
          return;
        }

        await queryClient.invalidateQueries({
          queryKey: getGetApiV1AreasEspecializacionQueryKey(),
        });

        showSuccess('Área actualizada correctamente.');

        onSuccess?.();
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

export function useDeactivateArea({ onSuccess }: MutationCallbacks = {}) {
  const queryClient = useQueryClient();

  const { showSuccess, showError } = useToast();

  return useDeleteApiV1AreasEspecializacionId({
    mutation: {
      onSuccess: async (response) => {
        if (response.status !== 200) {
          return;
        }

        await queryClient.invalidateQueries({
          queryKey: getGetApiV1AreasEspecializacionQueryKey(),
        });

        showSuccess('Área desactivada correctamente.');

        onSuccess?.();
      },

      onError: (error) => {
        showError(error.message);
      },
    },
  });
}

export function useActivateArea({ onSuccess }: MutationCallbacks = {}) {
  const queryClient = useQueryClient();

  const { showSuccess, showError } = useToast();

  return usePatchApiV1AreasEspecializacionIdActivar({
    mutation: {
      onSuccess: async (response) => {
        if (response.status !== 200) {
          return;
        }

        await queryClient.invalidateQueries({
          queryKey: getGetApiV1AreasEspecializacionQueryKey(),
        });

        showSuccess('Área reactivada correctamente.');

        onSuccess?.();
      },

      onError: (error) => {
        showError(error.message);
      },
    },
  });
}
