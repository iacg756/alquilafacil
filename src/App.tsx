import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Inicio from './pages/Inicio';
import Login from './pages/Login';
import Panel from './pages/Panel';
import NotFound from './pages/NotFound';
import RutaProtegida from './routes/RutaProtegida';
import './App.css';

export default function App()
{
  return (<BrowserRouter>
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/login" element={<Login />} />
      <Route path="/panel" element={<RutaProtegida>
        <Panel />
      </RutaProtegida>} />
      <Route path="/admin" element={<RutaProtegida rol="admin">
        <Panel />
      </RutaProtegida>} />
      <Route path="/invitado" element={<RutaProtegida rol="invitado">
        <Panel />
      </RutaProtegida>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>);
}
