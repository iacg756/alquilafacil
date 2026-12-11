import type { Inmueble } from '../types';

export default function InmuebleCard({ inmueble }: { inmueble: Inmueble }) {
  return (
    <article className="tarjeta-inmueble">
      <div className="tarjeta-superior">
        <span className="etiqueta-tipo">{inmueble.tipo}</span>
        <span className={inmueble.estado === 'Disponible' ? 'estado disponible' : 'estado alquilado'}>{inmueble.estado}</span>
      </div>
      <h3>{inmueble.titulo}</h3>
      <p className="texto-suave">{inmueble.direccion}, {inmueble.ciudad}</p>
      <p>{inmueble.descripcion}</p>
      <div className="tarjeta-inferior">
        <span><strong>Bs {Number(inmueble.precio).toLocaleString('es-BO')}</strong> / mes</span>
        <span>{inmueble.habitaciones} hab.</span>
      </div>
    </article>
  );
}
