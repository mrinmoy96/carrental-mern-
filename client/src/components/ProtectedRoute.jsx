import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

/**
 * ProtectedRoute
 * @param {string}  role        - 'agency' | 'customer' — required role
 * @param {string}  redirectTo  - where to redirect if not authorised
 */
export default function ProtectedRoute({ children, role, redirectTo = '/login' }) {
  const { isLoggedIn, role: userRole, loading } = useAuth();

  if (loading) {
    return (
      <div className="spinner-wrap">
        <div className="spinner" />
      </div>
    );
  }

  if (!isLoggedIn) return <Navigate to={redirectTo} replace />;
  if (role && userRole !== role) return <Navigate to="/" replace />;

  return children;
}
