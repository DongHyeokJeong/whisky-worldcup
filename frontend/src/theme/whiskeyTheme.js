import { createTheme } from '@mui/material/styles';

// Design tokens ported from the vanilla prototype (legacy-prototype/public/index.html :root)
export const tokens = {
  bg0: '#140b04',
  bg1: '#1e1108',
  panel: '#271811',
  panelSolid: '#2c1c12',
  panel2: 'rgba(49,32,20,0.34)',
  line: 'rgba(214,168,92,0.22)',
  lineStrong: 'rgba(214,168,92,0.5)',
  ink: '#f4e7ce',
  inkDim: '#b39a75',
  inkFaint: '#7c6a52',
  gold: '#d8a955',
  goldBright: '#f0c877',
  sherry: '#8a271f',
  peat: '#5b7a3f',
};

export const priceBandColors = {
  1: '#6f8f52',
  2: '#4f86b3',
  3: '#d8a955',
  4: '#d97b3a',
  5: '#b23b31',
};

const whiskeyTheme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: tokens.bg0,
      paper: tokens.bg1,
    },
    primary: {
      main: tokens.gold,
      light: tokens.goldBright,
      dark: '#b8873a',
      contrastText: tokens.bg0,
    },
    secondary: {
      main: tokens.sherry,
      contrastText: tokens.ink,
    },
    text: {
      primary: tokens.ink,
      secondary: tokens.inkDim,
      disabled: tokens.inkFaint,
    },
    divider: tokens.line,
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
    h1: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 700 },
    h2: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 700 },
    h3: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 700 },
    h4: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 700 },
    h5: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 700 },
    h6: { fontFamily: "'Cormorant Garamond', serif", fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background: `radial-gradient(120% 80% at 50% -10%, ${tokens.bg1} 0%, ${tokens.bg0} 65%)`,
          backgroundAttachment: 'fixed',
          minHeight: '100vh',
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
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: tokens.panel,
          border: `1px solid ${tokens.line}`,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: tokens.bg1,
          border: `1px solid ${tokens.lineStrong}`,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        containedPrimary: {
          background: `linear-gradient(135deg, ${tokens.goldBright}, ${tokens.gold})`,
          color: tokens.bg0,
          fontWeight: 700,
          '&:hover': {
            background: `linear-gradient(135deg, ${tokens.goldBright}, ${tokens.gold})`,
            boxShadow: `0 8px 20px rgba(216,169,85,0.35)`,
          },
        },
      },
    },
  },
});

export default whiskeyTheme;
