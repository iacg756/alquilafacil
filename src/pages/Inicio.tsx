import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import InmuebleCard from '../components/InmuebleCard';
import { listarInmuebles, mensajeError } from '../services/api';
import type { Inmueble } from '../types';
import fachada from '../assets/fachada.webp';

export default function Inicio() {
  const [inmuebles, setInmuebles] = useState<Inmueble[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    async function cargar() {
      try {
        setInmuebles(await listarInmuebles());
      }
      catch (e) {
        setError(mensajeError(e));
      }
      finally {
        setCargando(false);
      }
    }
    cargar();
  }, []);
  return (<>
    <SEO
      titulo="Gestión de alquileres e inmuebles"
      descripcion="AlquilaFácil: consulta casas, departamentos y locales en alquiler y conoce nuestros servicios de administración de inmuebles y contratos."
    />
    <Navbar />
    <main>
      <section className="hero" id="inicio">
        <div className="contenedor hero-interior">
          <div>
            <p className="sobrelinea">GESTIÓN DE ALQUILERES</p>
            <h1>Encuentra un espacio para tu próximo proyecto</h1>
            <p>Consulta inmuebles disponibles y conoce una forma sencilla de administrar propiedades, contratos y alquileres.</p>
            <a className="boton" href="#inmuebles">Ver inmuebles</a>
          </div>
          <img
            className="hero-imagen"
            src={fachada}
            width="500"
            height="310"
            alt="Ilustración de un edificio de departamentos para alquiler"
          />
        </div>
      </section>

      <section className="seccion contenedor" id="servicios">
        <div className="seccion-encabezado">
          <p className="sobrelinea">QUÉ OFRECEMOS</p>
          <h2>Servicios</h2>
        </div>
        <div className="tres-columnas">
          <article className="tarjeta-simple">
            <h3>Inmuebles</h3>
            <p>Consulta casas, departamentos y locales con sus precios y estado actual.</p>
          </article>
          <article className="tarjeta-simple">
            <h3>Contratos</h3>
            <p>Organización de la información de contratos de arrendamiento.</p>
          </article>
          <article className="tarjeta-simple">
            <h3>Alquileres</h3>
            <p>Seguimiento sencillo del registro de pagos y períodos de alquiler.</p>
          </article>
        </div>
      </section>

      <section className="seccion fondo-suave" id="inmuebles">
        <div className="contenedor">
          <div className="seccion-encabezado">
            <p className="sobrelinea">CATÁLOGO</p>
            <h2>Inmuebles en alquiler</h2>
            <p>Información actualizada desde nuestra API REST.</p>
          </div>
          {cargando && <p role="status">Cargando inmuebles...</p>}
          {error && <p role="alert" className="mensaje error">{error}</p>}
          {!cargando && !error && inmuebles.length === 0 && <p>No hay inmuebles registrados.</p>}
          <div className="tres-columnas">
            {inmuebles.map(inmueble =>
              <InmuebleCard key={inmueble.id} inmueble={inmueble} />)}
          </div>
        </div>
      </section>

      <section className="seccion contenedor cierre">
        <h2>¿Administras inmuebles?</h2>
        <p>Ingresa al sistema para consultar contratos, pagos y registros según tu rol.</p>
        <Link className="boton" to="/login">Ingresar al sistema</Link>
      </section>
    </main>
    <Footer />
  </>);
}
