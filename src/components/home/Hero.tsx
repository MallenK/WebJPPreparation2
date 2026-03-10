import { Button } from '@mantine/core';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Container from '../shared/Container';
import ButtonPrimary from '../shared/ButtonPrimary';
import FadeIn from '../shared/FadeIn';

export default function Hero() {
  return (
    <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1518605368461-1e1e38ce8ba6?q=80&w=2070&auto=format&fit=crop" 
          alt="Jugador de fútbol entrenando" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-black/90 via-ink-black/70 to-transparent"></div>
      </div>

      <Container className="relative z-10">
        <div className="max-w-2xl">
          <FadeIn delay={0.1}>
            <p className="font-accent text-fresh-sky text-2xl md:text-3xl mb-4">
              Domina el juego
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              TECNIFICACIÓN <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fresh-sky to-cerulean">
                DE ALTO NIVEL
              </span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.3}>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-xl">
              Desarrolla tu máximo potencial con entrenamientos personalizados, metodología profesional y atención al detalle.
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <div className="flex flex-col sm:flex-row gap-4">
              <ButtonPrimary 
                to="/contacto" 
                size="xl" 
                radius="md" 
                rightSection={<ArrowRight size={20} />}
              >
                Reserva tu plaza
              </ButtonPrimary>
              <Button 
                component={Link} 
                to="/tecnificacion" 
                size="xl" 
                radius="md" 
                variant="outline" 
                color="white"
                className="hover:bg-white/10 transition-colors"
              >
                Nuestra metodología
              </Button>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
