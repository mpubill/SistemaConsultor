import { createTheme } from '@mui/material/styles';

export const appTheme = createTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: '#512bd4',
        },

        secondary: {
          main: '#0a66c2',
        },

        background: {
          default: '#f5f7fb',
          paper: '#ffffff',
        },
      },
    },

    dark: {
      palette: {
        primary: {
          main: '#8b70ff',
        },

        secondary: {
          main: '#64b5f6',
        },

        background: {
          default: '#0f1117',
          paper: '#171923',
        },
      },
    },
  },

  typography: {
    fontFamily: [
      'Inter',
      'system-ui',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'sans-serif',
    ].join(','),

    h1: {
      fontWeight: 700,
    },

    h2: {
      fontWeight: 700,
    },

    h3: {
      fontWeight: 600,
    },

    button: {
      fontWeight: 600,
      textTransform: 'none',
    },
  },

  shape: {
    borderRadius: 10,
  },

  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },

      styleOverrides: {
        root: {
          borderRadius: 8,
          paddingInline: 18,
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        size: 'small',
        fullWidth: true,
      },
    },
  },
});
