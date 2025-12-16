import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './pages/Login';
import { CatalogPage } from './pages/Catalog';
import { MovieDetailsPage } from './pages/MovieDetails';
import { NotFoundPage } from './pages/NotFound';
import { PrivateRoute } from './service/PrivateRoute';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />

        <Route path="/catalog" element={<PrivateRoute><CatalogPage /></PrivateRoute>} />

        <Route path="/movie/:id" element={<PrivateRoute><MovieDetailsPage /></PrivateRoute>} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}