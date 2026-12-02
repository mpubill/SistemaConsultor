import { Button, Stack, Typography } from '@mui/material';
import { isRouteErrorResponse, useRouteError } from 'react-router-dom';

export function RouteErrorPage() {
  const error = useRouteError();

  let title = 'Ocurrió un error inesperado';
  let message = 'No fue posible cargar la página solicitada.';

  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`;

    if (typeof error.data === 'string') {
      message = error.data;
    }
  } else if (error instanceof Error) {
    message = error.message;
  }

  const handleGoHome = () => {
    window.location.assign('/');
  };

  return (
    <Stack
      spacing={2}
      sx={{
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        px: 3,
        textAlign: 'center',
      }}
    >
      <Typography
        component="h1"
        variant="h4"
        sx={{
          fontWeight: 700,
        }}
      >
        {title}
      </Typography>

      <Typography
        color="text.secondary"
        sx={{
          maxWidth: 600,
        }}
      >
        {message}
      </Typography>

      <Button type="button" variant="contained" onClick={handleGoHome}>
        Volver al inicio
      </Button>
    </Stack>
  );
}
