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
      main: '#171717',
      contrastText: '#fafafa',
    },
    secondary: {
      main: '#636363',
    },
    background: {
      default: '#fcfcfc',
      paper: '#ffffff',
    },
    text: {
      primary: '#0b0b0b',
      secondary: '#636363',
    },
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
          '&.Mui-focusVisible': { outline: '2px solid #636363', outlineOffset: '3px' },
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
