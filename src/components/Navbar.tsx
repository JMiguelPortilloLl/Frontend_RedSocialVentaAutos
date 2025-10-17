import { LuSearchCheck } from "react-icons/lu";
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CgProfile } from "react-icons/cg";
function Navbar() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();

    // Comprobar si el usuario está autenticado al montar el componente
    useEffect(() => {
        const userId = localStorage.getItem('userId');
        if (userId) {
            setIsAuthenticated(true);
        }
    }, []);

    // Manejar cierre de sesión
    const handleLogout = () => {
        localStorage.removeItem('userId');
        localStorage.removeItem('userName');
        setIsAuthenticated(false);
        navigate('/');  // Redirigir a Home tras cerrar sesión
    };

    return (
        <>
            <div className="bg-black font-serif text-white">
                <ul className="flex items-center gap-10 p-2">
                    <li><img src="logo.png" className="h-20 w-20" /></li>
                    <li className="ml-6"><a href="/">Inicio</a></li>
                    <li><a href="/lista">Lista de Moviles</a></li>
                
                    <li><a href="/eventos">Eventos</a></li>

                    <li className="flex items-center ml-auto">
                        <input type="text" placeholder="Buscador" className="text-black px-5 py-1 rounded" />
                        <LuSearchCheck className="ml-1" style={{ width: "30px", height: "30px" }} />
                    </li>
                    {isAuthenticated ? (
                        <>
                            <li><a href="/perfil"><CgProfile style={{ width: "40px", height: "40px"}}/></a></li>
                            <li className="-ml-5"><button onClick={handleLogout}>Cerrar Sesión</button></li>
                        </>
                    ) : (
                        <li className="ml-1"><a href="/login">Iniciar Sesion/Registrarse</a></li>
                    )}
                </ul>
            </div>
        </>
    );
}

export default Navbar;
