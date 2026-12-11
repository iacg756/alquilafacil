import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import type { Rol } from '../types';
import { useAuth } from '../context/AuthContext';

interface Props {
  children: ReactNode;
  rol?: Rol;
}
export default function RutaProtegida({ children, rol }: Props) {
  const { usuario, cargando } = useAuth();
  if (cargando)
    return <p className="mensaje-centro">Verificando sesión...</p>;
  if (!usuario)
    return <Navigate to="/login" replace />;
  if (rol && usuario.rol !== rol)
    return <Navigate to="/panel" replace />;
  return children;
}
