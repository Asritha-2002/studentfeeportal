// ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const storedUser = localStorage.getItem('user');
  const storedCredentials = localStorage.getItem('credentials');

  if (!storedUser || !storedCredentials) {
    // Not logged in → redirect to login
    return <Navigate to="/login" replace />;
  }

  // Logged in → render the component
  return children;
};

export default ProtectedRoute;
