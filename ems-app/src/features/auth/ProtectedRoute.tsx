import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { Role } from '../../types';

interface ProtectedRouteProps {
  allowedRoles: Role[];
  fallbackPath?: string;
}

export function ProtectedRoute({ allowedRoles, fallbackPath = '/unauthorized' }: ProtectedRouteProps) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/auth" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    // If not authorized, redirect to the appropriate dashboard
    if (fallbackPath === '/unauthorized') {
      const roleDefaultPaths: Record<Role, string> = {
        faculty: '/',
        lead: '/',
        marketing: '/oc/marketing',
        sponsorship: '/oc/sponsorship',
        hospitality: '/oc/hospitality',
        participant: '/catalog'
      };
      return <Navigate to={roleDefaultPaths[user.role]} replace />;
    }
    return <Navigate to={fallbackPath} replace />;
  }

  return <Outlet />;
}
