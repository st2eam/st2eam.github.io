import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import App from './App';
import '@/styles/beui.css';
import '@/styles/global.less';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#475b52',
      dark: '#3a4c44',
      contrastText: '#faf9f5',
    },
    secondary: {
      main: '#d9e2da',
      dark: '#748579',
      contrastText: '#2d3531',
    },
    background: {
      default: '#f1f2ee',
      paper: '#faf9f5',
    },
    text: {
      primary: '#2d3531',
      secondary: '#535f58',
    },
    divider: '#d4dbd3',
    action: {
      active: '#535f58',
      hover: '#e8ebe4',
      selected: '#d9e2da',
      focus: '#d9e2da',
      disabled: 'rgba(45, 53, 49, 0.38)',
      disabledBackground: 'rgba(45, 53, 49, 0.12)',
    },
    success: { main: '#466352', light: '#e5ebe4', contrastText: '#faf9f5' },
    warning: { main: '#6e593f', light: '#eee5d8', contrastText: '#faf9f5' },
    error: { main: '#7b5557', light: '#efe3e3', contrastText: '#faf9f5' },
  },
  typography: {
    fontFamily: '"DM Sans", "PingFang SC", "Microsoft YaHei", sans-serif',
    h1: {
      fontFamily: '"Songti SC", "STSong", "Noto Serif CJK SC", SimSun, serif',
      fontWeight: 600,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontFamily: '"Songti SC", "STSong", "Noto Serif CJK SC", SimSun, serif',
      fontWeight: 600,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontFamily: '"Songti SC", "STSong", "Noto Serif CJK SC", SimSun, serif',
      fontWeight: 500,
      letterSpacing: '-0.01em',
    },
    h4: { fontFamily: '"Songti SC", "STSong", serif', fontWeight: 600 },
    h5: { fontFamily: '"DM Sans", sans-serif', fontWeight: 600 },
    h6: { fontFamily: '"DM Sans", sans-serif', fontWeight: 500 },
    body1: { lineHeight: 1.7 },
    body2: { lineHeight: 1.65 },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButtonBase: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: {
          '&.Mui-focusVisible': { outline: '2px solid #475b52', outlineOffset: '3px' },
        },
      },
    },
  },
});

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
