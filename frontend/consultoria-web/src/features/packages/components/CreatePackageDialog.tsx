import { Controller, useForm, useWatch } from 'react-hook-form';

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
  Typography,
} from '@mui/material';

import { useActiveConsultants } from '@/features/packages/api/useActiveConsultants';

import { useCreatePackage } from '@/features/packages/api/usePackageMutations';

import { packageSchema, type PackageFormValues } from '@/features/packages/schemas/packageSchema';

interface CreatePackageDialogProps {
  open: boolean;
  onClose: () => void;
}

export function CreatePackageDialog({ open, onClose }: CreatePackageDialogProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,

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

  const createPackage = useCreatePackage({
    onSuccess: () => {
      reset();
      onClose();
    },
  });

  const consultantId = useWatch({
    control,
    name: 'consultorId',
  });

  const durationValue = useWatch({
    control,
    name: 'duracionHoras',
  });

  const duration = Number(durationValue);

  const selectedConsultant = (consultantsQuery.data ?? []).find(
    (consultant) => String(consultant.consultorId) === consultantId,
  );

  const hourlyRate = Number(selectedConsultant?.tarifaHora ?? 0);

  const estimatedCost =
    Number.isFinite(duration) && duration > 0 && Number.isFinite(hourlyRate)
      ? duration * hourlyRate
      : 0;

  const onSubmit = (values: PackageFormValues) => {
    createPackage.mutate({
      data: {
        nombre: values.nombre.trim(),

        consultorId: Number(values.consultorId),

        duracionHoras: Number(values.duracionHoras),

        descripcion: values.descripcion.trim(),
      },
    });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Nuevo paquete</DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2.5}>
          {createPackage.isError && <Alert severity="error">{createPackage.error.message}</Alert>}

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

          <TextField
            label="Descripción"
            multiline
            rows={3}
            error={Boolean(errors.descripcion)}
            helperText={errors.descripcion?.message}
            {...register('descripcion')}
          />

          {selectedConsultant && (
            <Alert severity="info">
              <Typography variant="body2">Tarifa actual: ${hourlyRate.toFixed(2)}</Typography>

              <Typography variant="body2">Costo estimado: ${estimatedCost.toFixed(2)}</Typography>

              <Typography variant="caption" color="text.secondary">
                El costo definitivo será calculado por el backend.
              </Typography>
            </Alert>
          )}
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button
          onClick={() => {
            reset();
            onClose();
          }}
          disabled={createPackage.isPending}
        >
          Cancelar
        </Button>

        <Button
          variant="contained"
          disabled={createPackage.isPending}
          onClick={() => {
            void handleSubmit(onSubmit)();
          }}
        >
          {createPackage.isPending ? 'Creando...' : 'Crear paquete'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
