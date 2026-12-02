import { useEffect, useState } from 'react';

import { Controller, useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
} from '@mui/material';

import type { PaqueteServicioDto } from '@/shared/api/generated/model';

import { useActiveConsultants } from '@/features/packages/api/useActiveConsultants';

import { useUpdatePackage } from '@/features/packages/api/usePackageMutations';

import { packageSchema, type PackageFormValues } from '@/features/packages/schemas/packageSchema';

interface EditPackageDialogProps {
  open: boolean;

  packageItem: PaqueteServicioDto | null;

  onClose: () => void;
}

export function EditPackageDialog({ open, packageItem, onClose }: EditPackageDialogProps) {
  const [localError, setLocalError] = useState<string | null>(null);

  const {
    register,
    control,
    reset,
    handleSubmit,

    formState: { errors },
  } = useForm<PackageFormValues>({
    resolver: zodResolver(packageSchema),

    defaultValues: {
      nombre: '',
      consultorId: '',
      duracionHoras: '',
      descripcion: '',
    },
  });

  const consultantsQuery = useActiveConsultants(open);

  const updatePackage = useUpdatePackage({
    onSuccess: onClose,
  });

  useEffect(() => {
    if (!open || !packageItem) {
      return;
    }

    reset({
      nombre: packageItem.nombre ?? '',

      consultorId: packageItem.consultorId !== undefined ? String(packageItem.consultorId) : '',

      duracionHoras:
        packageItem.duracionHoras !== undefined ? String(packageItem.duracionHoras) : '',

      descripcion: packageItem.descripcion ?? '',
    });
  }, [open, packageItem, reset]);

  const onSubmit = (values: PackageFormValues) => {
    if (!packageItem) {
      return;
    }

    const id = Number(packageItem.paqueteId);

    if (!Number.isInteger(id) || id <= 0) {
      setLocalError('Identificador de paquete inválido.');

      return;
    }

    if (!packageItem.rowVersion) {
      setLocalError('No se recibió la versión del registro.');

      return;
    }

    setLocalError(null);

    updatePackage.mutate(
      {
        id,

        data: {
          nombre: values.nombre.trim(),

          consultorId: Number(values.consultorId),

          duracionHoras: Number(values.duracionHoras),

          descripcion: values.descripcion.trim(),

          rowVersion: packageItem.rowVersion,
        },
      },
      {
        onError: (error) => {
          if (error.status === 409) {
            setLocalError(
              'Este paquete fue modificado por otro usuario. Actualiza la lista antes de guardar nuevamente.',
            );
          }
        },
      },
    );
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Editar paquete</DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2.5}>
          {localError && <Alert severity="warning">{localError}</Alert>}

          {updatePackage.isError && updatePackage.error.status !== 409 && (
            <Alert severity="error">{updatePackage.error.message}</Alert>
          )}

          <TextField
            label="Nombre"
            error={Boolean(errors.nombre)}
            helperText={errors.nombre?.message}
            {...register('nombre')}
          />

          <Controller
            name="consultorId"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                select
                label="Consultor"
                error={Boolean(errors.consultorId)}
                helperText={errors.consultorId?.message}
              >
                {(consultantsQuery.data ?? []).map((consultant) => (
                  <MenuItem key={consultant.consultorId} value={String(consultant.consultorId)}>
                    {consultant.nombre}
                  </MenuItem>
                ))}
              </TextField>
            )}
          />

          <TextField
            label="Duración en horas"
            type="number"
            error={Boolean(errors.duracionHoras)}
            helperText={errors.duracionHoras?.message}
            {...register('duracionHoras')}
          />

          <TextField label="Descripción" multiline rows={3} {...register('descripcion')} />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button
          onClick={() => {
            setLocalError(null);
            onClose();
          }}
          disabled={updatePackage.isPending}
        >
          Cancelar
        </Button>

        <Button
          variant="contained"
          disabled={updatePackage.isPending}
          onClick={() => {
            void handleSubmit(onSubmit)();
          }}
        >
          {updatePackage.isPending ? 'Guardando...' : 'Guardar cambios'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
