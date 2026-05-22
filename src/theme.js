import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#d4af37',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#ffffff',
    },
    background: {
      default: '#090909',
      paper: '#101010',
    },
    text: {
      primary: '#f8f4ef',
      secondary: '#c0b6aa',
    },
  },
  typography: {
    fontFamily: ['Poppins', 'Montserrat', 'sans-serif'].join(','),
    h1: {
      fontFamily: 'Playfair Display, serif',
      fontWeight: 800,
      letterSpacing: '0.02em',
    },
    h2: {
      fontFamily: 'Playfair Display, serif',
      fontWeight: 700,
    },
    h3: {
      fontWeight: 700,
    },
    h4: {
      fontWeight: 600,
    },
    body1: {
      fontFamily: 'Poppins, sans-serif',
      lineHeight: 1.75,
      letterSpacing: '0.01em',
    },
    button: {
      textTransform: 'none',
      fontWeight: 700,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          padding: '14px 30px',
          boxShadow: '0 18px 45px rgba(212,175,55,0.15)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          background: 'rgba(12,12,12,0.88)',
          backdropFilter: 'blur(18px)',
          border: '1px solid rgba(255,255,255,0.08)',
        },
      },
    },
  },
});

export default theme;
