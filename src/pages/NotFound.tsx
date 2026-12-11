import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function NotFound()
{
  return <main className="pagina404">
    <SEO titulo="Página no encontrada" descripcion="La página solicitada no existe." privado />
    <h1>404</h1>
    <h2>Página no encontrada</h2>
    <p>La dirección que ingresaste no existe.</p>
    <Link className="boton" to="/">Volver al inicio</Link>
  </main>;
}
