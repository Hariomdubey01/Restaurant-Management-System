import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const OwnerLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/menu', label: 'Menu', icon: '🍽️' },
    { path: '/orders', label: 'Orders', icon: '📋' },
    { path: '/billing', label: 'Billing', icon: '💰' }
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <div style={{
        width: '250px',
        backgroundColor: '#1A2B4A',
        color: 'white',
        padding: '1.5rem 0',
        position: 'fixed',
        height: '100vh',
        overflowY: 'auto'
      }}>
        <div style={{ padding: '0 1.5rem', marginBottom: '2rem' }}>
          <h2 style={{ color: 'white', fontSize: '1.25rem', fontWeight: '600' }}>
            Restaurant Panel
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            {user?.name}
          </p>
          {user?.restaurantId && (
            <p style={{ color: '#F5A623', fontSize: '0.75rem', marginTop: '0.25rem' }}>
              RID: {user.restaurantId}
            </p>
          )}
        </div>

        <nav>
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0.75rem 1.5rem',
                color: location.pathname === item.path ? '#F5A623' : '#94A3B8',
                textDecoration: 'none',
                backgroundColor: location.pathname === item.path ? 'rgba(245, 166, 35, 0.1)' : 'transparent',
                borderRight: location.pathname === item.path ? '3px solid #F5A623' : 'none',
                transition: 'all 0.2s ease'
              }}
            >
              <span style={{ marginRight: '0.75rem', fontSize: '1.125rem' }}>
                {item.icon}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div style={{ position: 'absolute', bottom: '1rem', left: '1.5rem', right: '1.5rem' }}>
          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              padding: '0.75rem',
              backgroundColor: 'transparent',
              color: '#94A3B8',
              border: '1px solid #374151',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '0.875rem'
            }}
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ marginLeft: '250px', flex: 1, backgroundColor: '#F5F5F5' }}>
        <div style={{ padding: '2rem' }}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default OwnerLayout;