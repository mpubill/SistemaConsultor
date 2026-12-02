import { Box, Paper, Typography } from '@mui/material';

interface ModulePlaceholderPageProps {
  title: string;
  description: string;
}

export function ModulePlaceholderPage({ title, description }: ModulePlaceholderPageProps) {
  return (
    <Box>
      <Typography
        component="h2"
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
          mt: 0.5,
          mb: 3,
        }}
      >
        {description}
      </Typography>

      <Paper
        variant="outlined"
        sx={{
          p: 4,
          textAlign: 'center',
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
          }}
        >
          Módulo en construcción
        </Typography>

        <Typography
          color="text.secondary"
          sx={{
            mt: 1,
          }}
        >
          Esta funcionalidad será implementada en las siguientes etapas del proyecto.
        </Typography>
      </Paper>
    </Box>
  );
}
