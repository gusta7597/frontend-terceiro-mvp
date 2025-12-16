import React from 'react';

// Interface para definir o formato do filme
export interface Movie {
  description: string;
  id: number;
  title: string;
  posterUrl: string;
  genre: string;
  rating: number;
}

interface MovieCardProps {
  movie: Movie;
  onClick: (id: number) => void;
}

export function MovieCard({ movie, onClick }: MovieCardProps) {
  return (
    <div 
      onClick={() => onClick(movie.id)}
      className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-transform duration-200 w-64"
    >
      <img 
        src={movie.posterUrl} 
        alt={movie.title} 
        className="w-full h-80 object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold text-lg mb-1 truncate" title={movie.title}>
          {movie.title}
        </h3>
        <p className="text-sm text-gray-500 mb-2">{movie.genre}</p>
        
        <div className="flex items-center justify-between mt-2">
          <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-bold">
            ★ {movie.rating}
          </span>
          <span className="text-blue-600 text-sm hover:underline">
            Ver detalhes
          </span>
        </div>
      </div>
    </div>
  );
}