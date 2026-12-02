const AUTH_SESSION_KEY = 'consultoria.auth.session';

export interface AuthSession {
  token: string;
  expiresAtUtc?: string;
  userName?: string;
  email?: string;
  role?: string;
}

function isExpired(session: AuthSession): boolean {
  if (!session.expiresAtUtc) {
    return false;
  }

  const expiration = Date.parse(session.expiresAtUtc);

  if (Number.isNaN(expiration)) {
    return true;
  }

  return expiration <= Date.now();
}

export function saveAuthSession(session: AuthSession): void {
  sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
}

export function clearAuthSession(): void {
  sessionStorage.removeItem(AUTH_SESSION_KEY);
}

export function getAuthSession(): AuthSession | null {
  const rawSession = sessionStorage.getItem(AUTH_SESSION_KEY);

  if (!rawSession) {
    return null;
  }

  try {
    const session = JSON.parse(rawSession) as AuthSession;

    if (!session.token || isExpired(session)) {
      clearAuthSession();
      return null;
    }

    return session;
  } catch {
    clearAuthSession();
    return null;
  }
}

export function getAccessToken(): string | null {
  return getAuthSession()?.token ?? null;
}
