import type { PropsWithChildren } from 'react';

import { CssBaseline, ThemeProvider } from '@mui/material';

import { QueryClientProvider } from '@tanstack/react-query';

import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import { appTheme } from '@/app/theme/appTheme';

import { queryClient } from '@/app/providers/queryClient';

import { AuthProvider } from '@/features/auth/providers/AuthProvider';

import { ToastProvider } from '@/shared/feedback/ToastProvider';

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={appTheme}>
        <CssBaseline />

        <ToastProvider>
          <AuthProvider>{children}</AuthProvider>
        </ToastProvider>

        <ReactQueryDevtools initialIsOpen={false} />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
