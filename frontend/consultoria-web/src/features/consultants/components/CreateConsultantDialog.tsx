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

import { useActiveAreas } from '@/features/consultants/api/useActiveAreas';

import { useCreateConsultant } from '@/features/consultants/api/useCreateConsultant';

import {
  createConsultantSchema,
  type CreateConsultantFormValues,
} from '@/features/consultants/schemas/createConsultantSchema';

interface CreateConsultantDialogProps {
  open: boolean;
  onClose: () => void;
}

export function CreateConsultantDialog({ open, onClose }: CreateConsultantDialogProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,

    formState: { errors },
  } = useForm<CreateConsultantFormValues>({
    resolver: zodResolver(createConsultantSchema),

    defaultValues: {
      nombre: '',
      emailCorporativo: '',
      areaEspecializacionId: '',
      tarifaHora: '',
    },
  });

  const areasQuery = useActiveAreas(open);

  const handleCreated = () => {
    reset();
    onClose();
  };

  const createConsultant = useCreateConsultant({
    onCreated: handleCreated,
  });

  const handleClose = () => {
    if (createConsultant.isPending) {
      return;
    }

    createConsultant.reset();
    reset();
    onClose();
  };

  const onSubmit = (values: CreateConsultantFormValues) => {
    createConsultant.mutate({
      data: {
        nombre: values.nombre.trim(),

        emailCorporativo: values.emailCorporativo.trim(),

        areaEspecializacionId: Number(values.areaEspecializacionId),

        tarifaHora: Number(values.tarifaHora),
      },
    });
  };

  const areas = areasQuery.data ?? [];

  const hasAreas = areas.length > 0;

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Nuevo consultor</DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2.5}>
          {createConsultant.isError && (
            <Alert severity="error">{createConsultant.error.message}</Alert>
          )}

          {areasQuery.isError && (
            <Alert severity="error">No fue posible cargar las áreas de especialización.</Alert>
          )}

          {!areasQuery.isPending && !areasQuery.isError && !hasAreas && (
            <Alert severity="warning">
              No existen áreas activas. Debes activar o registrar un área antes de crear un
              consultor.
            </Alert>
          )}

          <TextField
            label="Nombre"
            autoFocus
            disabled={createConsultant.isPending}
            error={Boolean(errors.nombre)}
            helperText={errors.nombre?.message}
            {...register('nombre')}
          />

          <TextField
            label="Correo corporativo"
            type="email"
            disabled={createConsultant.isPending}
            error={Boolean(errors.emailCorporativo)}
            helperText={errors.emailCorporativo?.message}
            {...register('emailCorporativo')}
          />

          <Controller
            name="areaEspecializacionId"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                select
                label="Área de especialización"
                disabled={createConsultant.isPending || areasQuery.isPending || !hasAreas}
                error={Boolean(errors.areaEspecializacionId)}
                helperText={errors.areaEspecializacionId?.message}
              >
                {areas.map((area) => {
                  const areaId = area.areaEspecializacionId;

                  if (areaId === undefined) {
                    return null;
                  }

                  return (
                    <MenuItem key={areaId} value={String(areaId)}>
                      {area.nombre ?? `Área ${areaId}`}
                    </MenuItem>
                  );
                })}
              </TextField>
            )}
          />

          <TextField
            label="Tarifa por hora"
            type="number"
            disabled={createConsultant.isPending}
            error={Boolean(errors.tarifaHora)}
            helperText={errors.tarifaHora?.message}
            slotProps={{
              htmlInput: {
                min: 0,
                step: '0.01',
              },
            }}
            {...register('tarifaHora')}
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button type="button" onClick={handleClose} disabled={createConsultant.isPending}>
          Cancelar
        </Button>

        <Button
          type="button"
          variant="contained"
          disabled={createConsultant.isPending || areasQuery.isPending || !hasAreas}
          onClick={() => {
            void handleSubmit(onSubmit)();
          }}
        >
          {createConsultant.isPending ? 'Creando...' : 'Crear consultor'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
