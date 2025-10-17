import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import Navbar from "./Navbar";
interface Marca {
    id: number;
    descripcion: string;
}

interface Vehiculo {
    id: number;
    descripcion: string;
}
interface Evento {
    id: number;
    descripcion: string;
}

interface Publicacion {
    id: number;
    titulo: string;
    modelo: string;
    km: string;
    precio: string;
    imgVehiculo: string;
    idusuario: number;
    idmarca: number;
    idvehiculo: number;
    tipoVehiculo?: string; // Agregar tipoVehiculo para mostrar
}

function Perfil() {
    const [activeSection, setActiveSection] = useState<string>(''); // Estado para manejar la sección activa
    const [marcas, setMarcas] = useState<Marca[]>([]);
    const [vehiculos, setVehiculos] = useState<Vehiculo[]>([]);
    const [eventos, setEventos] = useState<Evento[]>([]);
    const [publicaciones, setPublicaciones] = useState<Publicacion[]>([]); // Estado para las publicaciones
    const [titulo, setTitulo] = useState<string>('');
    const [modelo, setModelo] = useState<string>('');
    const [km, setKm] = useState<string>('');
    const [precio, setPrecio] = useState<string>('');
    const [img, setImg] = useState<string>('');
    const [selectedMarca, setSelectedMarca] = useState<number | string>('');
    const [selectedVehiculo, setSelectedVehiculo] = useState<number | string>('');
    const [selectedEventos, setSelectedEventos] = useState<{ [key: number]: number | string }>({});

    const [usuario, setUsuario] = useState<{ nombre: string; correo: string; password:string;  imagen: string;} | null>(null); // Para almacenar información del usuario

    // Cargar marcas y vehículos desde el backend al iniciar
    useEffect(() => {
        const fetchMarcas = async () => {
            const response = await fetch('https://localhost:7254/api/Marcas');
            const data: Marca[] = await response.json();
            setMarcas(data);
        };
        
        const fetchVehiculos = async () => {
            const response = await fetch('https://localhost:7254/api/Vehiculoes');
            const data: Vehiculo[] = await response.json();
            setVehiculos(data);
        };
                
        const fetchEventos = async () => {
            const response = await fetch('https://localhost:7254/api/TipoEventoes');
            const data: Evento[] = await response.json();
            setEventos(data);
        };

        const fetchUsuario = async () => {
            const userId = localStorage.getItem('userId') || '9';
            if (userId) {
                const response = await fetch(`https://localhost:7254/api/Usuarios/${userId}`);
                const data = await response.json();
                console.log(data); // Verifica la respuesta aquí
                setUsuario({ nombre: data.nombre, correo: data.correo, password:data.password ,imagen: data.imagen});
            }
        };
        fetchMarcas();
        fetchVehiculos();
        fetchEventos();
        fetchUsuario();
    }, []);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const userId = localStorage.getItem('userId');
    
        const queryParams = new URLSearchParams({
            titulo,
            modelo,
            km,
            precio,
            img,
            idusuario: userId ? userId : '1',  // Enviar como cadena
            marca: selectedMarca.toString(),  // Convertir a cadena
            vehiculo: selectedVehiculo.toString(),  // Convertir a cadena
        }).toString();
    
        const response = await fetch(`https://localhost:7254/api/Publicacions/create?${queryParams}`, {
            method: 'POST',
        });
    
        if (response.ok) {
            // Reiniciar el formulario
            setTitulo('');
            setModelo('');
            setKm('');
            setPrecio('');
            setImg('');
            setSelectedMarca('');
            setSelectedVehiculo('');
        } else {
            const errorData = await response.json();
            console.error('Error al crear la publicación', errorData.errors);
        }
    };
    

    const fetchPublicaciones = async () => {
        const userId = localStorage.getItem('userId') || '1';
    
    if (!userId) {
        console.error('No se encontró el ID del usuario en el localStorage.');
        return;
    }

    try {
        const response = await fetch(`https://localhost:7254/api/Usuarios/PublicacionesUsuario?id_persona=${userId}`);
        
        if (!response.ok) {
            throw new Error(`Error en la respuesta del servidor: ${response.status} ${response.statusText}`);
        }

        const data: Publicacion[] = await response.json();
        setPublicaciones(data);
        
        if (data.length === 0) {
            console.log('No se encontraron publicaciones para el usuario.');
        }
        
    } catch (error) {
        console.error('Error al obtener las publicaciones:', error);
    }
        if (userId) {
            const response = await fetch(`https://localhost:7254/api/Usuarios/PublicacionesUsuario?id_persona=${userId}`);
            const data: Publicacion[] = await response.json();

            // Obtener el tipo de vehículo para cada publicación
            const publicacionesConTipo = await Promise.all(data.map(async (publicacion) => {
                const vehiculoResponse = await fetch(`https://localhost:7254/api/Vehiculos/${publicacion.idvehiculo}`);
                const vehiculoData: Vehiculo = await vehiculoResponse.json();
                return { ...publicacion, tipoVehiculo: vehiculoData.descripcion };
            }));

            setPublicaciones(publicacionesConTipo);
        }
    };

       
    const handleAddToFavorites = async (idPublicacion: number, idEvento: string | number) => {
        if (!idEvento) {
            console.error("No se ha seleccionado un evento.");
            return;
        }
    
        try {
            const response = await fetch(`https://localhost:7254/api/Eventoes?idevento=${idEvento}&idpublicacion=${idPublicacion}`, {
                method: 'POST',
            });
    
            if (response.ok) {
                console.log(`Publicación ${idPublicacion} agregada al evento ${idEvento}`);
            } else {
                const errorData = await response.json();
                console.error('Error al agregar el evento', errorData);
            }
        } catch (error) {
            console.error('Error en la solicitud para agregar el evento:', error);
        }
    };
    
    const handleDelete = (id) => {
        fetch(`https://localhost:7110/api/Publicacions/Eliminar${id}`, {
          method: "DELETE",
        })
          .then(() => {
            setPublicaciones((prevData) => prevData.filter((item) => item.id !== id));
          })
          .catch((error) => console.error("Error:", error));
      };
    

    useEffect(() => {
        if (activeSection === 'misPublicaciones') {
            fetchPublicaciones(); // Llamar a la función al seleccionar la sección
        }
    }, [activeSection]); // Ejecutar nuevamente al cambiar de sección


    const handleInputChange = async (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        
        setUsuario((prevUsuario) => {
            if (prevUsuario) {
                return { ...prevUsuario, [name]: value };
            }
            return prevUsuario;
        });
    };
    
    const handleSubmitConfig = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        if (!usuario) return;
    
        const { nombre, correo,password, imagen } = usuario;
        const userId = localStorage.getItem('userId') || '9';  // Aquí utilizas el ID de ejemplo 7 o puedes obtenerlo dinámicamente
    
        const url = `https://localhost:7254/api/Usuarios/Actualizar?id=${userId}&nombre=${nombre}&correo=${correo}&password=${password}&imagen=${imagen}`;
    
        try {
            const response = await fetch(url, {
                method: 'PUT',
            });
    
            if (response.ok) {
                console.log('Usuario actualizado correctamente');
            } else {
                console.error('Error al actualizar el usuario');
            }
        } catch (error) {
            console.error('Error en la solicitud de actualización:', error);
        }
    };
    
    return (
        <>
            <Navbar/>
            {usuario && (
            <div className="bg-black text-center p-4">
                <img src={usuario.imagen} alt={usuario.nombre} className="w-80 h-80 rounded-full mx-auto" />
                <span className="text-white block mt-2 text-lg font-bold">Usuario: {usuario.nombre}</span>
                <span className="text-white block mt-2 text-lg font-bold">Correo: {usuario.correo}</span>

            </div>
            )}

            {/* Contenedor para la barra de navegación secundaria y el contenido */}
            <div className=" text-white mt-2 p-4">
                {/* Barra de navegación secundaria */}
                <div className="flex justify-around border-gray-700 pb-2">
                    <button onClick={() => setActiveSection('publicar')} className="bg-black text-white px-8 py-2 rounded-full hover:bg-red-600 transition mb-10 mt-1 w-52 ">PUBLICAR</button>
                  
                    <button onClick={() => setActiveSection('misPublicaciones')} className="bg-black text-white px-8 py-2 rounded-full hover:bg-red-600 transition mb-10 mt-1 w-52 ">MIS PUBLICACIONES</button>
                    <button  onClick={() => setActiveSection('configuracion')} className="bg-black text-white px-8 py-2 rounded-full hover:bg-red-600 transition mb-10 mt-1 w-52 ">Configuracion</button>
              
                </div>
        </div>
                {/* Contenido debajo de la barra de navegación secundaria */}
                <div className="mt-4 p-4 bg-gray-900 rounded">
                    {activeSection === 'publicar' && (
                        <div>
                            <h2 className="text-lg font-bold">Formulario de Publicación</h2>
                            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                                <input
                                    type="text"
                                    placeholder="Título"
                                    value={titulo}
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setTitulo(e.target.value)}
                                    className="px-3 py-2 rounded bg-gray-700 text-black"
                                />
                                <input
                                    type="text"
                                    placeholder="Modelo"
                                    value={modelo}
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setModelo(e.target.value)}
                                    className="px-3 py-2 rounded bg-gray-700 text-black"
                                />
                                <input
                                    type="text"
                                    placeholder="Kilómetros"
                                    value={km}
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setKm(e.target.value)}
                                    className="px-3 py-2 rounded bg-gray-700 text-black"
                                />
                                <input
                                    type="text"
                                    placeholder="Precio"
                                    value={precio}
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setPrecio(e.target.value)}
                                    className="px-3 py-2 rounded bg-gray-700 text-black"
                                />
                                <input
                                    type="text"
                                    placeholder="Imagen URL"
                                    value={img}
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setImg(e.target.value)}
                                    className="px-3 py-2 rounded bg-gray-700 text-black"
                                />
                                <select 
                                    value={selectedMarca} 
                                    onChange={(e: ChangeEvent<HTMLSelectElement>) => setSelectedMarca(e.target.value)} 
                                    className="px-3 py-2 rounded bg-gray-700 text-black">
                                    <option value="">Seleccione una Marca</option>
                                    {marcas.map((marca) => (
                                        <option key={marca.id} value={marca.id}>{marca.descripcion}</option>
                                    ))}
                                </select>
                                <select 
                                    value={selectedVehiculo} 
                                    onChange={(e: ChangeEvent<HTMLSelectElement>) => setSelectedVehiculo(e.target.value)} 
                                    className="px-3 py-2 rounded bg-gray-700 text-black">
                                    <option value="">Seleccione un Vehículo</option>
                                    {vehiculos.map((vehiculo) => (
                                        <option key={vehiculo.id} value={vehiculo.id}>{vehiculo.descripcion}</option>
                                    ))}
                                </select>
                                <button type="submit" className="bg-black hover:bg-blue-700 text-white py-2 rounded">Crear Publicación</button>
                            </form>
                        </div>
                    )}
{activeSection === 'misPublicaciones' && (
    <div className="mr-4 ml-4 mt-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {publicaciones.map((pub) => (
            <div key={pub.id} className="border rounded-lg overflow-hidden shadow-lg">
                <img
                    src={pub.imgVehiculo}
                    alt={pub.titulo}
                    className="w-full h-48 object-cover"
                />
                <div className="p-4 text-left" style={{ background: "#D9D9D9" }}>
                    <h3 className="text-2xl font-bold text-red">{pub.precio} $us</h3>
                    <p className="text-xl font-semibold">{pub.titulo}</p>
                    <p className="font-semibold text-gray-600">Año: {pub.modelo}</p>
                    <p className="font-semibold">Kilometraje: {pub.km} KM</p>

                    <select 
                        value={selectedEventos[pub.id] || ""} 
                        onChange={(e: ChangeEvent<HTMLSelectElement>) => setSelectedEventos({ ...selectedEventos, [pub.id]: e.target.value })} 
                        className="px-3 py-2 rounded bg-gray-700 text-black">
                        <option value="">Seleccione un Evento</option>
                        {eventos.map((e) => (
                            <option key={e.id} value={e.id}>{e.descripcion}</option>
                        ))}
                    </select>

                    <button
    onClick={() => handleAddToFavorites(pub.id, selectedEventos[pub.id])}
    className="bg-red text-white px-6 py-2 rounded-full hover:bg-red-600 transition mb-10 mt-4">
    Agregar
</button>
                </div>
            </div>
        ))}
    </div>
)}

