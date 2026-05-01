import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [rid, setRid] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rid.trim()) {
      navigate(`/restaurant/${rid.trim().toUpperCase()}`);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '700', color: '#1A2B4A', marginBottom: '1rem' }}>
            Welcome to Restaurant Platform
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#6B7280', lineHeight: '1.6' }}>
            Enter a restaurant ID to browse their menu and place orders
          </p>
        </div>

        <div className="card" style={{ textAlign: 'left' }}>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Restaurant ID (RID)</label>
                <input
                  type="text"
                  className="form-input"
                  value={rid}
                  onChange={(e) => setRid(e.target.value)}
                  placeholder="Enter restaurant ID (e.g., R12345678)"
                  style={{ fontSize: '1.125rem', padding: '1rem' }}
                  required
                />
                <p style={{ fontSize: '0.875rem', color: '#6B7280', marginTop: '0.5rem', marginBottom: 0 }}>
                  Ask your server for the restaurant ID or scan the QR code at your table
                </p>
              </div>

              <button
                type="submit"
                className="btn btn-primary w-full"
                style={{ fontSize: '1.125rem', padding: '1rem' }}
              >
                Browse Menu
              </button>
            </form>
          </div>
        </div>

        <div style={{ marginTop: '3rem', padding: '2rem', backgroundColor: '#F9FAFB', borderRadius: '12px' }}>
          <h3 style={{ color: '#1A2B4A', marginBottom: '1rem' }}>How it works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🔍</div>
              <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.5rem' }}>Find Restaurant</h4>
              <p style={{ fontSize: '0.875rem', color: '#6B7280' }}>
                Enter the restaurant ID provided by your server
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🍽️</div>
              <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.5rem' }}>Browse Menu</h4>
              <p style={{ fontSize: '0.875rem', color: '#6B7280' }}>
                View dishes, prices, and add items to your cart
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📱</div>
              <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.5rem' }}>Place Order</h4>
              <p style={{ fontSize: '0.875rem', color: '#6B7280' }}>
                Submit your order and track its status in real-time
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;