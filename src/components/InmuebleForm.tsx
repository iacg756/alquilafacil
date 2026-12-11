import { useState } from 'react';
import type { FormEvent } from 'react';
import type { Inmueble, InmuebleFormulario } from '../types';

interface Props {
  inmueble?: Inmueble;
  guardando: boolean;
  onGuardar: (datos: InmuebleFormulario) => Promise<void>;
  onCancelar: () => void;
}
const vacio: InmuebleFormulario = {
  titulo: '',
  direccion: '',
  ciudad: '',
  tipo: 'Departamento',
  precio: 0,
  habitaciones: 1,
  estado: 'Disponible',
  descripcion: '',
};
export default function InmuebleForm({ inmueble, guardando, onGuardar, onCancelar }: Props) {
  const [datos, setDatos] = useState<InmuebleFormulario>(inmueble ? {
    titulo: inmueble.titulo,
    direccion: inmueble.direccion,
    ciudad: inmueble.ciudad,
    tipo: inmueble.tipo,
    precio: Number(inmueble.precio),
    habitaciones: inmueble.habitaciones,
    estado: inmueble.estado,
    descripcion: inmueble.descripcion,
  } : vacio);
  const [error, setError] = useState('');
  function cambiar<K extends keyof InmuebleFormulario>(campo: K, valor: InmuebleFormulario[K]) {
    setDatos({
      ...datos,
      [campo]: valor
    });
  }
  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (datos.titulo.trim().length < 4 || datos.direccion.trim().length < 5 || datos.ciudad.trim().length < 3) {
      setError('El título debe tener 4 caracteres, la dirección 5 y la ciudad 3 como mínimo.');
      return;
    }
    if (!Number.isFinite(datos.precio) || datos.precio <= 0 || !Number.isInteger(datos.habitaciones) || datos.habitaciones < 0) {
      setError('El precio debe ser mayor a 0 y las habitaciones deben ser un número entero positivo o cero.');
      return;
    }
    if (datos.descripcion.trim().length < 10) {
      setError('La descripción debe tener al menos 10 caracteres.');
      return;
    }
    setError('');
    await onGuardar({
      ...datos,
      titulo: datos.titulo.trim(),
      direccion: datos.direccion.trim(),
      ciudad: datos.ciudad.trim(),
      descripcion: datos.descripcion.trim()
    });
  }
  return (<form className="formulario" onSubmit={enviar}>
    <h3>{inmueble ? 'Editar inmueble' : 'Nuevo inmueble'}</h3>
    <div className="form-grid">
      <div className="campo">
        <label htmlFor="titulo">Título *</label>
        <input
          id="titulo"
          value={datos.titulo}
          onChange={e => cambiar('titulo', e.target.value)}
          minLength={4}
          maxLength={100}
          required
        />
      </div>
      <div className="campo">
        <label htmlFor="direccion">Dirección *</label>
        <input
          id="direccion"
          value={datos.direccion}
          onChange={e => cambiar('direccion', e.target.value)}
          minLength={5}
          maxLength={160}
          required
        />
      </div>
      <div className="campo">
        <label htmlFor="ciudad">Ciudad *</label>
        <input
          id="ciudad"
          value={datos.ciudad}
          onChange={e => cambiar('ciudad', e.target.value)}
          minLength={3}
          required
        />
      </div>
      <div className="campo">
        <label htmlFor="tipo">Tipo *</label>
        <select
          id="tipo"
          value={datos.tipo}
          onChange={e => cambiar('tipo', e.target.value as InmuebleFormulario['tipo'])}
        >
          <option>Departamento</option>
          <option>Casa</option>
          <option>Local</option>
        </select>
      </div>
      <div className="campo">
        <label htmlFor="precio">Precio mensual (Bs) *</label>
        <input
          id="precio"
          type="number"
          min="1"
          step="0.01"
          value={datos.precio || ''}
          onChange={e => cambiar('precio', Number(e.target.value))}
          required
        />
      </div>
      <div className="campo">
        <label htmlFor="habitaciones">Habitaciones *</label>
        <input
          id="habitaciones"
          type="number"
          min="0"
          step="1"
          value={datos.habitaciones}
          onChange={e => cambiar('habitaciones', Number(e.target.value))}
          required
        />
      </div>
      <div className="campo">
        <label htmlFor="estado">Estado *</label>
        <select
          id="estado"
          value={datos.estado}
          onChange={e => cambiar('estado', e.target.value as InmuebleFormulario['estado'])}
        >
          <option>Disponible</option>
          <option>Alquilado</option>
        </select>
      </div>
      <div className="campo ancho-total">
        <label htmlFor="descripcion">Descripción *</label>
        <textarea
          id="descripcion"
          rows={3}
          value={datos.descripcion}
          onChange={e => cambiar('descripcion', e.target.value)}
          minLength={10}
          required
        />
      </div>
    </div>
    {error && <p className="mensaje error" role="alert">{error}</p>}
    <div className="acciones-formulario">
      <button type="submit" disabled={guardando}>{guardando ? 'Guardando...' : 'Guardar'}</button>
      <button type="button" className="boton-secundario" onClick={onCancelar}>Cancelar</button>
    </div>
  </form>);
}
