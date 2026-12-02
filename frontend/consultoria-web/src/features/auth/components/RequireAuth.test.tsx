import { beforeEach, describe, expect, it, vi } from 'vitest';

import { render, screen } from '@testing-library/react';

import { MemoryRouter, Route, Routes } from 'react-router-dom';

import { RequireAuth } from '@/features/auth/components/RequireAuth';

const useAuthMock = vi.fn();

vi.mock('@/features/auth/hooks/useAuth', () => ({
  useAuth: () => useAuthMock(),
}));

function renderProtectedRoute() {
  return render(
    <MemoryRouter initialEntries={['/dashboard']}>
      <Routes>
        <Route path="/login" element={<div>Página de Login</div>} />

        <Route
          path="/dashboard"
          element={
            <RequireAuth>
              <div>Dashboard protegido</div>
            </RequireAuth>
          }
        />
      </Routes>
    </MemoryRouter>,
  );
}

describe('RequireAuth', () => {
  beforeEach(() => {
    useAuthMock.mockReset();
  });

  it('redirige al login cuando el usuario no está autenticado', () => {
    useAuthMock.mockReturnValue({
      isAuthenticated: false,
    });

    renderProtectedRoute();

    expect(screen.getByText('Página de Login')).toBeInTheDocument();

    expect(screen.queryByText('Dashboard protegido')).not.toBeInTheDocument();
  });

  it('permite acceder cuando el usuario está autenticado', () => {
    useAuthMock.mockReturnValue({
      isAuthenticated: true,
    });

    renderProtectedRoute();

    expect(screen.getByText('Dashboard protegido')).toBeInTheDocument();

    expect(screen.queryByText('Página de Login')).not.toBeInTheDocument();
  });
});
