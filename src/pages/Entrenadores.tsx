import PageHero from '../components/shared/PageHero';
import Section from '../components/shared/Section';
import Container from '../components/shared/Container';
import Card from '../components/shared/Card';
import CTA from '../components/shared/CTA';
import FadeIn from '../components/shared/FadeIn';
import { Image, Text, Group, Badge } from '@mantine/core';
import { Lightbulb, Users, Target } from 'lucide-react';

export default function Entrenadores() {
  const trainers = [
    {
      name: 'Javier Pérez',
      role: 'Director Deportivo',
      image: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=1780&auto=format&fit=crop',
      badges: ['UEFA Pro', 'Ex-jugador profesional']
    },
    {
      name: 'Carlos Martínez',
      role: 'Entrenador de Tecnificación',
      image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=1770&auto=format&fit=crop',
      badges: ['Nivel II', 'Especialista Técnico']
    },
    {
      name: 'Laura Gómez',
      role: 'Preparadora Física',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop',
      badges: ['INEF', 'Alto Rendimiento']
    },
    {
      name: 'Miguel Ángel',
      role: 'Entrenador de Porteros',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop',
      badges: ['Especialista Porteros', 'Nivel I']
    }
  ];

  return (
    <div>
      <PageHero title="Equipo de Entrenadores" description="Conoce a los profesionales que te ayudarán a alcanzar tu máximo nivel." />
      
      <Section>
        <Container>
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-ink-black mb-6">Nuestro Staff Técnico</h2>
              <p className="text-gray-600">
                Contamos con un equipo de entrenadores altamente cualificados, con experiencia en el fútbol profesional y formativo. Su pasión y dedicación son la clave de nuestro éxito.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trainers.map((trainer, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <Card className="h-full hover:-translate-y-2 transition-transform duration-300">
                  <Card.Section>
                    <Image
                      src={trainer.image}
                      height={280}
                      alt={trainer.name}
                      referrerPolicy="no-referrer"
                    />
                  </Card.Section>

                  <Group justify="space-between" mt="md" mb="xs">
                    <Text fw={700} size="lg" className="font-heading">{trainer.name}</Text>
                  </Group>

                  <Text size="sm" c="dimmed" mb="md">
                    {trainer.role}
                  </Text>

                  <Group gap="xs">
                    {trainer.badges.map(badge => (
                      <Badge key={badge} color="brand" variant="light">
                        {badge}
                      </Badge>
                    ))}
                  </Group>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-deep-space-blue text-white">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div>
                <h2 className="text-3xl font-bold mb-6">Experiencia y Profesionalidad</h2>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Nuestros entrenadores no solo tienen la titulación necesaria, sino que también cuentan con años de experiencia trabajando con jugadores de todas las edades.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Entienden las necesidades individuales de cada deportista y saben cómo motivarlos para que den lo mejor de sí mismos. Han formado parte de canteras profesionales y aplican ese mismo nivel de exigencia en nuestra academia.
                </p>
              </div>
            </FadeIn>
            <FadeIn direction="left" delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img src="https://images.unsplash.com/photo-1511886929837-354d827aae26?q=80&w=1964&auto=format&fit=crop" alt="Entrenador 1" className="w-full h-48 object-cover rounded-2xl" referrerPolicy="no-referrer" />
                  <img src="https://images.unsplash.com/photo-1431324155629-1a6d0a11f479?q=80&w=2070&auto=format&fit=crop" alt="Entrenador 2" className="w-full h-32 object-cover rounded-2xl" referrerPolicy="no-referrer" />
                </div>
                <div className="space-y-4 pt-8">
                  <img src="https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=1929&auto=format&fit=crop" alt="Entrenador 3" className="w-full h-32 object-cover rounded-2xl" referrerPolicy="no-referrer" />
                  <img src="https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=1973&auto=format&fit=crop" alt="Entrenador 4" className="w-full h-48 object-cover rounded-2xl" referrerPolicy="no-referrer" />
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <Section className="bg-gray-50">
        <Container>
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-ink-black mb-6">Nuestra Filosofía de Entrenamiento</h2>
              <p className="text-gray-600">
                Creemos en un enfoque integral donde el jugador es el centro del proceso de aprendizaje.
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeIn delay={0.1}>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center h-full">
                <div className="w-16 h-16 bg-fresh-sky/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target size={32} className="text-fresh-sky" />
                </div>
                <h3 className="text-xl font-bold text-ink-black mb-4">Exigencia Positiva</h3>
                <p className="text-gray-600">Buscamos el máximo rendimiento a través de la motivación y el refuerzo positivo, creando un ambiente donde equivocarse es parte del aprendizaje.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center h-full">
                <div className="w-16 h-16 bg-fresh-sky/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Lightbulb size={32} className="text-fresh-sky" />
                </div>
                <h3 className="text-xl font-bold text-ink-black mb-4">Descubrimiento Guiado</h3>
                <p className="text-gray-600">No damos todas las respuestas. Planteamos situaciones para que el jugador piense, decida y encuentre la mejor solución por sí mismo.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center h-full">
                <div className="w-16 h-16 bg-fresh-sky/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users size={32} className="text-fresh-sky" />
                </div>
                <h3 className="text-xl font-bold text-ink-black mb-4">Cercanía</h3>
                <p className="text-gray-600">Mantenemos una comunicación abierta y constante con los jugadores y sus familias para asegurar un desarrollo integral.</p>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <CTA 
        title="Entrena con los mejores"
        description="Únete a JP Preparation y aprende de profesionales con experiencia."
        buttonText="Contactar Ahora"
        buttonLink="/contacto"
      />
    </div>
  );
}
