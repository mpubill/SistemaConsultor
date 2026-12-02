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

import { useCreateArea } from '@/features/areas/api/useAreaMutations';

import { areaSchema, type AreaFormValues } from '@/features/areas/schemas/areaSchema';

interface CreateAreaDialogProps {
  open: boolean;
  onClose: () => void;
}

export function CreateAreaDialog({ open, onClose }: CreateAreaDialogProps) {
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

  const createArea = useCreateArea({
    onSuccess: () => {
      reset();
      onClose();
    },
  });

  const handleClose = () => {
    if (createArea.isPending) {
      return;
    }

    createArea.reset();
    reset();
    onClose();
  };

  const onSubmit = (values: AreaFormValues) => {
    createArea.mutate({
      data: {
        nombre: values.nombre.trim(),
      },
    });
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Nueva área de especialización</DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2}>
          {createArea.isError && <Alert severity="error">{createArea.error.message}</Alert>}

          <TextField
            label="Nombre"
            autoFocus
            disabled={createArea.isPending}
            error={Boolean(errors.nombre)}
            helperText={errors.nombre?.message}
            {...register('nombre')}
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose} disabled={createArea.isPending}>
          Cancelar
        </Button>

        <Button
          variant="contained"
          disabled={createArea.isPending}
          onClick={() => {
            void handleSubmit(onSubmit)();
          }}
        >
          {createArea.isPending ? 'Creando...' : 'Crear área'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
