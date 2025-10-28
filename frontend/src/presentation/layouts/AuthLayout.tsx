import React from 'react';
import { Navbar } from '../components/layout';

interface AuthLayoutProps {
  children: React.ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="min-vh-100 min-vw-100 d-flex flex-column bg-light">
      <Navbar />
      <main className="flex-grow-1">
        <div className="py-3">
          {children}
        </div>
      </main>
    </div>
  );
};