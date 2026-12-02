import { Box, Paper, Typography, useTheme } from '@mui/material';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import type { PaquetesPorAreaDto } from '@/shared/api/generated/model';

interface PackagesByAreaChartProps {
  areas: PaquetesPorAreaDto[];
}

export function PackagesByAreaChart({ areas }: PackagesByAreaChartProps) {
  const theme = useTheme();

  const data = areas
    .map((area) => ({
      area: area.areaEspecializacion ?? 'Sin área',

      paquetes: Number(area.cantidadPaquetes ?? 0),
    }))
    .sort((a, b) => b.paquetes - a.paquetes);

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
        Paquetes por área
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{
          mb: 3,
        }}
      >
        Distribución de paquetes de servicio entre las áreas.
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

              <XAxis type="number" allowDecimals={false} />

              <YAxis type="category" dataKey="area" width={120} />

              <Tooltip />

              <Bar
                dataKey="paquetes"
                name="Paquetes"
                fill={theme.palette.secondary.main}
                radius={[0, 6, 6, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      )}
    </Paper>
  );
}
