import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext';

const ProtectedRoute = () => {
  const { user } = useAuth();
  // Nếu chưa login -> Đá về trang chủ (Login)
  if (!user) return <Navigate to="/" replace />;
  return <Outlet />;
};

export default ProtectedRoute;