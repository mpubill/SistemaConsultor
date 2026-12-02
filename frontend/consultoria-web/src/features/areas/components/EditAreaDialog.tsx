import { useEffect, useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';

import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from '@mui/material';

import { useForm } from 'react-hook-form';

import type { AreaEspecializacionDto } from '@/shared/api/generated/model';

import { useUpdateArea } from '@/features/areas/api/useAreaMutations';

import { areaSchema, type AreaFormValues } from '@/features/areas/schemas/areaSchema';

interface EditAreaDialogProps {
  open: boolean;

  area: AreaEspecializacionDto | null;

  onClose: () => void;
}

export function EditAreaDialog({ open, area, onClose }: EditAreaDialogProps) {
  const [localError, setLocalError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,

    formState: { errors },
  } = useForm<AreaFormValues>({
    resolver: zodResolver(areaSchema),

    defaultValues: {
      nombre: '',
    },
  });

  const updateArea = useUpdateArea({
    onSuccess: onClose,
  });

  useEffect(() => {
    if (!open || !area) {
      return;
    }

    reset({
      nombre: area.nombre ?? '',
    });
  }, [open, area, reset]);

  const handleClose = () => {
    if (updateArea.isPending) {
      return;
    }

    setLocalError(null);
    updateArea.reset();
    onClose();
  };

  const onSubmit = (values: AreaFormValues) => {
    if (!area) {
      return;
    }

    const id = Number(area.areaEspecializacionId);

    if (!Number.isInteger(id) || id <= 0) {
      setLocalError('El identificador del área no es válido.');

      return;
    }

    if (!area.rowVersion) {
      setLocalError('No se recibió la versión del registro. Actualiza la lista.');

      return;
    }

    setLocalError(null);

    updateArea.mutate(
      {
        id,

        data: {
          nombre: values.nombre.trim(),

          rowVersion: area.rowVersion,
        },
      },
      {
        onError: (error) => {
          if (error.status === 409) {
            setLocalError(
              'Esta área fue modificada por otro usuario. Actualiza la lista antes de guardar nuevamente.',
            );
          }
        },
      },
    );
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Editar área</DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2}>
          {localError && <Alert severity="warning">{localError}</Alert>}

          {updateArea.isError && updateArea.error.status !== 409 && (
            <Alert severity="error">{updateArea.error.message}</Alert>
          )}

          <TextField
            label="Nombre"
            disabled={updateArea.isPending}
            error={Boolean(errors.nombre)}
            helperText={errors.nombre?.message}
            {...register('nombre')}
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose} disabled={updateArea.isPending}>
          Cancelar
        </Button>

        <Button
          variant="contained"
          disabled={updateArea.isPending}
          onClick={() => {
            void handleSubmit(onSubmit)();
          }}
        >
          {updateArea.isPending ? 'Guardando...' : 'Guardar cambios'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
