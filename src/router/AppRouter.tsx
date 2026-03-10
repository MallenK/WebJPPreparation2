import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layout/MainLayout';
import Home from '../pages/Home';
import About from '../pages/About';
import Tecnificacion from '../pages/Tecnificacion';
import Entrenadores from '../pages/Entrenadores';
import Galeria from '../pages/Galeria';
import Eventos from '../pages/Eventos';
import Contacto from '../pages/Contacto';

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="sobre-jp-preparation" element={<About />} />
        <Route path="tecnificacion" element={<Tecnificacion />} />
        <Route path="entrenadores" element={<Entrenadores />} />
        <Route path="galeria" element={<Galeria />} />
        <Route path="eventos" element={<Eventos />} />
        <Route path="contacto" element={<Contacto />} />
      </Route>
    </Routes>
  );
}
