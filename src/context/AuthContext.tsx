import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { SesionAPI, Usuario } from '../types';
import { loginApi, mensajeError, obtenerPerfil, obtenerUsuarioApi, renovarApi, salirApi } from '../services/api';
interface Autenticacion {
  usuario: Usuario | null;
  cargando: boolean;
  entrar: (email: string, password: string) => Promise<Usuario>;
  salir: () => Promise<void>;
}
const AuthContext = createContext<Autenticacion | null>(null);
function guardarSesion(sesion: SesionAPI) {
  localStorage.setItem('alquileres_token', sesion.access_token);
  localStorage.setItem('alquileres_refresh', sesion.refresh_token);
  localStorage.setItem('alquileres_expira', String(Date.now() + sesion.expires_in * 1000));
}
function borrarSesion() {
  localStorage.removeItem('alquileres_token');
  localStorage.removeItem('alquileres_refresh');
  localStorage.removeItem('alquileres_expira');
}
export function AuthProvider({ children }: {
  children: ReactNode;
}) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [cargando, setCargando] = useState(true);
  useEffect(() => {
    async function recuperar() {
      try {
        const token = localStorage.getItem('alquileres_token');
        const refresh = localStorage.getItem('alquileres_refresh');
        const expira = Number(localStorage.getItem('alquileres_expira') || 0);
        if (!token)
          return;
        if (Date.now() >= expira - 30000) {
          if (!refresh)
            throw new Error('Sesión expirada');
          const sesion = await renovarApi(refresh);
          guardarSesion(sesion);
        }
        const user = await obtenerUsuarioApi();
        const perfil = await obtenerPerfil(user.id);
        setUsuario({
          id: user.id,
          email: user.email,
          rol: perfil.rol
        });
      }
      catch (error) {
        console.error('No se pudo recuperar sesión:', mensajeError(error));
        borrarSesion();
      }
      finally {
        setCargando(false);
      }
    }
    recuperar();
  }, []);
  async function entrar(email: string, password: string): Promise<Usuario> {
    const sesion = await loginApi(email, password);
    guardarSesion(sesion);
    try {
      const perfil = await obtenerPerfil(sesion.user.id);
      const datos: Usuario = {
        id: sesion.user.id,
        email: sesion.user.email,
        rol: perfil.rol
      };
      setUsuario(datos);
      return datos;
    }
    catch (error) {
      borrarSesion();
      throw error;
    }
  }
  async function salir() {
    try {
      await salirApi();
    }
    catch (error) {
      console.error('Logout remoto:', mensajeError(error));
    }
    finally {
      borrarSesion();
      setUsuario(null);
    }
  }
  return <AuthContext.Provider value={{
    usuario,
    cargando,
    entrar,
    salir
  }}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const valor = useContext(AuthContext);
  if (!valor)
    throw new Error('Falta AuthProvider');
  return valor;
}
