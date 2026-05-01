import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [stats, setStats] = useState({
    todayOrders: 0,
    todayRevenue: 0,
    recentOrders: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/orders/stats/dashboard');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Pending': return 'status-pending';
      case 'Preparing': return 'status-preparing';
      case 'Ready': return 'status-ready';
      case 'Served': return 'status-served';
      default: return 'status-pending';
    }
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1>Dashboard</h1>
        <p style={{ color: '#6B7280' }}>Overview of your restaurant today</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 mb-6">
        <div className="card">
          <div className="card-body">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ 
                fontSize: '2rem',
                backgroundColor: '#DBEAFE',
                padding: '0.75rem',
                borderRadius: '12px'
              }}>
                📋
              </div>
              <div>
                <h3 style={{ fontSize: '2rem', fontWeight: '700', color: '#1A2B4A', marginBottom: '0.25rem' }}>
                  {stats.todayOrders}
                </h3>
                <p style={{ color: '#6B7280', fontSize: '0.875rem', margin: 0 }}>
                  Orders Today
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ 
                fontSize: '2rem',
                backgroundColor: '#D1FAE5',
                padding: '0.75rem',
                borderRadius: '12px'
              }}>
                💰
              </div>
              <div>
                <h3 style={{ fontSize: '2rem', fontWeight: '700', color: '#1A2B4A', marginBottom: '0.25rem' }}>
                  ${stats.todayRevenue.toFixed(2)}
                </h3>
                <p style={{ color: '#6B7280', fontSize: '0.875rem', margin: 0 }}>
                  Revenue Today
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ 
                fontSize: '2rem',
                backgroundColor: '#FEF3C7',
                padding: '0.75rem',
                borderRadius: '12px'
              }}>
                ⏱️
              </div>
              <div>
                <h3 style={{ fontSize: '2rem', fontWeight: '700', color: '#1A2B4A', marginBottom: '0.25rem' }}>
                  {stats.recentOrders.filter(order => order.status === 'Pending').length}
                </h3>
                <p style={{ color: '#6B7280', fontSize: '0.875rem', margin: 0 }}>
                  Pending Orders
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="card">
        <div className="card-header">
          <h3>Recent Orders</h3>
        </div>
        <div className="card-body">
          {stats.recentOrders.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📋</div>
              <p>No orders yet today</p>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                    <th style={{ textAlign: 'left', padding: '0.75rem', color: '#6B7280', fontWeight: '500' }}>
                      Order #
                    </th>
                    <th style={{ textAlign: 'left', padding: '0.75rem', color: '#6B7280', fontWeight: '500' }}>
                      Customer
                    </th>
                    <th style={{ textAlign: 'left', padding: '0.75rem', color: '#6B7280', fontWeight: '500' }}>
                      Amount
                    </th>
                    <th style={{ textAlign: 'left', padding: '0.75rem', color: '#6B7280', fontWeight: '500' }}>
                      Status
                    </th>
                    <th style={{ textAlign: 'left', padding: '0.75rem', color: '#6B7280', fontWeight: '500' }}>
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders.map((order) => (
                    <tr key={order._id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                      <td style={{ padding: '0.75rem', fontWeight: '500' }}>
                        {order.orderNumber}
                      </td>
                      <td style={{ padding: '0.75rem' }}>
                        {order.customerId?.name || order.customerName}
                      </td>
                      <td style={{ padding: '0.75rem', fontWeight: '500' }}>
                        ${order.totalAmount.toFixed(2)}
                      </td>
                      <td style={{ padding: '0.75rem' }}>
                        <span className={`status-badge ${getStatusBadgeClass(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td style={{ padding: '0.75rem', color: '#6B7280' }}>
                        {new Date(order.createdAt).toLocaleTimeString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;