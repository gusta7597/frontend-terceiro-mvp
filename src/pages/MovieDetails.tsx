import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Header } from '../components/Header';
import type { Movie } from '../components/MovieCard';
import { Footer } from '../components/Footer';

export function MovieDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<Movie | null>(null);

  useEffect(() => {
    fetch('/db.json')
      .then(res => res.json())
      .then(data => {
        const found = data.movies.find((m: Movie) => m.id === Number(id));
        setMovie(found);
      });
  }, [id]);

  if (!movie) return <p className="text-center mt-10">Carregando filme...</p>;

  return (
    <>
      <Header />
      <div className="container mx-auto p-4 max-w-4xl">
        <Button variant="secondary" onClick={() => navigate('/catalog')} className="mb-4">
          Voltar
        </Button>
        <div className="flex flex-col md:flex-row gap-6">
          <img src={movie.posterUrl} alt={movie.title} className="w-64 rounded-lg shadow-lg" />
          <div>
            <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
              {movie.genre}
            </span>
            <p className="mt-4 text-gray-700">{movie.description}</p>
            <div className="mt-6">
              <p className="font-bold">Nota: {movie.rating}/5.0</p>
            </div>
          </div>
        </div>
      </div>
      <Footer></Footer>
    </>
  );
}