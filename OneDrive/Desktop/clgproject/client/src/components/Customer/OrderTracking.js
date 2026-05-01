import React, { useState, useEffect } from 'react';
import axios from 'axios';

const OrderTracking = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
    // Poll for updates every 30 seconds
    const interval = setInterval(fetchOrders, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get('/api/orders/customer');
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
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

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending': return '⏳';
      case 'Preparing': return '👨‍🍳';
      case 'Ready': return '✅';
      case 'Served': return '🍽️';
      default: return '⏳';
    }
  };

  const getStatusMessage = (status) => {
    switch (status) {
      case 'Pending': return 'Your order has been received and is waiting to be prepared.';
      case 'Preparing': return 'The kitchen is preparing your order.';
      case 'Ready': return 'Your order is ready for pickup!';
      case 'Served': return 'Your order has been served. Enjoy your meal!';
      default: return '';
    }
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1>My Orders</h1>
        <p style={{ color: '#6B7280' }}>Track your current and past orders</p>
      </div>

      {orders.length === 0 ? (
        <div className="card">
          <div className="card-body">
            <div className="empty-state">
              <div className="empty-state-icon">📋</div>
              <h3>No Orders Yet</h3>
              <p>You haven't placed any orders yet. Find a restaurant to get started!</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {orders.map((order) => (
            <div key={order._id} className="card">
              <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                  <div>
                    <h3 style={{ marginBottom: '0.5rem' }}>Order #{order.orderNumber}</h3>
                    <p style={{ color: '#6B7280', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                    <p style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1A2B4A' }}>
                      ${order.totalAmount.toFixed(2)}
                    </p>
                  </div>
                  
                  <span className={`status-badge ${getStatusBadgeClass(order.status)}`}>
                    {getStatusIcon(order.status)} {order.status}
                  </span>
                </div>

                {/* Status Message */}
                <div style={{ 
                  backgroundColor: '#F9FAFB', 
                  padding: '1rem', 
                  borderRadius: '8px', 
                  marginBottom: '1.5rem',
                  borderLeft: `4px solid ${
                    order.status === 'Pending' ? '#F59E0B' :
                    order.status === 'Preparing' ? '#3B82F6' :
                    order.status === 'Ready' ? '#10B981' : '#6B7280'
                  }`
                }}>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: '#374151' }}>
                    {getStatusMessage(order.status)}
                  </p>
                </div>

                {/* Order Items */}
                <div>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.75rem', color: '#6B7280' }}>
                    ORDER DETAILS
                  </h4>
                  <div style={{ backgroundColor: '#F9FAFB', padding: '1rem', borderRadius: '8px' }}>
                    {order.items.map((item, index) => (
                      <div key={index} style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between',
                        marginBottom: index < order.items.length - 1 ? '0.5rem' : 0
                      }}>
                        <span>{item.quantity}x {item.name}</span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Progress Bar for Active Orders */}
                {order.status !== 'Served' && (
                  <div style={{ marginTop: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      {['Pending', 'Preparing', 'Ready', 'Served'].map((status, index) => (
                        <div key={status} style={{ 
                          flex: 1, 
                          textAlign: 'center',
                          fontSize: '0.75rem',
                          color: ['Pending', 'Preparing', 'Ready'].indexOf(order.status) >= index ? '#1A2B4A' : '#9CA3AF'
                        }}>
                          {status}
                        </div>
                      ))}
                    </div>
                    <div style={{ 
                      height: '4px', 
                      backgroundColor: '#E5E7EB', 
                      borderRadius: '2px',
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        height: '100%',
                        backgroundColor: '#1A2B4A',
                        width: `${((['Pending', 'Preparing', 'Ready', 'Served'].indexOf(order.status) + 1) / 4) * 100}%`,
                        transition: 'width 0.3s ease'
                      }} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderTracking;