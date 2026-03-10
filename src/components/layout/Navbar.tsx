import { Link, useLocation } from 'react-router-dom';
import { Burger, Drawer } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Trophy } from 'lucide-react';
import ButtonPrimary from '../shared/ButtonPrimary';
import Container from '../shared/Container';

export default function Navbar() {
  const [opened, { toggle, close }] = useDisclosure(false);
  const location = useLocation();

  const links = [
    { label: 'Inicio', path: '/' },
    { label: 'Sobre JP', path: '/sobre-jp-preparation' },
    { label: 'Entrenadores', path: '/entrenadores' },
    { label: 'Galería', path: '/galeria' },
    { label: 'Eventos', path: '/eventos' },
    { label: 'Tecnificación', path: '/tecnificacion' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-deep-space-blue text-white z-50 shadow-md">
      <Container className="h-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-white hover:text-fresh-sky transition-colors">
          <Trophy size={28} />
          <span className="font-heading font-bold text-xl tracking-tight">JP PREPARATION</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-fresh-sky ${
                isActive(link.path) ? 'text-fresh-sky' : 'text-gray-200'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <ButtonPrimary to="/contacto" radius="xl" className="ml-4">
            Contacto
          </ButtonPrimary>
        </nav>

        {/* Mobile Nav Toggle */}
        <Burger opened={opened} onClick={toggle} hiddenFrom="md" size="sm" color="white" />
      </Container>

      {/* Mobile Drawer */}
      <Drawer
        opened={opened}
        onClose={close}
        size="100%"
        padding="md"
        title={<span className="font-heading font-bold text-xl text-deep-space-blue">JP PREPARATION</span>}
        hiddenFrom="md"
        zIndex={1000000}
      >
        <div className="flex flex-col gap-4 mt-8">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={close}
              className={`text-lg font-medium p-2 rounded-md ${
                isActive(link.path) ? 'bg-gray-100 text-fresh-sky' : 'text-ink-black'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <ButtonPrimary to="/contacto" size="lg" radius="md" className="mt-4" onClick={close}>
            Contacto
          </ButtonPrimary>
        </div>
      </Drawer>
    </header>
  );
}
