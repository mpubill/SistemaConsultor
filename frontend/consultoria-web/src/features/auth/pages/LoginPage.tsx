import { BusinessCenterRounded } from '@mui/icons-material';

import { Box, Paper, Stack, Typography } from '@mui/material';

import { Navigate } from 'react-router-dom';

import { LoginForm } from '@/features/auth/components/LoginForm';

import { useAuth } from '@/features/auth/hooks/useAuth';

export function LoginPage() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',

        display: 'grid',
        placeItems: 'center',

        bgcolor: 'background.default',

        px: 2,
        py: 4,
      }}
    >
      <Paper
        variant="outlined"
        sx={{
          width: '100%',
          maxWidth: 440,
          p: {
            xs: 3,
            sm: 4,
          },
        }}
      >
        <Stack spacing={3}>
          <Stack
            spacing={1}
            sx={{
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <Box
              sx={{
                width: 52,
                height: 52,

                display: 'grid',
                placeItems: 'center',

                borderRadius: 2,

                bgcolor: 'primary.main',

                color: 'primary.contrastText',
              }}
            >
              <BusinessCenterRounded />
            </Box>

            <Typography
              component="h1"
              variant="h4"
              sx={{
                fontWeight: 700,
              }}
            >
              Consultoria
            </Typography>

            <Typography color="text.secondary">Ingresa tus credenciales para continuar.</Typography>
          </Stack>

          <LoginForm />
        </Stack>
      </Paper>
    </Box>
  );
}
