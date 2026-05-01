import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const RestaurantMenu = () => {
  const { rid } = useParams();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);
  const [menu, setMenu] = useState({});
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCart, setShowCart] = useState(false);
  const [ordering, setOrdering] = useState(false);

  useEffect(() => {
    fetchRestaurant();
  }, [rid]);

  const fetchRestaurant = async () => {
    try {
      const response = await axios.get(`/api/restaurants/${rid}`);
      setRestaurant(response.data.restaurant);
      setMenu(response.data.menu);
    } catch (error) {
      setError('Restaurant not found or unavailable');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem._id === item._id);
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem._id === item._id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity === 0) {
      setCart(cart.filter(item => item._id !== itemId));
    } else {
      setCart(cart.map(item =>
        item._id === itemId ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const getTotalAmount = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const placeOrder = async () => {
    if (cart.length === 0) return;

    setOrdering(true);
    try {
      const orderData = {
        restaurantId: rid,
        items: cart.map(item => ({
          menuItemId: item._id,
          quantity: item.quantity
        }))
      };

      await axios.post('/api/orders', orderData);
      setCart([]);
      setShowCart(false);
      navigate('/orders/track');
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order. Please try again.');
    } finally {
      setOrdering(false);
    }
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  if (error) {
    return (
      <div className="container" style={{ paddingTop: '4rem' }}>
        <div className="card">
          <div className="card-body">
            <div className="empty-state">
              <div className="empty-state-icon">🏪</div>
              <h3>Restaurant Not Found</h3>
              <p>{error}</p>
              <button onClick={() => navigate('/home')} className="btn btn-primary">
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Restaurant Header */}
      <div style={{ backgroundColor: '#1A2B4A', color: 'white', padding: '2rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ color: 'white', marginBottom: '0.5rem' }}>{restaurant.name}</h1>
              <p style={{ color: '#94A3B8', marginBottom: 0 }}>
                Restaurant ID: {restaurant.rid}
              </p>
            </div>
            
            {cart.length > 0 && (
              <button
                onClick={() => setShowCart(true)}
                className="btn"
                style={{ backgroundColor: '#F5A623', color: 'white' }}
              >
                View Cart ({cart.length} items)
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
        {Object.keys(menu).length === 0 ? (
          <div className="card">
            <div className="card-body">
              <div className="empty-state">
                <div className="empty-state-icon">🍽️</div>
                <p>No menu items available at this time</p>
              </div>
            </div>
          </div>
        ) : (
          Object.entries(menu).map(([category, items]) => (
            <div key={category} style={{ marginBottom: '3rem' }}>
              <h2 style={{ marginBottom: '1.5rem', color: '#1A2B4A' }}>{category}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map((item) => (
                  <div key={item._id} className="card">
                    <div className="card-body">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                        <div style={{ flex: 1 }}>
                          <h3 style={{ marginBottom: '0.5rem' }}>{item.name}</h3>
                          {item.description && (
                            <p style={{ fontSize: '0.875rem', color: '#6B7280', marginBottom: '0.75rem' }}>
                              {item.description}
                            </p>
                          )}
                          <p style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1A2B4A' }}>
                            ${item.price.toFixed(2)}
                          </p>
                        </div>
                        
                        <button
                          onClick={() => addToCart(item)}
                          className="btn btn-primary btn-sm"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Cart Modal */}
      {showCart && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '1rem'
        }}>
          <div className="card" style={{ width: '100%', maxWidth: '500px', maxHeight: '80vh', overflow: 'auto' }}>
            <div className="card-header">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>Your Order</h3>
                <button
                  onClick={() => setShowCart(false)}
                  style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}
                >
                  ×
                </button>
              </div>
            </div>
            <div className="card-body">
              {cart.length === 0 ? (
                <p>Your cart is empty</p>
              ) : (
                <>
                  {cart.map((item) => (
                    <div key={item._id} style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      padding: '1rem 0',
                      borderBottom: '1px solid #E5E7EB'
                    }}>
                      <div style={{ flex: 1 }}>
                        <h4 style={{ marginBottom: '0.25rem' }}>{item.name}</h4>
                        <p style={{ color: '#6B7280', fontSize: '0.875rem' }}>
                          ${item.price.toFixed(2)} each
                        </p>
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <button
                          onClick={() => updateQuantity(item._id, item.quantity - 1)}
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            border: '1px solid #E5E7EB',
                            backgroundColor: 'white',
                            cursor: 'pointer'
                          }}
                        >
                          -
                        </button>
                        <span style={{ minWidth: '2rem', textAlign: 'center' }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item._id, item.quantity + 1)}
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            border: '1px solid #E5E7EB',
                            backgroundColor: 'white',
                            cursor: 'pointer'
                          }}
                        >
                          +
                        </button>
                      </div>
                      
                      <div style={{ minWidth: '4rem', textAlign: 'right', fontWeight: '600' }}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                  
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    paddingTop: '1rem',
                    fontSize: '1.25rem',
                    fontWeight: '600'
                  }}>
                    <span>Total:</span>
                    <span>${getTotalAmount().toFixed(2)}</span>
                  </div>
                  
                  <button
                    onClick={placeOrder}
                    disabled={ordering}
                    className="btn btn-primary w-full"
                    style={{ marginTop: '1.5rem' }}
                  >
                    {ordering ? 'Placing Order...' : 'Place Order'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RestaurantMenu;