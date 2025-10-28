import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Outlet } from 'react-router-dom'; // Use Outlet for nested routes

interface AdminRouteProps {
  children?: React.ReactNode;
}

export const AdminRoute: React.FC<AdminRouteProps> = ({ children }) => {
  const token = localStorage.getItem('access_token');
  const userRole = localStorage.getItem('user_role') || 'user'; // Default to 'user' if not set
  const location = useLocation();

  // Check if user is authenticated and has admin role
  if (!token || (userRole !== 'admin' && userRole !== 'super_admin')) {
    // Redirect to dashboard if not authorized
    return <Navigate to="/dashboard" state={{ from: location }} replace />;
  }

  // If authorized, render the children components or outlet for nested routes
  return children ? <>{children}</> : <Outlet />;
};