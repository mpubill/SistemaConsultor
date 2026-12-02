import { beforeEach, describe, expect, it, vi } from 'vitest';

import { renderHook } from '@testing-library/react';

import { useAuthorization } from '@/shared/auth/useAuthorization';

const useAuthMock = vi.fn();

vi.mock('@/features/auth/hooks/useAuth', () => ({
  useAuth: () => useAuthMock(),
}));

describe('useAuthorization', () => {
  beforeEach(() => {
    useAuthMock.mockReset();
  });

  it('permite administrar todos los módulos a un Admin', () => {
    useAuthMock.mockReturnValue({
      session: {
        token: 'test-token',
        role: 'Admin',
      },
    });

    const { result } = renderHook(() => useAuthorization());

    expect(result.current.isAdmin).toBe(true);

    expect(result.current.isUser).toBe(false);

    expect(result.current.canManageAreas).toBe(true);

    expect(result.current.canManageConsultants).toBe(true);

    expect(result.current.canManagePackages).toBe(true);
  });

  it('mantiene al User en modo solo lectura', () => {
    useAuthMock.mockReturnValue({
      session: {
        token: 'test-token',
        role: 'User',
      },
    });

    const { result } = renderHook(() => useAuthorization());

    expect(result.current.isAdmin).toBe(false);

    expect(result.current.isUser).toBe(true);

    expect(result.current.canManageAreas).toBe(false);

    expect(result.current.canManageConsultants).toBe(false);

    expect(result.current.canManagePackages).toBe(false);
  });
});
