import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const LandingPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleRoleSelection = (role) => {
    if (user) {
      // If user is already logged in, redirect based on role
      if (user.role === 'owner') {
        navigate('/dashboard');
      } else {
        navigate('/home');
      }
    } else {
      // If not logged in, go to register with pre-selected role
      navigate('/register', { state: { selectedRole: role } });
    }
  };

  const handleSignIn = () => {
    navigate('/login');
  };

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="landing-header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <div className="logo-icon">🍽️</div>
              <span className="logo-text">DineFlow</span>
            </div>
            <button className="sign-in-btn" onClick={handleSignIn}>
              Sign In
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <div className="breadcrumb">
                <span className="breadcrumb-item">🍽️ Restaurant + Ordering Platform</span>
              </div>
              <h1 className="hero-title">
                Manage your restaurant.<br />
                <span className="hero-title-accent">Delight your guests.</span>
              </h1>
              <p className="hero-description">
                DineFlow connects restaurant owners with customers seamlessly — from menu to meal, all in one place.
              </p>
              <div className="hero-buttons">
                <button 
                  className="btn-primary hero-btn"
                  onClick={() => handleRoleSelection('owner')}
                >
                  <span className="btn-icon">👨‍🍳</span>
                  I'm a Restaurant Owner
                </button>
                <button 
                  className="btn-secondary hero-btn"
                  onClick={() => handleRoleSelection('customer')}
                >
                  <span className="btn-icon">🍽️</span>
                  I'm a Customer
                </button>
              </div>
            </div>
            <div className="hero-image">
              <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                alt="Restaurant dining experience"
                className="hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Role Selection Section */}
      <section className="role-section">
        <div className="container">
          <div className="role-header">
            <h2 className="role-title">Who are you?</h2>
            <p className="role-subtitle">Choose your role to get started with the right experience.</p>
          </div>
          
          <div className="role-cards">
            {/* Restaurant Owner Card */}
            <div className="role-card owner-card">
              <div className="role-card-header">
                <div className="role-icon owner-icon">👨‍🍳</div>
                <div className="role-info">
                  <h3 className="role-name">Restaurant Owner</h3>
                  <p className="role-desc">Manage your business</p>
                </div>
              </div>
              
              <div className="role-features">
                <div className="feature-item">
                  <div className="feature-icon">🍽️</div>
                  <div className="feature-content">
                    <h4>Menu Management</h4>
                    <p>Add, edit and organize your dishes with ease</p>
                  </div>
                </div>
                
                <div className="feature-item">
                  <div className="feature-icon">📋</div>
                  <div className="feature-content">
                    <h4>Order Tracking</h4>
                    <p>Real-time order updates and status management</p>
                  </div>
                </div>
                
                <div className="feature-item">
                  <div className="feature-icon">📊</div>
                  <div className="feature-content">
                    <h4>Business Insights</h4>
                    <p>Revenue and order analytics at a glance</p>
                  </div>
                </div>
              </div>
              
              <button 
                className="role-btn owner-btn"
                onClick={() => handleRoleSelection('owner')}
              >
                Sign in to Continue →
              </button>
            </div>

            {/* Customer Card */}
            <div className="role-card customer-card">
              <div className="role-card-header">
                <div className="role-icon customer-icon">🍽️</div>
                <div className="role-info">
                  <h3 className="role-name">Customer</h3>
                  <p className="role-desc">Order from restaurants</p>
                </div>
              </div>
              
              <div className="role-features">
                <div className="feature-item">
                  <div className="feature-icon">🔍</div>
                  <div className="feature-content">
                    <h4>Discover Restaurants</h4>
                    <p>Browse and find great places near you</p>
                  </div>
                </div>
                
                <div className="feature-item">
                  <div className="feature-icon">⚡</div>
                  <div className="feature-content">
                    <h4>Easy Ordering</h4>
                    <p>Browse menus and place orders in seconds</p>
                  </div>
                </div>
                
                <div className="feature-item">
                  <div className="feature-icon">📱</div>
                  <div className="feature-content">
                    <h4>Live Order Status</h4>
                    <p>Track your order from kitchen to table</p>
                  </div>
                </div>
              </div>
              
              <button 
                className="role-btn customer-btn"
                onClick={() => handleRoleSelection('customer')}
              >
                Explore Restaurants →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Restaurants</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50K+</div>
              <div className="stat-label">Orders served</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">4.9★</div>
              <div className="stat-label">Average rating</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;