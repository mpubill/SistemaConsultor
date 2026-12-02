import { useCallback, useEffect, useMemo, useState, type PropsWithChildren } from 'react';

import { useQueryClient } from '@tanstack/react-query';

import { AuthContext } from '@/features/auth/context/AuthContext';

import { subscribeUnauthorized } from '@/shared/auth/authEvents';

import {
  clearAuthSession,
  getAuthSession,
  saveAuthSession,
  type AuthSession,
} from '@/shared/auth/authSession';

export function AuthProvider({ children }: PropsWithChildren) {
  const queryClient = useQueryClient();

  const [session, setSession] = useState<AuthSession | null>(() => getAuthSession());

  const startSession = useCallback((newSession: AuthSession) => {
    saveAuthSession(newSession);

    setSession(newSession);
  }, []);

  const logout = useCallback(() => {
    clearAuthSession();

    setSession(null);

    queryClient.clear();
  }, [queryClient]);

  /**
   * Si alguna petición autenticada
   * devuelve 401, cerramos sesión.
   */
  useEffect(() => {
    return subscribeUnauthorized(() => {
      logout();
    });
  }, [logout]);

  /**
   * Cierra la sesión automáticamente
   * cuando llega expiresAtUtc.
   */
  useEffect(() => {
    if (!session?.expiresAtUtc) {
      return;
    }

    const expiresAt = new Date(session.expiresAtUtc).getTime();

    const remainingTime = expiresAt - Date.now();

    const delay = Number.isFinite(remainingTime) ? Math.max(remainingTime, 0) : 0;

    const timer = window.setTimeout(() => {
      logout();
    }, delay);

    return () => {
      window.clearTimeout(timer);
    };
  }, [session?.expiresAtUtc, logout]);

  const value = useMemo(
    () => ({
      session,

      isAuthenticated: session !== null,

      startSession,

      logout,
    }),
    [session, startSession, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