{activeSection === 'configuracion' && usuario && (
    <div>
        <h2 className="text-lg font-bold">Configuración de Perfil</h2>
        <form onSubmit={handleSubmitConfig} className="flex flex-col gap-4">
            <input
                type="text"
                name="nombre"
                placeholder="Nombre"
                value={usuario.nombre}
                onChange={handleInputChange}
                className="px-3 py-2 rounded bg-gray-700 text-black"
            />
            <input
                type="email"
                name="correo"
                placeholder="Correo"
                value={usuario.correo}
                onChange={handleInputChange}
                className="px-3 py-2 rounded bg-gray-700 text-black"
            />
             <input
                type="text"
                name="password"
                placeholder="password"
                value={usuario.password}
                onChange={handleInputChange}
                className="px-3 py-2 rounded bg-gray-700 text-black"
            />
            <input
                type="text"
                name="imagen"
                placeholder="URL de la Foto"
                value={usuario.imagen}
                onChange={handleInputChange}
                className="px-3 py-2 rounded bg-gray-700 text-black"
            />
                 
            <button type="submit" className="bg-black hover:bg-blue-600 text-white py-2 px-4 rounded">
                Guardar Cambios
            </button>
        </form>
    </div>
)}

                    {/* Puedes agregar más secciones aquí, como 'favoritos' */}
                </div>

        </>
    );
}

export default Perfil;
