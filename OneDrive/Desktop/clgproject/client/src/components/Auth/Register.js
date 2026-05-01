import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Register = () => {
  const location = useLocation();
  const selectedRole = location.state?.selectedRole || 'customer';
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: selectedRole
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.selectedRole) {
      setFormData(prev => ({ ...prev, role: location.state.selectedRole }));
    }
  }, [location.state]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await register(formData);
    
    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
    }
    
    setLoading(false);
  };

  const getRoleIcon = (role) => {
    return role === 'owner' ? '👨‍🍳' : '🍽️';
  };

  const getRoleColor = (role) => {
    return role === 'owner' ? '#dc2626' : '#f97316';
  };

  return (
    <div className="auth-page">
      {/* Background with overlay */}
      <div className="auth-background register-bg">
        <div className="auth-overlay"></div>
      </div>
      
      {/* Floating elements */}
      <div className="floating-elements">
        <div className="floating-element floating-1">🍽️</div>
        <div className="floating-element floating-2">🥘</div>
        <div className="floating-element floating-3">🍕</div>
        <div className="floating-element floating-4">🍜</div>
        <div className="floating-element floating-5">🥗</div>
        <div className="floating-element floating-6">🍰</div>
      </div>

      {/* Content */}
      <div className="auth-content">
        <div className="auth-card register-card">
          <div className="auth-card-inner">
            {/* Logo */}
            <div className="auth-logo">
              <div className="logo-icon">🍽️</div>
              <span className="logo-text">DineFlow</span>
            </div>

            <div className="auth-header">
              <h1 className="auth-title">Create Account</h1>
              <p className="auth-subtitle">Join our restaurant platform</p>
              
              {/* Role indicator */}
              <div className="role-indicator" style={{ backgroundColor: getRoleColor(formData.role) }}>
                <span className="role-icon">{getRoleIcon(formData.role)}</span>
                <span className="role-text">
                  {formData.role === 'owner' ? 'Restaurant Owner' : 'Customer'}
                </span>
              </div>
            </div>

            {error && (
              <div className="error-message slide-in">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label className="form-label">I am a</label>
                <div className="select-wrapper">
                  <select
                    name="role"
                    className="form-select"
                    value={formData.role}
                    onChange={handleChange}
                    required
                  >
                    <option value="customer">Customer</option>
                    <option value="owner">Restaurant Owner</option>
                  </select>
                  <div className="select-icon">👤</div>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Name</label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    name="name"
                    className="form-input"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                  />
                  <div className="input-icon">👤</div>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email</label>
                <div className="input-wrapper">
                  <input
                    type="email"
                    name="email"
                    className="form-input"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                  />
                  <div className="input-icon">📧</div>
                </div>
              </div>

              {formData.role === 'customer' && (
                <div className="form-group slide-in">
                  <label className="form-label">Phone</label>
                  <div className="input-wrapper">
                    <input
                      type="tel"
                      name="phone"
                      className="form-input"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="Enter your phone number"
                    />
                    <div className="input-icon">📱</div>
                  </div>
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="input-wrapper">
                  <input
                    type="password"
                    name="password"
                    className="form-input"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength="6"
                    placeholder="Create a password (min 6 characters)"
                  />
                  <div className="input-icon">🔒</div>
                </div>
              </div>

              <button
                type="submit"
                className={`auth-button ${loading ? 'loading' : ''}`}
                disabled={loading}
                style={{ backgroundColor: getRoleColor(formData.role) }}
              >
                {loading ? (
                  <div className="button-loading">
                    <div className="spinner"></div>
                    Creating account...
                  </div>
                ) : (
                  <>
                    <span className="button-icon">{getRoleIcon(formData.role)}</span>
                    Create Account
                  </>
                )}
              </button>
            </form>

            <div className="auth-footer">
              <p>
                Already have an account?{' '}
                <Link to="/login" className="auth-link">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;