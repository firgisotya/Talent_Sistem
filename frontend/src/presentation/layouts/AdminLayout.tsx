import React from 'react';
import type { ReactNode } from 'react';
import { Navbar, Sidebar, Footer } from '../components/layout';
import { Outlet } from 'react-router-dom';

interface AdminLayoutProps {
  children?: ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  return (
    <div className="d-flex flex-column min-vh-100 min-vw-100">
      <Navbar />
      <div className="d-flex flex-1">
        <Sidebar />
        <div className="flex-grow-1 p-3">
          {children || <Outlet />}
        </div>
      </div>
      <Footer />
    </div>
  );
};