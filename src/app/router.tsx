import { createBrowserRouter, Navigate } from 'react-router-dom';
import { Login } from '@/pages/auth/Login';
import { ClientsPage } from '@/pages/clients/ClientsPage';
import { StatsPage } from '@/pages/stats/StatsPage';
import { NotFound } from '@/pages/NotFound';
import { AppLayout } from './AppLayout';
import { ProtectedRoute } from './ProtectedRoute';
import { AuthLayout } from '@/app/AuthLayout.tsx';


export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" replace />,
  },
  {
    path: '/login',
    element: (
      <AuthLayout>
        <Login />
      </AuthLayout>
    ),
  },
  {
    path: '/app',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: 'clients',
        element: <ClientsPage />,
      },
      {
        path: 'stats',
        element: <StatsPage />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);
