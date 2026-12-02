import { beforeEach, describe, expect, it } from 'vitest';

import { clearAuthSession, getAuthSession, saveAuthSession } from '@/shared/auth/authSession';

describe('authSession', () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it('guarda y recupera una sesión', () => {
    const session = {
      token: 'test-token',
      expiresAtUtc: '2030-01-01T00:00:00Z',
      userName: 'Admin',
      email: 'admin@consultoria.com',
      role: 'Admin',
    };

    saveAuthSession(session);

    expect(getAuthSession()).toEqual(session);
  });

  it('elimina la sesión', () => {
    saveAuthSession({
      token: 'test-token',
      role: 'Admin',
    });

    clearAuthSession();

    expect(getAuthSession()).toBeNull();
  });
});
