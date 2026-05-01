import React, { useState, useEffect } from 'react';
import axios from 'axios';

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchOrders();
  }, [filter]);

  const fetchOrders = async () => {
    try {
      const params = {};
      if (filter !== 'all') {
        params.status = filter;
      }
      
      const response = await axios.get('/api/orders/restaurant', { params });
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await axios.patch(`/api/orders/${orderId}/status`, { status: newStatus });
      fetchOrders();
    } catch (error) {
      console.error('Error updating order status:', error);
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

  const getNextStatus = (currentStatus) => {
    switch (currentStatus) {
      case 'Pending': return 'Preparing';
      case 'Preparing': return 'Ready';
      case 'Ready': return 'Served';
      default: return null;
    }
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1>Order Management</h1>
        <p style={{ color: '#6B7280' }}>Track and manage incoming orders</p>
      </div>

      {/* Filter Tabs */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid #E5E7EB' }}>
          {['all', 'Pending', 'Preparing', 'Ready', 'Served'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              style={{
                padding: '0.75rem 1rem',
                backgroundColor: 'transparent',
                border: 'none',
                borderBottom: filter === status ? '2px solid #1A2B4A' : '2px solid transparent',
                color: filter === status ? '#1A2B4A' : '#6B7280',
                fontWeight: filter === status ? '600' : '400',
                cursor: 'pointer',
                textTransform: 'capitalize'
              }}
            >
              {status === 'all' ? 'All Orders' : status}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      {orders.length === 0 ? (
        <div className="card">
          <div className="card-body">
            <div className="empty-state">
              <div className="empty-state-icon">📋</div>
              <p>No orders found</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {orders.map((order) => (
            <div key={order._id} className="card">
              <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div>
                    <h3 style={{ marginBottom: '0.25rem' }}>Order #{order.orderNumber}</h3>
                    <p style={{ color: '#6B7280', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                      {order.customerId?.name || order.customerName} • {order.customerPhone}
                    </p>
                    <p style={{ color: '#6B7280', fontSize: '0.875rem' }}>
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                  </div>
                  
                  <div style={{ textAlign: 'right' }}>
                    <span className={`status-badge ${getStatusBadgeClass(order.status)}`}>
                      {order.status}
                    </span>
                    <p style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1A2B4A', marginTop: '0.5rem' }}>
                      ${order.totalAmount.toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Order Items */}
                <div style={{ marginBottom: '1rem' }}>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem', color: '#6B7280' }}>
                    ITEMS ORDERED
                  </h4>
                  <div style={{ backgroundColor: '#F9FAFB', padding: '1rem', borderRadius: '8px' }}>
                    {order.items.map((item, index) => (
                      <div key={index} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: index < order.items.length - 1 ? '0.5rem' : 0 }}>
                        <span>{item.quantity}x {item.name}</span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                  {getNextStatus(order.status) && (
                    <button
                      onClick={() => updateOrderStatus(order._id, getNextStatus(order.status))}
                      className="btn btn-primary btn-sm"
                    >
                      Mark as {getNextStatus(order.status)}
                    </button>
                  )}
                  
                  {order.status === 'Served' && !order.isPaid && (
                    <button
                      onClick={() => axios.patch(`/api/orders/${order._id}/paid`).then(() => fetchOrders())}
                      className="btn btn-success btn-sm"
                    >
                      Mark as Paid
                    </button>
                  )}
                  
                  {order.isPaid && (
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
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderManagement;