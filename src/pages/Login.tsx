import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

interface User {
  email: string;
  password: string;
  name: string;
}

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);

    try {
        const res = await fetch('/db.json');
        const data = await res.json();

        const found = data.users.find(
        (u: User) => u.email === email && u.password === password
        );

        if (found) {
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('user', JSON.stringify(found));
            navigate('/catalog');
        } else {
            alert('Email ou senha inválidos');
        }
    } catch (error) {
        console.error(error);
        alert('Erro ao fazer login');
    } finally {
        setLoading(false);
    }
    };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-6 text-center">Login CineCatalog</h1>
        <div className="flex flex-col gap-4">
          <Input placeholder="Email" onChange={(e) => setEmail(e.target.value)}/>
          <Input type="password" placeholder="Senha" onChange={(e) => setPassword(e.target.value)}/>
          <Button onClick={handleLogin} isLoading={loading}>
            Entrar
          </Button>
        </div>
      </div>
    </div>
  );
}