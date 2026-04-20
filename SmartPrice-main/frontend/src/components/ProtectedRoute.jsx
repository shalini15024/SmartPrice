import { Navigate } from 'react-router-dom';
import { isLoggedIn } from '../utils/auth';

export default function ProtectedRoute({ children }) {
  // If not logged in → redirect to /login
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }

  // If logged in → allow access to the wrapped page
  return children;
}
