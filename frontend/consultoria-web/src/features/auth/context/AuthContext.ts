import { createContext } from 'react';

import type { AuthSession } from '@/shared/auth/authSession';

export interface AuthContextValue {
  session: AuthSession | null;

  isAuthenticated: boolean;

  startSession: (session: AuthSession) => void;

  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);
