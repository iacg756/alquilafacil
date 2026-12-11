import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SEO from '../components/SEO';
import InmuebleForm from '../components/InmuebleForm';
import InmuebleCard from '../components/InmuebleCard';
import { useAuth } from '../context/AuthContext';
import { actualizarInmueble, crearInmueble, eliminarInmueble, listarAlquileres, listarContratos, listarInmuebles, mensajeError } from '../services/api';
import type { Alquiler, Contrato, Inmueble, InmuebleFormulario } from '../types';
type Seccion = 'inmuebles' | 'contratos' | 'alquileres';
export default function Panel() {
  const { usuario, salir } = useAuth();
  const navegar = useNavigate();
  const admin = usuario?.rol === 'admin';
  const [seccion, setSeccion] = useState<Seccion>('inmuebles');
  const [inmuebles, setInmuebles] = useState<Inmueble[]>([]);
  const [contratos, setContratos] = useState<Contrato[]>([]);
  const [alquileres, setAlquileres] = useState<Alquiler[]>([]);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [formulario, setFormulario] = useState(false);
  const [editando, setEditando] = useState<Inmueble | undefined>();
  async function cargar() {
    try {
      setCargando(true);
      setError('');
      const [lista, listaContratos, listaAlquileres] = await Promise.all([
        listarInmuebles(), listarContratos(), listarAlquileres(),
      ]);
      setInmuebles(lista);
      setContratos(listaContratos);
      setAlquileres(listaAlquileres);
    }
    catch (e) {
      setError(mensajeError(e));
    }
    finally {
      setCargando(false);
    }
  }
  useEffect(() => { cargar(); }, []);
  async function guardar(datos: InmuebleFormulario) {
    if (!admin)
      return;
    try {
      setGuardando(true);
      setError('');
      setMensaje('');
      if (editando)
        await actualizarInmueble(editando.id, datos);
      else
        await crearInmueble(datos);
      setMensaje(editando ? 'Inmueble actualizado correctamente.' : 'Inmueble registrado correctamente.');
      setFormulario(false);
      setEditando(undefined);
      await cargar();
    }
    catch (e) {
      setError(mensajeError(e));
    }
    finally {
      setGuardando(false);
    }
  }
  async function borrar(inmueble: Inmueble) {
    if (!admin || !window.confirm(`¿Eliminar "${inmueble.titulo}"?`))
      return;
    try {
      setError('');
      setMensaje('');
      await eliminarInmueble(inmueble.id);
      setMensaje('Inmueble eliminado correctamente.');
      await cargar();
    }
    catch (e) {
      setError(mensajeError(e));
    }
  }
  async function cerrar() {
    await salir();
    navegar('/login', { replace: true });
  }
  const nombreInmueble = (id: number | null) => inmuebles.find(i => i.id === id)?.titulo || 'Inmueble no disponible';
  return (<>
    <SEO
      titulo={admin ? 'Administración de alquileres' : 'Consulta de alquileres'}
      descripcion="Panel privado de gestión de inmuebles, contratos y alquileres."
      privado
    />
    <header className="cabecera-panel">
      <div className="contenedor cabecera-panel-interior">
        <div>
          <strong>AlquilaFácil</strong>
          <span className="texto-panel">{usuario?.email} · {admin ? 'Administrador' : 'Invitado'}</span>
        </div>
        <button type="button" className="boton-salida" onClick={cerrar}>Cerrar sesión</button>
      </div>
    </header>
    <main className="contenedor panel-principal">
      <div className="titulo-panel">
        <h1>{admin ? 'Panel de administración' : 'Consulta de alquileres'}</h1>
        <p className="texto-suave">{admin ? 'Gestiona inmuebles y consulta contratos y alquileres.' : 'Puedes consultar los registros. No tienes permisos para modificarlos.'}</p>
      </div>
      <nav className="pestanas" aria-label="Secciones del panel">
        <button
          type="button"
          className={seccion === 'inmuebles' ? 'pestana activa' : 'pestana'}
          onClick={() => setSeccion('inmuebles')}
        >Inmuebles</button>
        <button
          type="button"
          className={seccion === 'contratos' ? 'pestana activa' : 'pestana'}
          onClick={() => setSeccion('contratos')}
        >Contratos</button>
        <button
          type="button"
          className={seccion === 'alquileres' ? 'pestana activa' : 'pestana'}
          onClick={() => setSeccion('alquileres')}
        >Alquileres</button>
      </nav>
      {error && <p role="alert" className="mensaje error">{error}</p>}
      {mensaje && <p role="status" className="mensaje exito">{mensaje}</p>}
      {cargando && <p role="status">Cargando registros...</p>}

      {!cargando && seccion === 'inmuebles' && (<section aria-labelledby="titulo-inmuebles">
        <div className="seccion-panel-titulo">
          <h2 id="titulo-inmuebles">Lista de inmuebles ({inmuebles.length})</h2>
          {admin && <button type="button" onClick={() => { setEditando(undefined); setFormulario(true); setMensaje(''); }}>+ Nuevo inmueble</button>}
        </div>
        {admin && formulario && (<div className="panel-formulario">
          <InmuebleForm
            key={editando?.id ?? 'nuevo'}
            inmueble={editando}
            guardando={guardando}
            onGuardar={guardar}
            onCancelar={() => { setFormulario(false); setEditando(undefined); }}
          />
        </div>)}
        {inmuebles.length === 0 && <p>No hay inmuebles registrados.</p>}
        <div className="tres-columnas">
          {inmuebles.map(inmueble => (<div key={inmueble.id} className="tarjeta-gestion">
            <InmuebleCard inmueble={inmueble} />
            {admin && <div className="acciones-tarjeta">
              <button
                type="button"
                className="boton-secundario"
                onClick={() => {
                  setEditando(inmueble); setFormulario(true); setMensaje(''); window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                  });
                }}
              >Editar</button>
              <button type="button" className="boton-peligro" onClick={() => borrar(inmueble)}>Eliminar</button>
            </div>}
          </div>))}
        </div>
      </section>)}

      {!cargando && seccion === 'contratos' && (<section className="panel-tabla" aria-labelledby="titulo-contratos">
        <h2 id="titulo-contratos">Contratos registrados</h2>
        <div className="tabla-scroll">
          <table>
            <thead>
              <tr>
                <th>Inmueble</th>
                <th>Inquilino</th>
                <th>Inicio</th>
                <th>Fin</th>
                <th>Monto mensual</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>{contratos.map(c =>
              <tr key={c.id}>
                <td>{nombreInmueble(c.inmueble_id)}</td>
                <td>{c.inquilino}</td>
                <td>{c.fecha_inicio}</td>
                <td>{c.fecha_fin}</td>
                <td>Bs {Number(c.monto_mensual).toLocaleString('es-BO')}</td>
                <td>{c.estado}</td>
              </tr>)}</tbody>
          </table>
        </div>
        {contratos.length === 0 && <p>No hay contratos registrados.</p>}
      </section>)}

      {!cargando && seccion === 'alquileres' && (<section className="panel-tabla" aria-labelledby="titulo-alquileres">
        <h2 id="titulo-alquileres">Registro de alquileres</h2>
        <div className="tabla-scroll">
          <table>
            <thead>
              <tr>
                <th>Inmueble</th>
                <th>Período</th>
                <th>Monto</th>
                <th>Fecha de pago</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>{alquileres.map(a =>
              <tr key={a.id}>
                <td>{nombreInmueble(a.inmueble_id)}</td>
                <td>{a.periodo}</td>
                <td>Bs {Number(a.monto).toLocaleString('es-BO')}</td>
                <td>{a.fecha_pago || 'Pendiente'}</td>
                <td>{a.estado}</td>
              </tr>)}</tbody>
          </table>
        </div>
        {alquileres.length === 0 && <p>No hay alquileres registrados.</p>}
      </section>)}
    </main>
  </>);
}
