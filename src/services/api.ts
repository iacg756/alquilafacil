import axios from 'axios';
import type { Alquiler, Contrato, Inmueble, InmuebleFormulario, Perfil, SesionAPI } from '../types';

const url = (import.meta.env.VITE_SUPABASE_URL || '').replace(/\/$/, '');
const clave = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export function apiConfigurada(): boolean {
  return Boolean(url && clave);
}

const api = axios.create({
  baseURL: url,
  headers: { apikey: clave },
  timeout: 15000,
});

// El JWT se obtiene del login y viaja en las peticiones protegidas.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('alquileres_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

function revisarConfig() {
  if (!apiConfigurada()) {
    throw new Error('Falta configurar VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en .env.');
  }
}

export function mensajeError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const detalle = error.response?.data;
    const texto = detalle?.message || detalle?.msg || detalle?.error_description || detalle?.error;
    if (typeof texto === 'string') return texto;
    if (!error.response) return 'No hay conexión con la API. Revisa internet y la configuración.';
  }
  if (error instanceof Error) return error.message;
  return 'No se pudo completar la operación.';
}

export async function loginApi(email: string, password: string): Promise<SesionAPI> {
  revisarConfig();
  const respuesta = await api.post<SesionAPI>('/auth/v1/token?grant_type=password', { email, password });
  return respuesta.data;
}

export async function renovarApi(refresh_token: string): Promise<SesionAPI> {
  revisarConfig();
  const respuesta = await api.post<SesionAPI>('/auth/v1/token?grant_type=refresh_token', { refresh_token });
  return respuesta.data;
}

export async function obtenerUsuarioApi(): Promise<{ id: string; email: string }> {
  revisarConfig();
  const respuesta = await api.get<{ id: string; email: string }>('/auth/v1/user');
  return respuesta.data;
}

export async function salirApi(): Promise<void> {
  if (!apiConfigurada()) return;
  await api.post('/auth/v1/logout');
}

export async function obtenerPerfil(userId: string): Promise<Perfil> {
  revisarConfig();
  const respuesta = await api.get<Perfil[]>('/rest/v1/perfiles', {
    params: { select: 'user_id,rol', user_id: `eq.${userId}` },
  });
  if (!respuesta.data[0]) throw new Error('El usuario no tiene un rol asignado.');
  return respuesta.data[0];
}

export async function listarInmuebles(): Promise<Inmueble[]> {
  revisarConfig();
  const respuesta = await api.get<Inmueble[]>('/rest/v1/inmuebles', {
    params: { select: '*', order: 'id.asc' },
  });
  return respuesta.data;
}

export async function crearInmueble(datos: InmuebleFormulario): Promise<void> {
  revisarConfig();
  await api.post('/rest/v1/inmuebles', datos);
}

// PUT exige el registro completo; reemplazamos solo el inmueble indicado.
export async function actualizarInmueble(id: number, datos: InmuebleFormulario): Promise<void> {
  revisarConfig();
  await api.put('/rest/v1/inmuebles', { id, ...datos }, {
    params: { id: `eq.${id}` },
  });
}

export async function eliminarInmueble(id: number): Promise<void> {
  revisarConfig();
  await api.delete('/rest/v1/inmuebles', { params: { id: `eq.${id}` } });
}

export async function listarContratos(): Promise<Contrato[]> {
  revisarConfig();
  const respuesta = await api.get<Contrato[]>('/rest/v1/contratos', {
    params: { select: '*', order: 'id.asc' },
  });
  return respuesta.data;
}

export async function listarAlquileres(): Promise<Alquiler[]> {
  revisarConfig();
  const respuesta = await api.get<Alquiler[]>('/rest/v1/alquileres', {
    params: { select: '*', order: 'id.asc' },
  });
  return respuesta.data;
}
