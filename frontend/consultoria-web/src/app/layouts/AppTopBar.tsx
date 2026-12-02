import { useState } from 'react';

import AccountCircleRoundedIcon from '@mui/icons-material/AccountCircleRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';

import {
  AppBar,
  Avatar,
  Box,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';

import { useLocation } from 'react-router-dom';

import { drawerWidth } from '@/app/layouts/AppSidebar';
import { getPageTitle } from '@/app/navigation/navigationItems';
import { ColorModeToggle } from '@/app/theme/ColorModeToggle';

import { useAuth } from '@/features/auth/hooks/useAuth';

interface AppTopBarProps {
  onMenuClick: () => void;
}

export function AppTopBar({ onMenuClick }: AppTopBarProps) {
  const location = useLocation();

  const pageTitle = getPageTitle(location.pathname);

  const { session, logout } = useAuth();

  const [userMenuAnchor, setUserMenuAnchor] = useState<HTMLElement | null>(null);

  const [profileOpen, setProfileOpen] = useState(false);

  const isUserMenuOpen = Boolean(userMenuAnchor);

  const email = session?.email ?? 'Usuario';

  const userName = session?.userName ?? 'Usuario';

  const role = session?.role?.trim().toLowerCase() ?? '';

  const roleLabel = role === 'admin' ? 'Administrador' : 'Usuario';

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    setUserMenuAnchor(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setUserMenuAnchor(null);
  };

  const handleOpenProfile = () => {
    handleCloseUserMenu();
    setProfileOpen(true);
  };

  const handleCloseProfile = () => {
    setProfileOpen(false);
  };

  const handleLogout = () => {
    handleCloseUserMenu();
    logout();
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: {
            md: `calc(100% - ${drawerWidth}px)`,
          },

          ml: {
            md: `${drawerWidth}px`,
          },

          bgcolor: 'background.paper',

          color: 'text.primary',

          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Toolbar
          sx={{
            minHeight: '64px !important',

            px: {
              xs: 2,
              md: 3,
            },
          }}
        >
          <IconButton
            aria-label="Abrir menú"
            onClick={onMenuClick}
            edge="start"
            sx={{
              display: {
                md: 'none',
              },

              mr: 1,
            }}
          >
            <MenuRoundedIcon />
          </IconButton>

          <Typography
            component="h1"
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
          >
            {pageTitle}
          </Typography>

          <Box
            sx={{
              flexGrow: 1,
            }}
          />

          <ColorModeToggle />

          <Tooltip title="Cuenta">
            <IconButton
              aria-label="Abrir menú de usuario"
              aria-controls={isUserMenuOpen ? 'user-menu' : undefined}
              aria-haspopup="true"
              aria-expanded={isUserMenuOpen ? 'true' : undefined}
              onClick={handleOpenUserMenu}
              sx={{
                ml: 1,
              }}
            >
              <Avatar
                sx={{
                  width: 34,
                  height: 34,

                  bgcolor: 'primary.main',
                }}
              >
                <AccountCircleRoundedIcon />
              </Avatar>
            </IconButton>
          </Tooltip>

          <Menu
            id="user-menu"
            anchorEl={userMenuAnchor}
            open={isUserMenuOpen}
            onClose={handleCloseUserMenu}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            slotProps={{
              paper: {
                sx: {
                  width: 280,
                  mt: 1,
                  borderRadius: 2,
                },
              },
            }}
          >
            {/* Información del usuario */}
            <Box
              sx={{
                px: 2,
                py: 1.5,
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  wordBreak: 'break-word',
                }}
              >
                {email}
              </Typography>

              <Chip
                label={roleLabel}
                size="small"
                color={role === 'admin' ? 'primary' : 'default'}
                variant={role === 'admin' ? 'filled' : 'outlined'}
                sx={{
                  mt: 1,
                }}
              />
            </Box>

            <Divider />

            {/* Perfil */}
            <MenuItem onClick={handleOpenProfile}>
              <ListItemIcon>
                <PersonOutlineRoundedIcon fontSize="small" />
              </ListItemIcon>

              <ListItemText primary="Perfil" />
            </MenuItem>

            {/* Cerrar sesión */}
            <MenuItem onClick={handleLogout}>
              <ListItemIcon>
                <LogoutRoundedIcon fontSize="small" />
              </ListItemIcon>

              <ListItemText primary="Cerrar sesión" />
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Perfil sencillo */}
      <Dialog open={profileOpen} onClose={handleCloseProfile} fullWidth maxWidth="xs">
        <DialogTitle>Mi perfil</DialogTitle>

        <DialogContent dividers>
          <Stack
            spacing={2.5}
            sx={{
              py: 1,
            }}
          >
            <Box>
              <Typography variant="caption" color="text.secondary">
                Usuario
              </Typography>

              <Typography
                sx={{
                  fontWeight: 600,
                }}
              >
                {userName}
              </Typography>
            </Box>

            <Box>
              <Typography variant="caption" color="text.secondary">
                Correo electrónico
              </Typography>

              <Typography
                sx={{
                  fontWeight: 600,
                  wordBreak: 'break-word',
                }}
              >
                {email}
              </Typography>
            </Box>

            <Box>
              <Typography variant="caption" color="text.secondary">
                Rol
              </Typography>

              <Box
                sx={{
                  mt: 0.5,
                }}
              >
                <Chip
                  label={roleLabel}
                  size="small"
                  color={role === 'admin' ? 'primary' : 'default'}
                />
              </Box>
            </Box>
          </Stack>
        </DialogContent>
      </Dialog>
    </>
  );
}
