import { Navigate, createBrowserRouter } from 'react-router-dom';

import { AppLayout } from '@/app/layouts/AppLayout';

import { RequireAuth } from '@/features/auth/components/RequireAuth';

import { LoginPage } from '@/features/auth/pages/LoginPage';

import { NotFoundPage } from '@/shared/pages/NotFoundPage';

import { RouteErrorPage } from '@/shared/pages/RouteErrorPage';

import { ConsultantsPage } from '@/features/consultants/pages/ConsultantsPage';

import { AreasPage } from '@/features/areas/pages/AreasPage';

import { PackagesPage } from '@/features/packages/pages/PackagesPage';

import { ReportsPage } from '@/features/reports/pages/ReportsPage';

import { DashboardPage } from '@/features/dashboard/pages/DashboardPage';

export const appRouter = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
    errorElement: <RouteErrorPage />,
  },

  {
    path: '/',

    element: (
      <RequireAuth>
        <AppLayout />
      </RequireAuth>
    ),

    errorElement: <RouteErrorPage />,

    children: [
      {
        index: true,

        element: <Navigate to="/dashboard" replace />,
      },

      {
        path: 'dashboard',
        element: <DashboardPage />,
      },

      {
        path: 'areas',
        element: <AreasPage />,
      },

      {
        path: 'consultores',
        element: <ConsultantsPage />,
      },

      {
        path: 'paquetes',
        element: <PackagesPage />,
      },

      {
        path: 'reportes',
        element: <ReportsPage />,
      },

      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
]);
