import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';

import type { AreaEspecializacionDto } from '@/shared/api/generated/model';

import { useActivateArea, useDeactivateArea } from '@/features/areas/api/useAreaMutations';

export type AreaStatusAction = 'activate' | 'deactivate';

interface AreaStatusDialogProps {
  area: AreaEspecializacionDto | null;

  action: AreaStatusAction | null;

  onClose: () => void;
}

export function AreaStatusDialog({ area, action, onClose }: AreaStatusDialogProps) {
  const deactivate = useDeactivateArea({
    onSuccess: onClose,
  });

  const activate = useActivateArea({
    onSuccess: onClose,
  });

  const isPending = deactivate.isPending || activate.isPending;

  const error = deactivate.error ?? activate.error;

  const isDeactivate = action === 'deactivate';

  const handleConfirm = () => {
    if (!area || !action) {
      return;
    }

    const id = Number(area.areaEspecializacionId);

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

  const handleClose = () => {
    if (isPending) {
      return;
    }

    deactivate.reset();
    activate.reset();
    onClose();
  };

  return (
    <Dialog open={area !== null && action !== null} onClose={handleClose} fullWidth maxWidth="xs">
      <DialogTitle>{isDeactivate ? 'Desactivar área' : 'Reactivar área'}</DialogTitle>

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
            ? `¿Deseas desactivar el área "${area?.nombre ?? ''}"?`
            : `¿Deseas reactivar el área "${area?.nombre ?? ''}"?`}
        </DialogContentText>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose} disabled={isPending}>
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
