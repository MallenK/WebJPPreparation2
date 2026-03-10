import { Link } from 'react-router-dom';
import { Trophy, Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import Container from '../shared/Container';

export default function Footer() {
  return (
    <footer className="bg-deep-space-blue text-white pt-16 pb-8">
      <Container className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 text-white mb-4">
            <Trophy size={28} className="text-fresh-sky" />
            <span className="font-heading font-bold text-xl tracking-tight">JP PREPARATION</span>
          </Link>
          <p className="text-gray-300 text-sm mb-6">
            Academia de tecnificación de fútbol. Llevamos tu juego al siguiente nivel con entrenamiento profesional y personalizado.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-300 hover:text-fresh-sky transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-gray-300 hover:text-fresh-sky transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-gray-300 hover:text-fresh-sky transition-colors"><Twitter size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-lg mb-4">Enlaces Rápidos</h4>
          <ul className="flex flex-col gap-2 text-sm text-gray-300">
            <li><Link to="/" className="hover:text-fresh-sky transition-colors">Inicio</Link></li>
            <li><Link to="/sobre-jp-preparation" className="hover:text-fresh-sky transition-colors">Sobre Nosotros</Link></li>
            <li><Link to="/tecnificacion" className="hover:text-fresh-sky transition-colors">Tecnificación</Link></li>
            <li><Link to="/entrenadores" className="hover:text-fresh-sky transition-colors">Entrenadores</Link></li>
            <li><Link to="/galeria" className="hover:text-fresh-sky transition-colors">Galería</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-lg mb-4">Programas</h4>
          <ul className="flex flex-col gap-2 text-sm text-gray-300">
            <li><Link to="/tecnificacion" className="hover:text-fresh-sky transition-colors">Entrenamiento Individual</Link></li>
            <li><Link to="/tecnificacion" className="hover:text-fresh-sky transition-colors">Grupos Reducidos</Link></li>
            <li><Link to="/tecnificacion" className="hover:text-fresh-sky transition-colors">Campus de Verano</Link></li>
            <li><Link to="/tecnificacion" className="hover:text-fresh-sky transition-colors">Preparación Física</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-lg mb-4">Contacto</h4>
          <ul className="flex flex-col gap-3 text-sm text-gray-300">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-fresh-sky shrink-0 mt-0.5" />
              <span>Instalaciones Deportivas Centrales, Madrid, España</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-fresh-sky shrink-0" />
              <span>+34 600 000 000</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-fresh-sky shrink-0" />
              <span>info@jppreparation.com</span>
            </li>
          </ul>
        </div>
      </Container>

      <Container className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-400">
        <p>&copy; {new Date().getFullYear()} JP Preparation. Todos los derechos reservados.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
          <a href="#" className="hover:text-white transition-colors">Aviso Legal</a>
        </div>
      </Container>
    </footer>
  );
}
