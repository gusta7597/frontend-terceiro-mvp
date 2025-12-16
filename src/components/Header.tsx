import React from 'react';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  title?: string;
  userName?: string;
}

export function Header({ title = "CineCatalog", userName }: HeaderProps) {
  const navigate = useNavigate();

  const onLogout = () =>{
    localStorage.setItem('isAuthenticated', 'false');
    localStorage.setItem('user', "");
    navigate('/');
  }
  return (
    <header className="bg-slate-900 text-white p-4 shadow-md flex justify-between items-center">
      <h1 className="text-xl font-bold tracking-wide text-blue-400">
        {title}
      </h1>
      
      <div className="flex items-center gap-4">
        {userName && <span className="text-sm text-gray-300">Olá, {userName}</span>}
        {onLogout && (
          <button 
            onClick={onLogout}
            className="text-sm text-red-400 hover:text-red-300 underline"
          >
            Sair
          </button>
        )}
      </div>
    </header>
  );
}