import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

function ProtectedRoute({ children }) {
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      toast.error('Please sign up to continue', { id: 'auth-required' });
    }
  }, [user]);

  if (!user) {
    return <Navigate to="/signup" replace />;
  }

  return children;
}

export default ProtectedRoute;