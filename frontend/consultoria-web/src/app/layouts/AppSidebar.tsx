import {
  Box,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  useMediaQuery,
} from '@mui/material';

import { useTheme } from '@mui/material/styles';

import BusinessCenterRoundedIcon from '@mui/icons-material/BusinessCenterRounded';

import { NavLink } from 'react-router-dom';

import { navigationItems } from '@/app/navigation/navigationItems';

export const drawerWidth = 260;

interface AppSidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function AppSidebar({ mobileOpen, onMobileClose }: AppSidebarProps) {
  const theme = useTheme();

  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  const drawerContent = (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Toolbar
        sx={{
          px: 2.5,
          minHeight: '64px !important',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
          }}
        >
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: 2,
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <BusinessCenterRoundedIcon />
          </Box>

          <Box>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                lineHeight: 1.2,
              }}
            >
              Consultoria
            </Typography>

            <Typography variant="caption" color="text.secondary">
              Administration
            </Typography>
          </Box>
        </Box>
      </Toolbar>

      <Divider />

      <List
        component="nav"
        aria-label="Navegación principal"
        sx={{
          px: 1.5,
          py: 2,
        }}
      >
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <ListItemButton
              key={item.path}
              component={NavLink}
              to={item.path}
              end={item.path === '/dashboard'}
              onClick={isDesktop ? undefined : onMobileClose}
              sx={{
                mb: 0.5,
                borderRadius: 2,
                color: 'text.secondary',

                '& .MuiListItemIcon-root': {
                  color: 'inherit',
                },

                '&.active': {
                  bgcolor: 'action.selected',
                  color: 'primary.main',
                },

                '&.active:hover': {
                  bgcolor: 'action.selected',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 42,
                }}
              >
                <Icon />
              </ListItemIcon>

              <ListItemText
                primary={item.label}
                slotProps={{
                  primary: {
                    sx: {
                      fontWeight: 600,
                    },
                  },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

      <Box
        sx={{
          flexGrow: 1,
        }}
      />

      <Divider />

      <Box
        sx={{
          p: 2,
        }}
      >
        <Typography variant="caption" color="text.secondary">
          Consultoria Web
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            display: 'block',
          }}
        >
          v0.1.0
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Drawer
      variant={isDesktop ? 'permanent' : 'temporary'}
      open={isDesktop ? true : mobileOpen}
      onClose={onMobileClose}
      ModalProps={{
        keepMounted: true,
      }}
      sx={{
        width: {
          md: drawerWidth,
        },

        flexShrink: {
          md: 0,
        },

        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          borderRight: 1,
          borderColor: 'divider',
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
}
