import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Billing = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateFilter, setDateFilter] = useState('today');

  useEffect(() => {
    fetchOrders();
  }, [dateFilter]);

  const fetchOrders = async () => {
    try {
      const params = { status: 'Served' };
      
      if (dateFilter === 'today') {
        params.date = new Date().toISOString().split('T')[0];
      }
      
      const response = await axios.get('/api/orders/restaurant', { params });
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAsPaid = async (orderId) => {
    try {
      await axios.patch(`/api/orders/${orderId}/paid`);
      fetchOrders();
    } catch (error) {
      console.error('Error marking as paid:', error);
    }
  };

  const totalRevenue = orders.filter(order => order.isPaid).reduce((sum, order) => sum + order.totalAmount, 0);
  const unpaidAmount = orders.filter(order => !order.isPaid).reduce((sum, order) => sum + order.totalAmount, 0);

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1>Billing & Revenue</h1>
        <p style={{ color: '#6B7280' }}>Track payments and revenue</p>
      </div>

      {/* Filter */}
      <div style={{ marginBottom: '2rem' }}>
        <select
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="form-select"
          style={{ maxWidth: '200px' }}
        >
          <option value="today">Today</option>
          <option value="all">All Time</option>
        </select>
      </div>

      {/* Revenue Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 mb-6">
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
                <h3 style={{ fontSize: '2rem', fontWeight: '700', color: '#10B981', marginBottom: '0.25rem' }}>
                  ${totalRevenue.toFixed(2)}
                </h3>
                <p style={{ color: '#6B7280', fontSize: '0.875rem', margin: 0 }}>
                  Total Paid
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
                ⏳
              </div>
              <div>
                <h3 style={{ fontSize: '2rem', fontWeight: '700', color: '#F59E0B', marginBottom: '0.25rem' }}>
                  ${unpaidAmount.toFixed(2)}
                </h3>
                <p style={{ color: '#6B7280', fontSize: '0.875rem', margin: 0 }}>
                  Pending Payment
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
                backgroundColor: '#DBEAFE',
                padding: '0.75rem',
                borderRadius: '12px'
              }}>
                📊
              </div>
              <div>
                <h3 style={{ fontSize: '2rem', fontWeight: '700', color: '#1A2B4A', marginBottom: '0.25rem' }}>
                  {orders.length}
                </h3>
                <p style={{ color: '#6B7280', fontSize: '0.875rem', margin: 0 }}>
                  Completed Orders
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="card">
        <div className="card-header">
          <h3>Completed Orders</h3>
        </div>
        <div className="card-body">
          {orders.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">💰</div>
              <p>No completed orders found</p>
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
                      Date
                    </th>
                    <th style={{ textAlign: 'left', padding: '0.75rem', color: '#6B7280', fontWeight: '500' }}>
                      Payment Status
                    </th>
                    <th style={{ textAlign: 'left', padding: '0.75rem', color: '#6B7280', fontWeight: '500' }}>
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id} style={{ borderBottom: '1px solid #F3F4F6' }}>
                      <td style={{ padding: '0.75rem', fontWeight: '500' }}>
                        {order.orderNumber}
                      </td>
                      <td style={{ padding: '0.75rem' }}>
                        <div>
                          <div>{order.customerId?.name || order.customerName}</div>
                          <div style={{ fontSize: '0.75rem', color: '#6B7280' }}>
                            {order.customerPhone}
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '0.75rem', fontWeight: '600', color: '#1A2B4A' }}>
                        ${order.totalAmount.toFixed(2)}
                      </td>
                      <td style={{ padding: '0.75rem', color: '#6B7280' }}>
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td style={{ padding: '0.75rem' }}>
                        {order.isPaid ? (
                          <span style={{ 
                            padding: '0.25rem 0.75rem', 
                            backgroundColor: '#D1FAE5', 
                            color: '#065F46', 
                            borderRadius: '9999px', 
                            fontSize: '0.75rem',
                            fontWeight: '500'
                          }}>
                            Paid
                          </span>
                        ) : (
                          <span style={{ 
                            padding: '0.25rem 0.75rem', 
                            backgroundColor: '#FEF3C7', 
                            color: '#92400E', 
                            borderRadius: '9999px', 
                            fontSize: '0.75rem',
                            fontWeight: '500'
                          }}>
                            Unpaid
                          </span>
                        )}
                      </td>
                      <td style={{ padding: '0.75rem' }}>
                        {!order.isPaid && (
                          <button
                            onClick={() => markAsPaid(order._id)}
                            className="btn btn-success btn-sm"
                          >
                            Mark as Paid
                          </button>
                        )}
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

export default Billing;