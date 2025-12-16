import type { JSX } from 'react';
import { Navigate } from 'react-router-dom';

export function PrivateRoute({ children }: { children: JSX.Element }) {
  const isAuth = localStorage.getItem('isAuthenticated') === 'true';

  return isAuth ? children : <Navigate to="/" />;
}