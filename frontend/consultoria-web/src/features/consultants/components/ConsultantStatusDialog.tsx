import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';

import type { ConsultorDto } from '@/shared/api/generated/model';

import { useActivateConsultant } from '@/features/consultants/api/useActivateConsultant';

import { useDeactivateConsultant } from '@/features/consultants/api/useDeactivateConsultant';

export type ConsultantStatusAction = 'activate' | 'deactivate';

interface ConsultantStatusDialogProps {
  consultant: ConsultorDto | null;

  action: ConsultantStatusAction | null;

  onClose: () => void;
}

export function ConsultantStatusDialog({
  consultant,
  action,
  onClose,
}: ConsultantStatusDialogProps) {
  const deactivateConsultant = useDeactivateConsultant({
    onSuccess: onClose,
  });

  const activateConsultant = useActivateConsultant({
    onSuccess: onClose,
  });

  const isPending = deactivateConsultant.isPending || activateConsultant.isPending;

  const currentError = deactivateConsultant.error ?? activateConsultant.error;

  const isOpen = consultant !== null && action !== null;

  const isDeactivate = action === 'deactivate';

  const handleClose = () => {
    if (isPending) {
      return;
    }

    deactivateConsultant.reset();
    activateConsultant.reset();

    onClose();
  };

  const handleConfirm = () => {
    if (!consultant || !action) {
      return;
    }

    const consultantId = Number(consultant.consultorId);

    if (!Number.isInteger(consultantId) || consultantId <= 0) {
      return;
    }

    if (isDeactivate) {
      deactivateConsultant.mutate({
        id: consultantId,
      });

      return;
    }

    activateConsultant.mutate({
      id: consultantId,
    });
  };

  return (
    <Dialog open={isOpen} onClose={handleClose} fullWidth maxWidth="xs">
      <DialogTitle>{isDeactivate ? 'Desactivar consultor' : 'Reactivar consultor'}</DialogTitle>

      <DialogContent>
        {currentError && (
          <Alert
            severity="error"
            sx={{
              mb: 2,
            }}
          >
            {currentError.message}
          </Alert>
        )}

        <DialogContentText>
          {isDeactivate
            ? `¿Deseas desactivar a ${consultant?.nombre ?? 'este consultor'}?`
            : `¿Deseas reactivar a ${consultant?.nombre ?? 'este consultor'}?`}
        </DialogContentText>

        <DialogContentText
          color="text.secondary"
          sx={{
            mt: 1,
          }}
        >
          {isDeactivate
            ? 'El registro permanecerá almacenado, pero quedará inactivo.'
            : 'El consultor volverá a estar disponible como registro activo.'}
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
