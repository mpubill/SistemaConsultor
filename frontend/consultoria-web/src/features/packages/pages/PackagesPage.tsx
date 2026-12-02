import { useState } from 'react';

import AddRoundedIcon from '@mui/icons-material/AddRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';

import { Alert, Box, Button, CircularProgress, Paper, Stack, Typography } from '@mui/material';

import type { PaqueteServicioDto } from '@/shared/api/generated/model';

import { useGetApiV1Paquetes } from '@/shared/api/generated/endpoints/paquetes/paquetes';

import { PackagesTable } from '@/features/packages/components/PackagesTable';

import { CreatePackageDialog } from '@/features/packages/components/CreatePackageDialog';

import { EditPackageDialog } from '@/features/packages/components/EditPackageDialog';

import { useAuthorization } from '@/shared/auth/useAuthorization';

import {
  PackageStatusDialog,
  type PackageStatusAction,
} from '@/features/packages/components/PackageStatusDialog';

export function PackagesPage() {
  const [createOpen, setCreateOpen] = useState(false);

  const [selectedPackage, setSelectedPackage] = useState<PaqueteServicioDto | null>(null);

  const [statusPackage, setStatusPackage] = useState<PaqueteServicioDto | null>(null);

  const [statusAction, setStatusAction] = useState<PackageStatusAction | null>(null);

  const { canManagePackages } = useAuthorization();

  const {
    data: packages,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetApiV1Paquetes<PaqueteServicioDto[]>({
    query: {
      select: (response) => {
        if (response.status !== 200) {
          throw new Error('No fue posible obtener los paquetes.');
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
              Paquetes de servicio
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                mt: 0.5,
              }}
            >
              Administración de servicios, costos y consultores.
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

            {canManagePackages && (
              <Button
                variant="contained"
                startIcon={<AddRoundedIcon />}
                onClick={() => {
                  setCreateOpen(true);
                }}
              >
                Nuevo paquete
              </Button>
            )}
          </Box>
        </Box>

        {packages.length === 0 ? (
          <Paper
            variant="outlined"
            sx={{
              p: 5,
              textAlign: 'center',
            }}
          >
            No existen paquetes registrados.
          </Paper>
        ) : (
          <PackagesTable
            packages={packages}
            canManage={canManagePackages}
            onEdit={(packageItem) => {
              setSelectedPackage(packageItem);
            }}
            onDeactivate={(packageItem) => {
              setStatusPackage(packageItem);

              setStatusAction('deactivate');
            }}
            onActivate={(packageItem) => {
              setStatusPackage(packageItem);

              setStatusAction('activate');
            }}
          />
        )}
      </Stack>

      {canManagePackages && (
        <>
          <CreatePackageDialog
            open={createOpen}
            onClose={() => {
              setCreateOpen(false);
            }}
          />

          <EditPackageDialog
            open={selectedPackage !== null}
            packageItem={selectedPackage}
            onClose={() => {
              setSelectedPackage(null);
            }}
          />

          <PackageStatusDialog
            packageItem={statusPackage}
            action={statusAction}
            onClose={() => {
              setStatusPackage(null);

              setStatusAction(null);
            }}
          />
        </>
      )}
    </>
  );
}
