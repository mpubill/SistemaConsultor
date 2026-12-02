import { useState } from 'react';

import AddRoundedIcon from '@mui/icons-material/AddRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';

import { Alert, Box, Button, CircularProgress, Paper, Stack, Typography } from '@mui/material';

import type { ConsultorDto } from '@/shared/api/generated/model';

import { useGetApiV1Consultores } from '@/shared/api/generated/endpoints/consultores/consultores';

import { ConsultantsTable } from '@/features/consultants/components/ConsultantsTable';

import { CreateConsultantDialog } from '@/features/consultants/components/CreateConsultantDialog';

import { EditConsultantDialog } from '@/features/consultants/components/EditConsultantDialog';

import {
  ConsultantStatusDialog,
  type ConsultantStatusAction,
} from '@/features/consultants/components/ConsultantStatusDialog';

import { useAuthorization } from '@/shared/auth/useAuthorization';

export function ConsultantsPage() {
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  const [selectedConsultant, setSelectedConsultant] = useState<ConsultorDto | null>(null);

  const [statusConsultant, setStatusConsultant] = useState<ConsultorDto | null>(null);

  const [statusAction, setStatusAction] = useState<ConsultantStatusAction | null>(null);

  const { canManageConsultants } = useAuthorization();

  const {
    data: consultants,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetApiV1Consultores({
    query: {
      select: (response) => {
        if (response.status !== 200) {
          throw new Error('No fue posible obtener los consultores.');
        }

        return response.data.data ?? [];
      },
    },
  });

  if (isPending) {
    return (
      <Stack
        sx={{
          minHeight: 300,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <CircularProgress />

        <Typography
          color="text.secondary"
          sx={{
            mt: 2,
          }}
        >
          Cargando consultores...
        </Typography>
      </Stack>
    );
  }

  if (isError) {
    return (
      <Stack spacing={2}>
        <Alert severity="error">{error.message}</Alert>

        <Box>
          <Button
            variant="outlined"
            startIcon={<RefreshRoundedIcon />}
            onClick={() => {
              void refetch();
            }}
          >
            Reintentar
          </Button>
        </Box>
      </Stack>
    );
  }

  const hasConsultants = consultants.length > 0;

  return (
    <>
      <Stack spacing={3}>
        <Box
          sx={{
            display: 'flex',

            flexDirection: {
              xs: 'column',
              sm: 'row',
            },

            alignItems: {
              xs: 'stretch',
              sm: 'center',
            },

            justifyContent: 'space-between',

            gap: 2,
          }}
        >
          <Box>
            <Typography
              component="h2"
              variant="h4"
              sx={{
                fontWeight: 700,
              }}
            >
              Consultores
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                mt: 0.5,
              }}
            >
              Administración de consultores registrados.
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              gap: 1,
              flexWrap: 'wrap',
            }}
          >
            <Button
              variant="outlined"
              startIcon={<RefreshRoundedIcon />}
              disabled={isFetching}
              onClick={() => {
                void refetch();
              }}
            >
              {isFetching ? 'Actualizando...' : 'Actualizar'}
            </Button>

            {canManageConsultants && (
              <Button
                variant="contained"
                startIcon={<AddRoundedIcon />}
                onClick={() => {
                  setCreateDialogOpen(true);
                }}
              >
                Nuevo consultor
              </Button>
            )}
          </Box>
        </Box>

        {!hasConsultants ? (
          <Paper
            variant="outlined"
            sx={{
              p: 5,
              textAlign: 'center',
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
              }}
            >
              No hay consultores
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                mt: 1,
              }}
            >
              Actualmente no existen consultores registrados.
            </Typography>
          </Paper>
        ) : (
          <ConsultantsTable
            consultants={consultants}
            canManage={canManageConsultants}
            onEdit={(consultant) => {
              setSelectedConsultant(consultant);
            }}
            onDeactivate={(consultant) => {
              setStatusConsultant(consultant);

              setStatusAction('deactivate');
            }}
            onActivate={(consultant) => {
              setStatusConsultant(consultant);

              setStatusAction('activate');
            }}
          />
        )}
      </Stack>

      {canManageConsultants && (
        <>
          <CreateConsultantDialog
            open={createDialogOpen}
            onClose={() => {
              setCreateDialogOpen(false);
            }}
          />

          <EditConsultantDialog
            open={selectedConsultant !== null}
            consultant={selectedConsultant}
            onClose={() => {
              setSelectedConsultant(null);
            }}
          />

          <ConsultantStatusDialog
            consultant={statusConsultant}
            action={statusAction}
            onClose={() => {
              setStatusConsultant(null);

              setStatusAction(null);
            }}
          />
        </>
      )}
    </>
  );
}
