import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Input } from '../components/Input';
import { MovieCard, type Movie } from '../components/MovieCard';
import { Footer } from '../components/Footer';

export function CatalogPage() {
  const navigate = useNavigate();
  
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setTimeout(() => {
      fetch('/db.json')
        .then((response) => response.json())
        .then((data) => {
          setMovies(data.movies);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Erro ao carregar filmes:", error);
          setLoading(false);
        });
    }, 1000);
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header 
      />

      <main className="container mx-auto px-4 py-8 flex-1">
        
        <div className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <h2 className="text-2xl font-bold text-gray-800">Filmes em Destaque</h2>
          
          <div className="w-full md:w-1/3">

            <Input 
              placeholder="Buscar filme pelo título..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            <span className="ml-3 text-gray-600 font-medium">Carregando catálogo...</span>
          </div>
        ) : (
          <>
            {filteredMovies.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-xl text-gray-500">Nenhum filme encontrado para "{searchTerm}"</p>
                <button 
                  onClick={() => setSearchTerm('')}
                  className="mt-4 text-blue-600 hover:underline"
                >
                  Limpar busca
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
                {filteredMovies.map((movie) => (
                  <MovieCard 
                    key={movie.id} 
                    movie={movie} 
                    onClick={(id) => navigate(`/movie/${id}`)}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>
        <Footer></Footer>
    </div>
  );
}