import PageHero from '../components/shared/PageHero';
import Section from '../components/shared/Section';
import Container from '../components/shared/Container';
import Card from '../components/shared/Card';
import CTA from '../components/shared/CTA';
import FadeIn from '../components/shared/FadeIn';
import { Calendar, MapPin, Users } from 'lucide-react';
import { Button } from '@mantine/core';
import { Link } from 'react-router-dom';

export default function Eventos() {
  const events = [
    {
      title: 'Campus de Verano 2026',
      date: 'Julio 2026',
      location: 'Instalaciones Centrales',
      image: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?q=80&w=1964&auto=format&fit=crop',
      desc: 'Una semana intensiva de fútbol, diversión y aprendizaje para niños de 8 a 16 años.'
    },
    {
      title: 'Torneo de Navidad',
      date: 'Diciembre 2026',
      location: 'Ciudad Deportiva',
      image: 'https://images.unsplash.com/photo-1553152531-70ed5041f74d?q=80&w=1964&auto=format&fit=crop',
      desc: 'Torneo amistoso entre academias para cerrar el año compitiendo al máximo nivel.'
    },
    {
      title: 'Masterclass: Finalización',
      date: 'Próximamente',
      location: 'Campo 2',
      image: 'https://images.unsplash.com/photo-1431324155629-1a6d0a11f479?q=80&w=2070&auto=format&fit=crop',
      desc: 'Sesión especial de 3 horas enfocada exclusivamente en técnicas de tiro y definición.'
    }
  ];

  return (
    <div>
      <PageHero title="Eventos y Campus" description="Descubre nuestros campus de verano, torneos y actividades especiales." />

      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
            <FadeIn direction="right">
              <div>
                <h2 className="text-3xl font-bold text-ink-black mb-6">Campus de Verano</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Nuestro Campus de Verano es la oportunidad perfecta para que los jugadores sigan desarrollándose durante las vacaciones escolares en un ambiente profesional y divertido.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Incluye entrenamientos técnico-tácticos, competiciones internas, charlas formativas y actividades lúdicas.
                </p>
              </div>
            </FadeIn>
            <FadeIn direction="left" delay={0.2}>
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-video">
                <img src="https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=1929&auto=format&fit=crop" alt="Campus de Verano" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
            <FadeIn direction="right">
              <div className="order-2 md:order-1 rounded-2xl overflow-hidden shadow-lg aspect-video">
                <img src="https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=1973&auto=format&fit=crop" alt="Stages de Pretemporada" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </FadeIn>
            <FadeIn direction="left" delay={0.2}>
              <div className="order-1 md:order-2">
                <h2 className="text-3xl font-bold text-ink-black mb-6">Stages de Pretemporada</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Prepara la temporada de la mejor manera posible con nuestros stages intensivos de pretemporada.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Enfocados en la preparación física, la prevención de lesiones y la puesta a punto técnico-táctica antes del inicio de las competiciones oficiales.
                </p>
              </div>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
            <FadeIn direction="right">
              <div>
                <h2 className="text-3xl font-bold text-ink-black mb-6">Torneos y Competiciones</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Organizamos y participamos en torneos locales y nacionales para poner en práctica lo aprendido en los entrenamientos.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  La competición es una parte fundamental del desarrollo del jugador, enseñando valores como el trabajo en equipo, el respeto y la gestión de la presión.
                </p>
              </div>
            </FadeIn>
            <FadeIn direction="left" delay={0.2}>
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-video">
                <img src="https://images.unsplash.com/photo-1560272564-c83b66b1ad12?q=80&w=1949&auto=format&fit=crop" alt="Torneos" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div className="order-2 md:order-1 rounded-2xl overflow-hidden shadow-lg aspect-video">
                <img src="https://images.unsplash.com/photo-1431324155629-1a6d0a11f479?q=80&w=2070&auto=format&fit=crop" alt="Eventos Especiales" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </FadeIn>
            <FadeIn direction="left" delay={0.2}>
              <div className="order-1 md:order-2">
                <h2 className="text-3xl font-bold text-ink-black mb-6">Eventos Especiales</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  A lo largo del año organizamos masterclasses, clinics y jornadas de tecnificación específicas para potenciar áreas clave del juego.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Estas sesiones intensivas están dirigidas por entrenadores especialistas y, en ocasiones, contamos con la visita de jugadores profesionales.
                </p>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <Section className="bg-gray-50">
        <Container>
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-ink-black mb-6">Próximos Eventos</h2>
              <p className="text-gray-600">
                Mantente informado sobre nuestras próximas actividades y no pierdas la oportunidad de participar.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {events.map((event, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <Card className="flex flex-col h-full hover:-translate-y-2 transition-transform duration-300">
                  <Card.Section>
                    <img src={event.image} alt={event.title} className="w-full h-48 object-cover" referrerPolicy="no-referrer" />
                  </Card.Section>
                  <div className="flex-grow pt-4">
                    <h3 className="text-xl font-bold text-ink-black mb-3">{event.title}</h3>
                    <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
                      <Calendar size={16} />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                      <MapPin size={16} />
                      <span>{event.location}</span>
                    </div>
                    <p className="text-gray-600 mb-6">{event.desc}</p>
                  </div>
                  <Button component={Link} to="/contacto" variant="light" color="brand" fullWidth>
                    Más Información
                  </Button>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      <CTA 
        title="¿Te interesa algún evento?"
        description="Ponte en contacto con nosotros para reservar tu plaza o solicitar más información."
        buttonText="Contactar Ahora"
        buttonLink="/contacto"
      />
    </div>
  );
}
