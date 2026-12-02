import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded';
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded';
import CategoryRoundedIcon from '@mui/icons-material/CategoryRounded';
import PaymentsRoundedIcon from '@mui/icons-material/PaymentsRounded';

import { Alert, Box, Button, Stack, Typography } from '@mui/material';

import { useDashboardData } from '@/features/dashboard/api/useDashboardData';

import { DashboardSkeleton } from '@/features/dashboard/components/DashboardSkeleton';

import { MetricCard } from '@/features/dashboard/components/MetricCard';

import { PackagesByAreaChart } from '@/features/dashboard/components/PackagesByAreaChart';

import { TopConsultantsChart } from '@/features/dashboard/components/TopConsultantsChart';

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(value);
}

function safeNumber(value?: number | string) {
  const result = Number(value);

  return Number.isFinite(result) ? result : 0;
}

export function DashboardPage() {
  const {
    consultants,
    packages,
    areas,
    topConsultants,
    packagesByArea,
    isPending,
    isFetching,
    error,
    refetchAll,
  } = useDashboardData();

  if (isPending) {
    return <DashboardSkeleton />;
  }

  if (error) {
    return <Alert severity="error">{error.message}</Alert>;
  }

  const activeConsultants = consultants.filter((consultant) => consultant.activo === true).length;

  const activePackages = packages.filter((packageItem) => packageItem.activo === true);

  const activeAreas = areas.filter((area) => area.activo === true).length;

  const activePackageValue = activePackages.reduce(
    (total, packageItem) => total + safeNumber(packageItem.costo),
    0,
  );

  return (
    <Stack spacing={3}>
      <Box
        sx={{
          display: 'flex',

          flexDirection: {
            xs: 'column',
            sm: 'row',
          },

          justifyContent: 'space-between',

          alignItems: {
            xs: 'stretch',
            sm: 'center',
          },

          gap: 2,
        }}
      >
        <Box>
          <Typography
            component="h1"
            variant="h4"
            sx={{
              fontWeight: 700,
            }}
          >
            Dashboard
          </Typography>

          <Typography
            color="text.secondary"
            sx={{
              mt: 0.5,
            }}
          >
            Resumen general de la operación de consultoría.
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={<RefreshRoundedIcon />}
          disabled={isFetching}
          onClick={() => {
            void refetchAll();
          }}
        >
          {isFetching ? 'Actualizando...' : 'Actualizar'}
        </Button>
      </Box>

      <Box
        sx={{
          display: 'grid',

          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            xl: 'repeat(4, 1fr)',
          },

          gap: 2,
        }}
      >
        <MetricCard
          title="Consultores"
          value={consultants.length}
          subtitle={`${activeConsultants} activos`}
          icon={<PeopleAltRoundedIcon />}
        />

        <MetricCard
          title="Paquetes"
          value={packages.length}
          subtitle={`${activePackages.length} activos`}
          icon={<Inventory2RoundedIcon />}
        />

        <MetricCard
          title="Áreas"
          value={areas.length}
          subtitle={`${activeAreas} activas`}
          icon={<CategoryRoundedIcon />}
        />

        <MetricCard
          title="Valor de paquetes activos"
          value={formatCurrency(activePackageValue)}
          subtitle="Costo acumulado"
          icon={<PaymentsRoundedIcon />}
        />
      </Box>

      <Box
        sx={{
          display: 'grid',

          gridTemplateColumns: {
            xs: '1fr',
            xl: 'repeat(2, minmax(0, 1fr))',
          },

          gap: 2,
        }}
      >
        <TopConsultantsChart consultants={topConsultants} />

        <PackagesByAreaChart areas={packagesByArea} />
      </Box>
    </Stack>
  );
}
