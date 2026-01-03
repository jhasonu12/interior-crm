import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';

export default function PublicRoute({ children }) {
  const auth = useAuth();
  // if authenticated, redirect away from public routes like login
  if (auth.isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}
