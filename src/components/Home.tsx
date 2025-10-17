import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { CiCalendar } from "react-icons/ci";
import { IoCarSport } from "react-icons/io5";
import { IoPersonCircleOutline } from "react-icons/io5";

// Definir la interfaz según el modelo de la API
interface Marca {
  id: number;
  descripcion: string;
}
interface Vehiculo {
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
}

const Home: React.FC = () => {
  const [publicaciones, setPublicaciones] = useState<Publicacion[]>([]);
  const [marcas, setMarcas] = useState<Marca[]>([]);
  const [vehiculos, setVehiculos] = useState<Vehiculo[]>([]);

  // Llamada al endpoint para obtener las publicaciones
  useEffect(() => {
    const fetchPublicaciones = async () => {
      try {
        const response = await fetch('https://localhost:7254/api/Publicacions');
        const data = await response.json();
        setPublicaciones(data); // Actualizar las publicaciones
  
        // Obtener las marcas
        const marcasResponse = await fetch('https://localhost:7254/api/Marcas');
        const marcasData = await marcasResponse.json();
        setMarcas(marcasData); // Actualizar las marcas
  
        // Obtener los vehículos
        const vehiculosResponse = await fetch('https://localhost:7254/api/Vehiculoes');
        const vehiculosData = await vehiculosResponse.json();
        setVehiculos(vehiculosData); // Actualizar los vehículos
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
  
    fetchPublicaciones();
  }, []);
         
  return (
    <div>
      <Navbar />
      <div className="relative flex items-center justify-center h-screen bg-red-100">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <img
          src="/1.jpeg" 
          alt="Car"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute right-10 top-1/2 transform -translate-y-1 z-10 text-white text-right">
          <h1 className="text-4xl font-bold mb-4">Necesitas un Vehiculo?</h1>
          <p className="text-lg mb-6">Grandes o pequeños nosotros tenemos en aquí.</p>
          <button className="bg-red text-white px-6 py-2 rounded-full hover:bg-red-600 transition">
            <a href="/lista">Ver ahora!</a>
          </button>
        </div>
      </div>

      <div className="container mx-auto text-center py-20">
        <h1 className="text-4xl font-bold mb-4">Busca el Mejor Auto para Ti</h1>
        <p className="mb-8">
          Ofrecemos una amplia gama de coches económicos y de lujo que se adaptan a sus necesidades.
        </p>
        <button className="bg-red text-white px-6 py-2 rounded-full hover:bg-red-600 transition mb-10">
          <a href="/lista">Ver Más</a>
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {publicaciones.map((publicacion) => {
            const marca = marcas.find((m) => m.id === publicacion.idmarca)?.descripcion || 'Desconocida';
            const vehiculo = vehiculos.find((v) => v.id === publicacion.idvehiculo)?.descripcion || 'Desconocido';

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
                  <button className="bg-red text-white px-6 py-2  rounded-full hover:bg-red-600 transition mb-10 mt-4"><a href="https://wa.me/qr/FJPVAXY35TWGG1">Mas detalles</a>
          
        </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative py-9">
        <img
          src="\2.jpeg"
          alt="Header Background"
          className="absolute inset-0 w-full h-48 object-cover opacity-70"
        />
        <div className="relative z-10 text-center">
          <div className="flex justify-center gap-10 mb-10">
            <div className="flex flex-col items-center">
              <div className="bg-red text-white rounded-full p-6">
                <span className="text-2xl"><CiCalendar /></span>
              </div>
              <h3 className="mt-4 text-xl font-semibold">40+ Years in Business</h3>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-red text-white rounded-full p-6">
                <span className="text-2xl"><IoCarSport /></span>
              </div>
              <h3 className="mt-4 text-xl font-semibold">1500+ Bookings</h3>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-red text-white rounded-full p-6">
                <span className="text-2xl"><IoCarSport /></span>
              </div>
              <h3 className="mt-4 text-xl font-semibold">1000+ Completed Journeys</h3>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-red text-white rounded-full p-6">
                <span className="text-2xl"><IoPersonCircleOutline /></span>
              </div>
              <h3 className="mt-4 text-xl font-semibold">600+ Satisfied Customers</h3>
            </div>
          </div>
          <img src="\3.jpeg"
            alt="Background"
            className="w-full h-70 object-cover opacity-50"
          />
          <h2 className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-black">
            Our Satisfied Customers
          </h2>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Home;
