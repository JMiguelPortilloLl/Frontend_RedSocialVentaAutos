import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Registro: React.FC = () => {
    const [Nombre, setNombre] = useState('');
    const [Correo, setEmail] = useState('');
    const [Password, setPassword] = useState('');
    const [Imagen, setAvatarUrl] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const manejarEnvio = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!Nombre || !Correo || !Password || !Imagen) {
            setError('Por favor, llena todos los campos.');
            return;
        }

        try {
            // Construimos la URL con los parámetros de consulta para el registro
            const url = `https://localhost:7254/api/Usuarios/create?nombre=${Nombre}&correo=${Correo}&password=${Password}&img=${Imagen}`;

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error('Datos incorrectos');
            }

            // Limpiamos los campos del formulario tras el registro exitoso
            setNombre('');
            setEmail('');
            setPassword('');
            setAvatarUrl('');

            // Redirige a la página principal después del registro exitoso
            navigate('/login');
        } catch (err) {
            setError('Error al registrarse. Verifica los datos proporcionados.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen" style={{ backgroundImage: "url('imagen.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="flex flex-col items-center justify-center min-h-screen bg-transparent">
            <h1 className="text-4xl font-bold mb-4 text-white">Registro</h1>
            <form onSubmit={manejarEnvio} className="bg-transparent shadow-md rounded px-8 py-6 w-80">
                <input
                    type="text"
                    placeholder="Nombre"
                    value={Nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    className="border border-gray-300 p-2 mb-4 w-full rounded transition-transform transform focus:scale-105 focus:outline-none"
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={Correo}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border border-gray-300 p-2 mb-4 w-full rounded transition-transform transform focus:scale-105 focus:outline-none"
                />
                <input
                    type="password"
                    placeholder="Contraseña"
                    value={Password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border border-gray-300 p-2 mb-4 w-full rounded transition-transform transform focus:scale-105 focus:outline-none"
                />
                <input
                    type="text"
                    placeholder="URL del avatar"
                    value={Imagen}
                    onChange={(e) => setAvatarUrl(e.target.value)}
                    className="border border-gray-300 p-2 mb-4 w-full rounded transition-transform transform focus:scale-105 focus:outline-none"
                />
                <button type="submit" className="bg-red text-white p-2 rounded hover:bg-gray-700 w-full transition-colors">
                    Registrar
                </button>
                {error && <p className="text-red-500 mt-4 text-white">{error}</p>}
            </form>
            <button onClick={() => navigate('/login')} className="mt-4 bg-gray-300 text-white p-2 rounded hover:bg-gray-400 transition-colors">
                Regresar a Inicio de Sesión
            </button>
        </div>
        </div>
    );
};

export default Registro;
