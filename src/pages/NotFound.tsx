import { useLocation, Link } from 'react-router-dom';

export function NotFoundPage() {
  const location = useLocation();
  
  return (
    <div className="h-screen flex flex-col items-center justify-center text-center p-4">
      <h1 className="text-4xl font-bold text-red-500 mb-4">404</h1>
      <p className="text-xl text-gray-700 mb-6">
        Ops! A página <strong>{location.pathname}</strong> não existe.
      </p>
      <Link to="/catalog" className="text-blue-600 hover:underline">
        Voltar para a página inicial
      </Link>
    </div>
  );
}