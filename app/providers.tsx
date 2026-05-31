'use client';

import { useMemo } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n';
import { FormProvider } from '@/context/FormContext';
import { DirectionProvider, useDirection } from '@/context/DirectionContext';

function ThemedApp({ children }: { children: React.ReactNode }) {
  const { direction } = useDirection();

  const theme = useMemo(
    () =>
      createTheme({
        direction,
        palette: {
          primary: { main: '#1565C0' },
          secondary: { main: '#0288D1' },
          background: { default: '#F5F7FA' },
        },
        typography: {
          fontFamily:
            direction === 'rtl'
              ? '"Cairo", "Noto Sans Arabic", "Segoe UI", sans-serif'
              : '"Roboto", "Segoe UI", sans-serif',
        },
        shape: { borderRadius: 8 },
        components: {
          MuiTextField: {
            defaultProps: { variant: 'outlined', size: 'small' },
          },
          MuiButton: {
            defaultProps: { disableElevation: true },
            styleOverrides: { root: { textTransform: 'none', fontWeight: 600 } },
          },
        },
      }),
    [direction]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <FormProvider>{children}</FormProvider>
    </ThemeProvider>
  );
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <I18nextProvider i18n={i18n}>
      <DirectionProvider>
        <ThemedApp>{children}</ThemedApp>
      </DirectionProvider>
    </I18nextProvider>
  );
}
