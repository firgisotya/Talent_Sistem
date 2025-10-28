import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { diContainer } from '../../../di/container';

export const Sidebar: React.FC = () => {
  const location = useLocation();
  const { user } = useAuth({
    loginUseCase: diContainer.loginUseCase,
    registerUseCase: diContainer.registerUseCase,
    getProfileUseCase: diContainer.getProfileUseCase
  });

  console.log(user);

  const isAdmin = user?.data?.role === 'admin';

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const adminMenuItems = [
    { path: '/admin/dashboard', icon: 'bi-house-door', label: 'Dashboard' },
    { path: '/admin/biodata', icon: 'bi-person-badge', label: 'Biodata' },
    { path: '/admin/positions', icon: 'bi-briefcase', label: 'Positions' },
    // { path: '/admin/statistics', icon: 'bi-bar-chart', label: 'Statistics' }
  ];

  const userMenuItems = [
    // { path: '/dashboard', icon: 'bi-house-door', label: 'Dashboard' },
    { path: '/biodata', icon: 'bi-person-badge', label: 'Application Form' },
  ];

  const menuItems = isAdmin ? adminMenuItems : userMenuItems;

  return (
    <div className="d-flex flex-column min-vh-100 flex-shrink-0 p-3 bg-light border-end" style={{ width: '250px' }}>
      <Link to={isAdmin ? "/admin/dashboard" : "/dashboard"} className="d-flex align-items-center mb-3 mb-md-0 me-md-auto link-dark text-decoration-none">
        <span className="fs-4">Talent System</span>
      </Link>
      <hr />
      <ul className="nav nav-pills flex-column mb-auto">
        {menuItems.map((item) => (
          <li className="nav-item" key={item.path}>
            <Link 
              to={item.path} 
              className={`nav-link ${isActive(item.path) ? 'active' : 'link-dark'}`}
              aria-current={isActive(item.path) ? 'page' : undefined}
            >
              <i className={`bi ${item.icon} me-2`}></i>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      <hr />
      {user && (
        <div className="dropdown">
          <a 
            href="#" 
            className="d-flex align-items-center link-dark text-decoration-none dropdown-toggle" 
            id="dropdownUser" 
            data-bs-toggle="dropdown" 
            aria-expanded="false"
          >
            <i className="bi bi-person-circle me-2" style={{ fontSize: '2rem' }}></i>
            <strong>{user.email?.split('@')[0]}</strong>
          </a>
          <ul className="dropdown-menu text-small shadow" aria-labelledby="dropdownUser">
            <li><Link className="dropdown-item" to="/profile">Profile</Link></li>
            <li><hr className="dropdown-divider" /></li>
            <li>
              <span className="dropdown-item text-muted small">
                Role: {user.role}
              </span>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};