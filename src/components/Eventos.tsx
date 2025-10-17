import { useEffect, useState, ChangeEvent } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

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
}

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

function Lista() {
  const [publicaciones, setPublicaciones] = useState<Publicacion[]>([]);
  const [marcas, setMarcas] = useState<Marca[]>([]);
  const [vehiculos, setVehiculos] = useState<Vehiculo[]>([]);
  const [eventos, setEventos] = useState<Evento[]>([]); // Nuevo estado para eventos
  const [selectedMarca, setSelectedMarca] = useState<number | string>("");
  const [selectedVehiculo, setSelectedVehiculo] = useState<number | string>("");
  const [selectedEvento, setSelectedEvento] = useState<number | string>(""); // Nuevo estado para el evento seleccionado

  // Llamada al endpoint para obtener las publicaciones, marcas, vehículos y eventos
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://localhost:7254/api/Publicacions");
        const data = await response.json();
        setPublicaciones(data); // Actualizar las publicaciones

        const marcasResponse = await fetch("https://localhost:7254/api/Marcas");
        const marcasData = await marcasResponse.json();
        setMarcas(marcasData); // Actualizar las marcas

        const vehiculosResponse = await fetch("https://localhost:7254/api/Vehiculoes");
        const vehiculosData = await vehiculosResponse.json();
        setVehiculos(vehiculosData); // Actualizar los vehículos

        const eventosResponse = await fetch("https://localhost:7254/api/TipoEventoes");
        const eventosData = await eventosResponse.json();
        setEventos(eventosData); // Actualizar los eventos
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevenir el comportamiento predeterminado del formulario

    // Construir la URL con los parámetros de búsqueda
    const searchUrl = `https://localhost:7254/api/Publicacions/search?marca=${selectedMarca}&vehiculo=${selectedVehiculo}&evento=${selectedEvento}`;
    
    try {
      const response = await fetch(searchUrl);
      if (!response.ok) {
        throw new Error("Error al buscar publicaciones");
      }
      const data = await response.json();
      setPublicaciones(data); // Actualizar las publicaciones con los resultados de la búsqueda
    } catch (error) {
      console.error("Error fetching search results:", error);
    }
  };

  return (
    <>
      <Navbar />
      <div className="ml-10 mt-5">
        <form onSubmit={handleSearch}>
          <select
            value={selectedMarca}
            onChange={(e: ChangeEvent<HTMLSelectElement>) =>
              setSelectedMarca(e.target.value)
            }
            className="px-3 py-2 rounded bg-gray-700 text-black"
          >
            <option value="">Seleccione una Marca</option>
            {marcas.map((marca) => (
              <option key={marca.id} value={marca.id}>
                {marca.descripcion}
              </option>
            ))}
          </select>

          <select
            value={selectedVehiculo}
            onChange={(e: ChangeEvent<HTMLSelectElement>) =>
              setSelectedVehiculo(e.target.value)
            }
            className="px-3 py-2 rounded bg-gray-700 text-black"
          >
            <option value="">Seleccione un Vehículo</option>
            {vehiculos.map((vehiculo) => (
              <option key={vehiculo.id} value={vehiculo.id}>
                {vehiculo.descripcion}
              </option>
            ))}
          </select>

          <select
            value={selectedEvento}
            onChange={(e: ChangeEvent<HTMLSelectElement>) =>
              setSelectedEvento(e.target.value)
            }
            className="px-3 py-2 rounded bg-gray-700 text-black"
          >
            <option value="">Seleccione un Evento</option>
            {eventos.map((evento) => (
              <option key={evento.id} value={evento.id}>
                {evento.descripcion}
              </option>
            ))}
          </select>

          <button className="bg-red text-white px-8 py-2 rounded-full hover:bg-red-600 transition mb-10 mt-4 w-52 ml-5">
            Buscar
          </button>
        </form>
      </div>
      <div className="mr-4 ml-4 mt-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {publicaciones.map((publicacion) => {
          const marca = marcas.find((m) => m.id === publicacion.idmarca)?.descripcion || "Desconocida";
          const vehiculo = vehiculos.find((v) => v.id === publicacion.idvehiculo)?.descripcion || "Desconocido";

          return (
            <div key={publicacion.id} className="border rounded-lg overflow-hidden shadow-lg">
              <img
                src={publicacion.imgVehiculo}
                alt={publicacion.titulo}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 text-left" style={{ background: "#D9D9D9" }}>
                <h3 className="text-2xl font-bold text-red">{publicacion.precio} $us</h3>
                <p className="text-xl font-semibold">{marca} {publicacion.titulo}</p>
                <p className="font-semibold">{vehiculo}</p>
                <p className="font-semibold text-gray-600">Año: {publicacion.modelo}</p>
                <p className="font-semibold">Kilometraje: {publicacion.km} KM</p>
                <button className="bg-red text-white px-6 py-2  rounded-full hover:bg-red-600 transition mb-10 mt-4">
                  <a href="/detalles">Mas detalles</a>
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-40">
        <Footer />
      </div>
    </>
  );
}

export default Lista;
