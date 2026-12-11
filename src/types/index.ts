export type Rol = 'admin' | 'invitado';
export interface Perfil {
  user_id: string;
  rol: Rol;
}
export interface Usuario {
  id: string;
  email: string;
  rol: Rol;
}
export interface Inmueble {
  id: number;
  titulo: string;
  direccion: string;
  ciudad: string;
  tipo: 'Casa' | 'Departamento' | 'Local';
  precio: number;
  habitaciones: number;
  estado: 'Disponible' | 'Alquilado';
  descripcion: string;
}
export type InmuebleFormulario = Omit<Inmueble, 'id'>;
export interface Contrato {
  id: number;
  inmueble_id: number | null;
  inquilino: string;
  fecha_inicio: string;
  fecha_fin: string;
  monto_mensual: number;
  estado: string;
}
export interface Alquiler {
  id: number;
  inmueble_id: number | null;
  periodo: string;
  monto: number;
  fecha_pago: string | null;
  estado: string;
}
export interface SesionAPI {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  user: {
    id: string;
    email: string;
  };
}
