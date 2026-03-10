import { CheckCircle2 } from 'lucide-react';
import Section from '../shared/Section';
import Container from '../shared/Container';
import ButtonPrimary from '../shared/ButtonPrimary';
import FadeIn from '../shared/FadeIn';

export default function TrainingPreview() {
  const benefits = [
    'Evaluación inicial del jugador',
    'Plan de entrenamiento personalizado',
    'Análisis en vídeo de gestos técnicos',
    'Informes de progreso mensuales',
  ];

  return (
    <Section className="bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn direction="right">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-ink-black mb-6">
                Programas de Entrenamiento
              </h2>
              <p className="text-gray-600 mb-8 text-lg">
                Ofrecemos diferentes modalidades de entrenamiento adaptadas a las necesidades y objetivos de cada jugador, desde sesiones individuales hasta grupos reducidos.
              </p>

              <div className="space-y-4 mb-10">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="text-fresh-sky shrink-0 mt-1" size={20} />
                    <span className="text-gray-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>

              <ButtonPrimary to="/tecnificacion" size="lg" radius="md">
                Ver programas
              </ButtonPrimary>
            </div>
          </FadeIn>
          <FadeIn direction="left" delay={0.2}>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1431324155629-1a6d0a11f479?q=80&w=2070&auto=format&fit=crop" 
                  alt="Entrenamiento en el campo" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
