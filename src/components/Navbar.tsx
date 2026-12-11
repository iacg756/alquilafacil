import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { usuario } = useAuth();
  return (
    <header className="barra">
      <div className="contenedor barra-interior">
        <Link className="marca" to="/" aria-label="AlquilaFácil, inicio">
          <img src={logo} width="38" height="38" alt="Logotipo de AlquilaFácil" />
          <span>AlquilaFácil</span>
        </Link>
        <nav className="navegacion" aria-label="Menú principal">
          <Link to="/">Inicio</Link>
          <a href="/#servicios">Servicios</a>
          <a href="/#inmuebles">Inmuebles</a>
          {usuario ? <Link className="enlace-accion" to="/panel">Mi panel</Link> : <Link className="enlace-accion" to="/login">Ingresar</Link>}
        </nav>
      </div>
    </header>
  );
}
