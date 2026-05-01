import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LandingPage from './components/Landing/LandingPage';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import OwnerDashboard from './components/Owner/Dashboard';
import MenuManagement from './components/Owner/MenuManagement';
import OrderManagement from './components/Owner/OrderManagement';
import Billing from './components/Owner/Billing';
import CustomerHome from './components/Customer/Home';
import RestaurantMenu from './components/Customer/RestaurantMenu';
import OrderTracking from './components/Customer/OrderTracking';
import OwnerLayout from './components/Layout/OwnerLayout';
import CustomerLayout from './components/Layout/CustomerLayout';
import './components/Landing/LandingPage.css';
import './components/Auth/Auth.css';

function ProtectedRoute({ children, requiredRole }) {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to={user.role === 'owner' ? '/dashboard' : '/home'} />;
  }
  
  return children;
}

function AppRoutes() {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }
  
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={!user ? <Login /> : <Navigate to={user.role === 'owner' ? '/dashboard' : '/home'} />} />
      <Route path="/register" element={!user ? <Register /> : <Navigate to={user.role === 'owner' ? '/dashboard' : '/home'} />} />
      
      {/* Owner Routes */}
      <Route path="/dashboard" element={
        <ProtectedRoute requiredRole="owner">
          <OwnerLayout><OwnerDashboard /></OwnerLayout>
        </ProtectedRoute>
      } />
      <Route path="/menu" element={
        <ProtectedRoute requiredRole="owner">
          <OwnerLayout><MenuManagement /></OwnerLayout>
        </ProtectedRoute>
      } />
      <Route path="/orders" element={
        <ProtectedRoute requiredRole="owner">
          <OwnerLayout><OrderManagement /></OwnerLayout>
        </ProtectedRoute>
      } />
      <Route path="/billing" element={
        <ProtectedRoute requiredRole="owner">
          <OwnerLayout><Billing /></OwnerLayout>
        </ProtectedRoute>
      } />
      
      {/* Customer Routes */}
      <Route path="/home" element={
        <ProtectedRoute requiredRole="customer">
          <CustomerLayout><CustomerHome /></CustomerLayout>
        </ProtectedRoute>
      } />
      <Route path="/restaurant/:rid" element={
        <ProtectedRoute requiredRole="customer">
          <CustomerLayout><RestaurantMenu /></CustomerLayout>
        </ProtectedRoute>
      } />
      <Route path="/orders/track" element={
        <ProtectedRoute requiredRole="customer">
          <CustomerLayout><OrderTracking /></CustomerLayout>
        </ProtectedRoute>
      } />
      
      {/* Landing Page */}
      <Route path="/" element={
        user ? (
          <Navigate to={user.role === 'owner' ? '/dashboard' : '/home'} />
        ) : (
          <LandingPage />
        )
      } />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;