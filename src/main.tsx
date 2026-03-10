import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { MantineProvider, createTheme } from '@mantine/core';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './styles/globals.css';

const theme = createTheme({
  fontFamily: 'Inter, sans-serif',
  headings: {
    fontFamily: 'Montserrat, sans-serif',
  },
  colors: {
    brand: [
      '#e0f7ff',
      '#b3ebff',
      '#80ddff',
      '#4dceff',
      '#1ac0ff',
      '#00a7e1',
      '#0086b8',
      '#00648f',
      '#004366',
      '#002133',
    ],
    darkBlue: [
      '#e0e9f0',
      '#b3c8d9',
      '#80a5bf',
      '#4d82a6',
      '#1a5f8c',
      '#003459',
      '#002947',
      '#001f36',
      '#001524',
      '#000a12',
    ],
  },
  primaryColor: 'brand',
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MantineProvider theme={theme}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MantineProvider>
  </StrictMode>,
);
