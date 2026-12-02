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

import type { ConsultorDto } from '@/shared/api/generated/model';

import { useActiveAreas } from '@/features/consultants/api/useActiveAreas';

import { useUpdateConsultant } from '@/features/consultants/api/useUpdateConsultant';

import {
  updateConsultantSchema,
  type UpdateConsultantFormValues,
} from '@/features/consultants/schemas/updateConsultantSchema';

interface EditConsultantDialogProps {
  open: boolean;
  consultant: ConsultorDto | null;
  onClose: () => void;
}

export function EditConsultantDialog({ open, consultant, onClose }: EditConsultantDialogProps) {
  const [conflictMessage, setConflictMessage] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,

    formState: { errors },
  } = useForm<UpdateConsultantFormValues>({
    resolver: zodResolver(updateConsultantSchema),

    defaultValues: {
      nombre: '',
      emailCorporativo: '',
      areaEspecializacionId: '',
      tarifaHora: '',
    },
  });

  const areasQuery = useActiveAreas(open);

  const handleUpdated = () => {
    setConflictMessage(null);
    onClose();
  };

  const updateConsultant = useUpdateConsultant({
    onUpdated: handleUpdated,
  });

  useEffect(() => {
    if (!open || !consultant) {
      return;
    }

    reset({
      nombre: consultant.nombre ?? '',

      emailCorporativo: consultant.emailCorporativo ?? '',

      areaEspecializacionId:
        consultant.areaEspecializacionId !== undefined
          ? String(consultant.areaEspecializacionId)
          : '',

      tarifaHora: consultant.tarifaHora !== undefined ? String(consultant.tarifaHora) : '',
    });
  }, [open, consultant, reset]);

  const handleClose = () => {
    if (updateConsultant.isPending) {
      return;
    }

    setConflictMessage(null);
    updateConsultant.reset();
    onClose();
  };

  const onSubmit = (values: UpdateConsultantFormValues) => {
    if (!consultant) {
      return;
    }

    const consultantId = Number(consultant.consultorId);

    if (!Number.isInteger(consultantId) || consultantId <= 0) {
      setConflictMessage('El identificador del consultor no es válido.');

      return;
    }

    if (!consultant.rowVersion) {
      setConflictMessage(
        'No se recibió la versión del registro. Actualiza la lista e inténtalo nuevamente.',
      );

      return;
    }

    setConflictMessage(null);

    updateConsultant.mutate(
      {
        id: consultantId,

        data: {
          nombre: values.nombre.trim(),

          emailCorporativo: values.emailCorporativo.trim(),

          areaEspecializacionId: Number(values.areaEspecializacionId),

          tarifaHora: Number(values.tarifaHora),

          rowVersion: consultant.rowVersion,
        },
      },

      {
        onError: (error) => {
          if (error.status === 409) {
            setConflictMessage(
              'Este consultor fue modificado por otro usuario. Actualiza la información antes de volver a guardar.',
            );
          }
        },
      },
    );
  };

  const areas = areasQuery.data ?? [];

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Editar consultor</DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2.5}>
          {conflictMessage && <Alert severity="warning">{conflictMessage}</Alert>}

          {updateConsultant.isError && updateConsultant.error.status !== 409 && (
            <Alert severity="error">{updateConsultant.error.message}</Alert>
          )}

          {areasQuery.isError && (
            <Alert severity="error">No fue posible cargar las áreas de especialización.</Alert>
          )}

          <TextField
            label="Nombre"
            disabled={updateConsultant.isPending}
            error={Boolean(errors.nombre)}
            helperText={errors.nombre?.message}
            {...register('nombre')}
          />

          <TextField
            label="Correo corporativo"
            type="email"
            disabled={updateConsultant.isPending}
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
                disabled={updateConsultant.isPending || areasQuery.isPending}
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
            disabled={updateConsultant.isPending}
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
        <Button type="button" onClick={handleClose} disabled={updateConsultant.isPending}>
          Cancelar
        </Button>

        <Button
          type="button"
          variant="contained"
          disabled={updateConsultant.isPending || areasQuery.isPending}
          onClick={() => {
            void handleSubmit(onSubmit)();
          }}
        >
          {updateConsultant.isPending ? 'Guardando...' : 'Guardar cambios'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
