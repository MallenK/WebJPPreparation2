import { ThemeIcon } from '@mantine/core';
import { Target, Users, Activity, Brain } from 'lucide-react';
import Section from '../shared/Section';
import Container from '../shared/Container';
import FadeIn from '../shared/FadeIn';

export default function IntroSection() {
  const features = [
    {
      icon: Target,
      title: 'Precisión Técnica',
      description: 'Mejora tu control, pase y tiro con ejercicios específicos diseñados para perfeccionar tu técnica individual.'
    },
    {
      icon: Brain,
      title: 'Inteligencia Táctica',
      description: 'Aprende a leer el juego, tomar mejores decisiones y entender tu rol en diferentes situaciones de partido.'
    },
    {
      icon: Activity,
      title: 'Preparación Física',
      description: 'Desarrolla la fuerza, velocidad y resistencia necesarias para competir al máximo nivel durante los 90 minutos.'
    },
    {
      icon: Users,
      title: 'Atención Personalizada',
      description: 'Grupos reducidos para garantizar correcciones constantes y un seguimiento detallado de tu evolución.'
    }
  ];

  return (
    <Section className="bg-gray-50">
      <Container>
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-ink-black mb-4">¿Por qué elegir JP Preparation?</h2>
            <p className="text-gray-600">
              Nuestra metodología integral aborda todos los aspectos del juego para formar futbolistas completos y preparados para la competición.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow h-full">
                <ThemeIcon size={60} radius="md" color="brand" variant="light" className="mb-6">
                  <feature.icon size={30} className="text-fresh-sky" />
                </ThemeIcon>
                <h3 className="text-xl font-semibold text-ink-black mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </Section>
  );
}
