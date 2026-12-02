import { useState } from 'react';

import AddRoundedIcon from '@mui/icons-material/AddRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';

import { Alert, Box, Button, CircularProgress, Paper, Stack, Typography } from '@mui/material';

import type { AreaEspecializacionDto } from '@/shared/api/generated/model';

import { useGetApiV1AreasEspecializacion } from '@/shared/api/generated/endpoints/especializacion-areas/especializacion-areas';

import { AreasTable } from '@/features/areas/components/AreasTable';

import { CreateAreaDialog } from '@/features/areas/components/CreateAreaDialog';

import { EditAreaDialog } from '@/features/areas/components/EditAreaDialog';

import {
  AreaStatusDialog,
  type AreaStatusAction,
} from '@/features/areas/components/AreaStatusDialog';

import { useAuthorization } from '@/shared/auth/useAuthorization';

export function AreasPage() {
  const [createOpen, setCreateOpen] = useState(false);

  const [selectedArea, setSelectedArea] = useState<AreaEspecializacionDto | null>(null);

  const [statusArea, setStatusArea] = useState<AreaEspecializacionDto | null>(null);

  const [statusAction, setStatusAction] = useState<AreaStatusAction | null>(null);

  const { canManageAreas } = useAuthorization();

  const {
    data: areas,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetApiV1AreasEspecializacion<AreaEspecializacionDto[]>({
    query: {
      select: (response) => {
        if (response.status !== 200) {
          throw new Error('No fue posible obtener las áreas.');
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
      </Stack>
    );
  }

  if (isError) {
    return <Alert severity="error">{error.message}</Alert>;
  }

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
              Áreas de especialización
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                mt: 0.5,
              }}
            >
              Administración de áreas disponibles para los consultores.
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              gap: 1,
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
              Actualizar
            </Button>

            {canManageAreas && (
              <Button
                variant="contained"
                startIcon={<AddRoundedIcon />}
                onClick={() => {
                  setCreateOpen(true);
                }}
              >
                Nueva área
              </Button>
            )}
          </Box>
        </Box>

        {areas.length === 0 ? (
          <Paper
            variant="outlined"
            sx={{
              p: 5,
              textAlign: 'center',
            }}
          >
            <Typography>No existen áreas registradas.</Typography>
          </Paper>
        ) : (
          <AreasTable
            areas={areas}
            canManage={canManageAreas}
            onEdit={(area) => {
              setSelectedArea(area);
            }}
            onDeactivate={(area) => {
              setStatusArea(area);
              setStatusAction('deactivate');
            }}
            onActivate={(area) => {
              setStatusArea(area);
              setStatusAction('activate');
            }}
          />
        )}
      </Stack>

      {canManageAreas && (
        <>
          <CreateAreaDialog
            open={createOpen}
            onClose={() => {
              setCreateOpen(false);
            }}
          />

          <EditAreaDialog
            open={selectedArea !== null}
            area={selectedArea}
            onClose={() => {
              setSelectedArea(null);
            }}
          />

          <AreaStatusDialog
            area={statusArea}
            action={statusAction}
            onClose={() => {
              setStatusArea(null);
              setStatusAction(null);
            }}
          />
        </>
      )}
    </>
  );
}
