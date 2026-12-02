import { useAuth } from '@/features/auth/hooks/useAuth';

export function useAuthorization() {
  const { session } = useAuth();

  const role = session?.role?.trim().toLowerCase() ?? '';

  const isAdmin = role === 'admin';

  const isUser = role === 'user';

  return {
    role,
    isAdmin,
    isUser,

    canManageAreas: isAdmin,
    canManageConsultants: isAdmin,
    canManagePackages: isAdmin,
  };
}
