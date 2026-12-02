import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';

import type { PaqueteServicioDto } from '@/shared/api/generated/model';

import {
  useActivatePackage,
  useDeactivatePackage,
} from '@/features/packages/api/usePackageMutations';

export type PackageStatusAction = 'activate' | 'deactivate';

interface PackageStatusDialogProps {
  packageItem: PaqueteServicioDto | null;

  action: PackageStatusAction | null;

  onClose: () => void;
}

export function PackageStatusDialog({ packageItem, action, onClose }: PackageStatusDialogProps) {
  const deactivate = useDeactivatePackage({
    onSuccess: onClose,
  });

  const activate = useActivatePackage({
    onSuccess: onClose,
  });

  const isPending = deactivate.isPending || activate.isPending;

  const error = deactivate.error ?? activate.error;

  const isDeactivate = action === 'deactivate';

  const handleConfirm = () => {
    if (!packageItem || !action) {
      return;
    }

    const id = Number(packageItem.paqueteId);

    if (!Number.isInteger(id) || id <= 0) {
      return;
    }

    if (isDeactivate) {
      deactivate.mutate({
        id,
      });

      return;
    }

    activate.mutate({
      id,
    });
  };

  return (
    <Dialog
      open={packageItem !== null && action !== null}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
    >
      <DialogTitle>{isDeactivate ? 'Desactivar paquete' : 'Reactivar paquete'}</DialogTitle>

      <DialogContent>
        {error && (
          <Alert
            severity="error"
            sx={{
              mb: 2,
            }}
          >
            {error.message}
          </Alert>
        )}

        <DialogContentText>
          {isDeactivate
            ? `¿Deseas desactivar "${packageItem?.nombre ?? ''}"?`
            : `¿Deseas reactivar "${packageItem?.nombre ?? ''}"?`}
        </DialogContentText>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} disabled={isPending}>
          Cancelar
        </Button>

        <Button
          variant="contained"
          color={isDeactivate ? 'error' : 'success'}
          disabled={isPending}
          onClick={handleConfirm}
        >
          {isPending ? 'Procesando...' : isDeactivate ? 'Desactivar' : 'Reactivar'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
