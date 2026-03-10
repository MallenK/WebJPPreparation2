import Section from '../shared/Section';
import Container from '../shared/Container';
import FadeIn from '../shared/FadeIn';
import { Target, Shield, Trophy } from 'lucide-react';

export default function ValueProposition() {
  return (
    <Section className="bg-ink-black text-white py-20">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <FadeIn delay={0.1}>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-fresh-sky/20 rounded-full flex items-center justify-center mb-6">
                <Target size={32} className="text-fresh-sky" />
              </div>
              <h3 className="text-xl font-bold mb-4">Entrenamiento Específico</h3>
              <p className="text-gray-400">
                Sesiones diseñadas a medida para potenciar tus habilidades técnicas y tácticas de forma individualizada.
              </p>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-fresh-sky/20 rounded-full flex items-center justify-center mb-6">
                <Shield size={32} className="text-fresh-sky" />
              </div>
              <h3 className="text-xl font-bold mb-4">Metodología Profesional</h3>
              <p className="text-gray-400">
                Aplicamos los mismos métodos de trabajo que las mejores canteras del fútbol profesional.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-fresh-sky/20 rounded-full flex items-center justify-center mb-6">
                <Trophy size={32} className="text-fresh-sky" />
              </div>
              <h3 className="text-xl font-bold mb-4">Resultados Visibles</h3>
              <p className="text-gray-400">
                Mejora tu rendimiento en el campo desde las primeras semanas con nuestro seguimiento continuo.
              </p>
            </div>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
