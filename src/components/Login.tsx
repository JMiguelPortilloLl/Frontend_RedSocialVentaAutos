import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const manejarEnvio = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!email || !password) {
            setError('Por favor, completa todos los campos.');
            return;
        }

        try {
            const url = `https://localhost:7254/api/Usuarios/Login?correo=${email}&password=${password}`;

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Credenciales incorrectas');
            }

            // Parseamos la respuesta
            const data = await response.json();
            console.log(data); // Agrega este log para inspeccionar la respuesta

            // Guardamos los datos del usuario en localStorage
            localStorage.setItem('userId', data.id); // Asegúrate de que 'id' exista en la respuesta
            localStorage.setItem('userName', data.nombre); // Asegúrate de que 'nombre' exista en la respuesta

            // Limpiamos los campos de email y password
            setEmail('');
            setPassword('');

            // Redirigimos a la página principal o home después del login exitoso
            navigate('/');
        } catch (err) {
            const errorMessage = (err as Error).message || 'Error al iniciar sesión. Verifica tus credenciales.';
            setError(errorMessage);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen" style={{ backgroundImage: "url('imagen.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <div className="flex flex-col items-center justify-center min-h-screen bg-transparent">
                <h1 className="text-3xl font-bold mb-4 text-white">INICIO DE SESIÓN</h1>
                <form onSubmit={manejarEnvio} className="shadow-md rounded px-8 py-6 w-80 bg-transparent">
                    <input
                        type="email"
                        placeholder="Correo electrónico"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="border border-gray-300 p-2 mb-4 w-full rounded transition-transform transform focus:scale-105 focus:outline-none"
                    />
                    <input
                        type="password"
                        placeholder="Contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="border border-gray-300 p-2 mb-4 w-full rounded transition-transform transform focus:scale-105 focus:outline-none"
                    />
                    <button type="submit" className="bg-red text-white p-2 rounded hover:bg-gray-700 w-full transition-colors">
                        Iniciar Sesión
                    </button>
                    {error && <p className="text-white mt-4">{error}</p>}
                </form>
                <p className="mt-4 text-white">
                    ¿No tienes cuenta? <Link to="/registro" className="text-white hover:underline">Regístrate aquí</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
