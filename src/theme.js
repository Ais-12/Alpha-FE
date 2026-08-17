// src/theme.js
import { createTheme } from '@mui/material/styles';

const beige = '#F5F0E6';        // light background
const beigeDark = '#E8E2D4';    // slightly darker beige for surfaces
const darkGreen = '#1B4D3E';    // primary
const darkGreenLight = '#2F6B5A'; // hover/variant
const textPrimary = '#121212';
const textSecondary = '#424242';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: darkGreen,
      light: darkGreenLight,
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: beigeDark,
      contrastText: textPrimary,
    },
    background: {
      default: beige,
      paper: '#FFFFFF',
    },
    text: {
      primary: textPrimary,
      secondary: textSecondary,
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h5: {
      fontWeight: 700,
      color: darkGreen,
    },
    h6: {
      fontWeight: 600,
      color: darkGreen,
    },
    subtitle1: {
      fontWeight: 600,
      color: darkGreen,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        contained: {
          fontWeight: 600,
          textTransform: 'none',
          borderRadius: 8,
          boxShadow: 'none',
        },
        outlined: {
          fontWeight: 600,
          textTransform: 'none',
          borderRadius: 8,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 6px 24px rgba(27, 77, 62, 0.08)',
        },
      },
    },
    MuiDataGrid: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: `1px solid ${beigeDark}`,
        },
        columnHeader: {
          backgroundColor: darkGreen,
          color: '#FFFFFF',
          fontWeight: 600,
        },
        row: {
          '&:hover': {
            backgroundColor: beige,
          },
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 10,
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderTopLeftRadius: 16,
          borderBottomLeftRadius: 16,
        },
      },
    },
  },
});