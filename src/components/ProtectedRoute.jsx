import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div style={{padding:'100px', textAlign:'center', color:'var(--text-tertiary)'}}>Loading secure area...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && user.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  // Force onboarding if profile is incomplete
  if (user.profile_completed === false && location.pathname !== '/profile') {
    return <Navigate to="/profile" replace />;
  }

  return children;
}
