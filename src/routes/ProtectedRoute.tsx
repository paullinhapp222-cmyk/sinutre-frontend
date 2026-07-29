import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { getToken, setToken } from '@/lib/api';

function consumeTokenFromUrl(): string | null {
  const params = new URLSearchParams(window.location.search);
  const token = params.get('token');

  if (!token) return null;

  setToken(token);
  window.history.replaceState({}, '', window.location.pathname);

  return token;
}

export function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { loading } = useAuth();

  consumeTokenFromUrl();

  const token = getToken();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (loading) {
    return <div>Carregando...</div>;
  }

  return <>{children}</>;
}