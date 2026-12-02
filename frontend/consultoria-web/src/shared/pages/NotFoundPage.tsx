import { Button, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <Stack
      spacing={2}
      sx={{
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        px: 3,
        textAlign: 'center',
      }}
    >
      <Typography
        component="h1"
        variant="h2"
        sx={{
          fontWeight: 700,
        }}
      >
        404
      </Typography>

      <Typography variant="h5">Página no encontrada</Typography>

      <Typography color="text.secondary">La dirección solicitada no existe.</Typography>

      <Button component={RouterLink} to="/dashboard" variant="contained">
        Volver al dashboard
      </Button>
    </Stack>
  );
}
