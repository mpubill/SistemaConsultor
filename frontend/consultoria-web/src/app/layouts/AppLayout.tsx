import { useState } from 'react';

import { Box, Container, Toolbar } from '@mui/material';

import { Outlet } from 'react-router-dom';

import { AppSidebar, drawerWidth } from '@/app/layouts/AppSidebar';

import { AppTopBar } from '@/app/layouts/AppTopBar';

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleOpenMobileMenu = () => {
    setMobileOpen(true);
  };

  const handleCloseMobileMenu = () => {
    setMobileOpen(false);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        bgcolor: 'background.default',
      }}
    >
      <AppTopBar onMenuClick={handleOpenMobileMenu} />

      <AppSidebar mobileOpen={mobileOpen} onMobileClose={handleCloseMobileMenu} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,

          width: {
            xs: '100%',
            md: `calc(100% - ${drawerWidth}px)`,
          },

          minWidth: 0,
        }}
      >
        <Toolbar
          sx={{
            minHeight: '64px !important',
          }}
        />

        <Container
          maxWidth="xl"
          sx={{
            py: {
              xs: 3,
              md: 4,
            },

            px: {
              xs: 2,
              sm: 3,
              md: 4,
            },
          }}
        >
          <Outlet />
        </Container>
      </Box>
    </Box>
  );
}
