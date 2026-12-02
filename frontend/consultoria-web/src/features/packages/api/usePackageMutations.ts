import { useQueryClient } from '@tanstack/react-query';

import {
  getGetApiV1PaquetesQueryKey,
  useDeleteApiV1PaquetesId,
  usePatchApiV1PaquetesIdActivar,
  usePostApiV1Paquetes,
  usePutApiV1PaquetesId,
} from '@/shared/api/generated/endpoints/paquetes/paquetes';

import { useToast } from '@/shared/feedback/useToast';

interface MutationCallbacks {
  onSuccess?: () => void;
}

export function useCreatePackage({ onSuccess }: MutationCallbacks = {}) {
  const queryClient = useQueryClient();

  const { showSuccess, showError } = useToast();

  return usePostApiV1Paquetes({
    mutation: {
      onSuccess: async (response) => {
        if (response.status !== 201) {
          return;
        }

        await queryClient.invalidateQueries({
          queryKey: getGetApiV1PaquetesQueryKey(),
        });

        showSuccess('Paquete creado correctamente.');

        onSuccess?.();
      },

      onError: (error) => {
        showError(error.message);
      },
    },
  });
}

export function useUpdatePackage({ onSuccess }: MutationCallbacks = {}) {
  const queryClient = useQueryClient();

  const { showSuccess, showError } = useToast();

  return usePutApiV1PaquetesId({
    mutation: {
      onSuccess: async (response) => {
        if (response.status !== 200) {
          return;
        }

        await queryClient.invalidateQueries({
          queryKey: getGetApiV1PaquetesQueryKey(),
        });

        showSuccess('Paquete actualizado correctamente.');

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

export function useDeactivatePackage({ onSuccess }: MutationCallbacks = {}) {
  const queryClient = useQueryClient();

  const { showSuccess, showError } = useToast();

  return useDeleteApiV1PaquetesId({
    mutation: {
      onSuccess: async (response) => {
        if (response.status !== 200) {
          return;
        }

        await queryClient.invalidateQueries({
          queryKey: getGetApiV1PaquetesQueryKey(),
        });

        showSuccess('Paquete desactivado correctamente.');

        onSuccess?.();
      },

      onError: (error) => {
        showError(error.message);
      },
    },
  });
}

export function useActivatePackage({ onSuccess }: MutationCallbacks = {}) {
  const queryClient = useQueryClient();

  const { showSuccess, showError } = useToast();

  return usePatchApiV1PaquetesIdActivar({
    mutation: {
      onSuccess: async (response) => {
        if (response.status !== 200) {
          return;
        }

        await queryClient.invalidateQueries({
          queryKey: getGetApiV1PaquetesQueryKey(),
        });

        showSuccess('Paquete reactivado correctamente.');

        onSuccess?.();
      },

      onError: (error) => {
        showError(error.message);
      },
    },
  });
}
