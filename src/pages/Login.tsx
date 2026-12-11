import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import SEO from '../components/SEO';
import { useAuth } from '../context/AuthContext';
import { mensajeError } from '../services/api';

export default function Login() {
  const { usuario, cargando, entrar } = useAuth();
  const navegar = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');
  if (cargando)
    return <p className="mensaje-centro">Verificando sesión...</p>;
  if (usuario)
    return <Navigate to="/panel" replace />;
  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Introduce un correo válido.');
      return;
    }
    if (password.length < 6) {
      setError('La contraseña debe tener 6 caracteres como mínimo.');
      return;
    }
    try {
      setEnviando(true);
      await entrar(email.trim(), password);
      navegar('/panel', { replace: true });
    }
    catch (e) {
      setError(mensajeError(e));
    }
    finally {
      setEnviando(false);
    }
  }
  return (<main className="pantalla-login">
    <SEO
      titulo="Iniciar sesión"
      descripcion="Acceso de administradores e invitados a la gestión de inmuebles, contratos y alquileres."
      privado
    />
    <section className="caja-login" aria-labelledby="titulo-login">
      <Link className="regresar" to="/">← Volver al inicio</Link>
      <h1 id="titulo-login">Iniciar sesión</h1>
      <p className="texto-suave">Accede a la gestión de alquileres con tu cuenta.</p>
      <form className="formulario" onSubmit={enviar}>
        <div className="campo">
          <label htmlFor="email">Correo electrónico *</label>
          <input
            id="email"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="usuario@correo.com"
          />
        </div>
        <div className="campo">
          <label htmlFor="password">Contraseña *</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            required
            minLength={6}
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>
        {error && <p role="alert" className="mensaje error">{error}</p>}
        <button type="submit" disabled={enviando}>{enviando ? 'Ingresando...' : 'Ingresar'}</button>
      </form>
    </section>
  </main>);
}
