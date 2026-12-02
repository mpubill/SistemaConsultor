import { useState } from 'react';

import { Box, Paper, Tab, Tabs, Typography } from '@mui/material';

import { PackagesByAreaReport } from '@/features/reports/components/PackagesByAreaReport';

import { TopConsultantsReport } from '@/features/reports/components/TopConsultantsReport';

export function ReportsPage() {
  const [tab, setTab] = useState(0);

  return (
    <Box>
      <Box
        sx={{
          mb: 3,
        }}
      >
        <Typography
          component="h2"
          variant="h4"
          sx={{
            fontWeight: 700,
          }}
        >
          Reportes
        </Typography>

        <Typography
          color="text.secondary"
          sx={{
            mt: 0.5,
          }}
        >
          Consulta métricas operativas y financieras de la consultoría.
        </Typography>
      </Box>

      <Paper
        variant="outlined"
        sx={{
          mb: 3,
        }}
      >
        <Tabs
          value={tab}
          onChange={(_, value) => {
            setTab(value);
          }}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label="Paquetes por área" />

          <Tab label="Top consultores" />
        </Tabs>
      </Paper>

      {tab === 0 && <PackagesByAreaReport />}

      {tab === 1 && <TopConsultantsReport />}
    </Box>
  );
}
