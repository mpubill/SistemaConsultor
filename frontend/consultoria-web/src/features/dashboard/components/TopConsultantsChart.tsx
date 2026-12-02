import { Box, Paper, Typography, useTheme } from '@mui/material';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import type { ConsultorTopFacturacionDto } from '@/shared/api/generated/model';

interface TopConsultantsChartProps {
  consultants: ConsultorTopFacturacionDto[];
}

export function TopConsultantsChart({ consultants }: TopConsultantsChartProps) {
  const theme = useTheme();

  const data = consultants
    .map((consultant) => ({
      name: consultant.nombreConsultor ?? 'Sin nombre',

      facturacion: Number(consultant.totalFacturado ?? 0),
    }))
    .sort((a, b) => b.facturacion - a.facturacion);

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 3,
        minHeight: 410,
      }}
    >
      <Typography
        variant="h6"
        sx={{
          fontWeight: 700,
        }}
      >
        Top consultores
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{
          mb: 3,
        }}
      >
        Consultores con mayor facturación.
      </Typography>

      {data.length === 0 ? (
        <Box
          sx={{
            minHeight: 300,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography color="text.secondary">No hay información disponible.</Typography>
        </Box>
      ) : (
        <Box
          sx={{
            width: '100%',
            height: 300,
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              layout="vertical"
              margin={{
                top: 5,
                right: 20,
                bottom: 5,
                left: 20,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                type="number"
                tickFormatter={(value) => `$${Number(value).toLocaleString()}`}
              />

              <YAxis type="category" dataKey="name" width={110} />

              <Tooltip
                formatter={(value) => [
                  `$${Number(value).toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}`,
                  'Facturación',
                ]}
              />

              <Bar dataKey="facturacion" fill={theme.palette.primary.main} radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      )}
    </Paper>
  );
}
