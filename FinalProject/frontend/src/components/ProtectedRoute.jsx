/**
 * ProtectedRoute Component.
 * A wrapper component for routes that require authentication.
 * If the user is not logged in, they are redirected to the login page.
 */
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Loader from './Loader.jsx';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Show a loader while checking authentication status
  if (loading) return <Loader />;
  
  // If no user is authenticated, redirect to login and remember the intended destination
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname, error: 'Please log in first.' }} />;
  }

  return children;
}

export default ProtectedRoute;