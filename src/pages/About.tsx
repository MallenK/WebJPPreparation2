import PageHero from '../components/shared/PageHero';
import Section from '../components/shared/Section';
import Container from '../components/shared/Container';
import Card from '../components/shared/Card';
import CTA from '../components/shared/CTA';
import FadeIn from '../components/shared/FadeIn';
import { Target, Heart, TrendingUp, ShieldCheck, Eye, BookOpen, Award } from 'lucide-react';
import { ThemeIcon } from '@mantine/core';

export default function About() {
  const values = [
    { icon: ShieldCheck, title: 'Disciplina', desc: 'La base de cualquier deportista de éxito. Fomentamos el respeto y la constancia.' },
    { icon: Target, title: 'Esfuerzo', desc: 'Trabajamos duro en cada sesión para alcanzar nuestras metas y superar límites.' },
    { icon: TrendingUp, title: 'Mejora Continua', desc: 'Siempre buscando ser mejores que ayer, analizando y corrigiendo detalles.' },
    { icon: Heart, title: 'Pasión por el Fútbol', desc: 'Amamos lo que hacemos y lo transmitimos en el campo en cada entrenamiento.' }
  ];

  return (
    <div>
      <PageHero title="Sobre JP Preparation" description="Conoce nuestra historia, filosofía y los valores que nos impulsan." />
      
      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div>
                <h2 className="text-3xl font-bold text-ink-black mb-6">Nuestra Historia</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  JP Preparation nació con la misión de ofrecer un entrenamiento de calidad profesional a jugadores de todas las edades y niveles. Todo comenzó cuando un grupo de entrenadores apasionados decidió crear un espacio donde el talento pudiera desarrollarse con la guía adecuada.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  A lo largo de los años, hemos crecido y evolucionado, pero nuestra esencia sigue siendo la misma: proporcionar las herramientas necesarias para que cada jugador alcance su máximo potencial.
                </p>
              </div>
            </FadeIn>
            <FadeIn direction="left" delay={0.2}>
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-video">
                <img src="https://images.unsplash.com/photo-1518605368461-1e1e38ce8ba6?q=80&w=2070&auto=format&fit=crop" alt="Historia JP Preparation" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <Section className="bg-deep-space-blue text-white">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div className="order-2 md:order-1 rounded-2xl overflow-hidden shadow-lg aspect-video">
                <img src="https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=1929&auto=format&fit=crop" alt="Visión" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </FadeIn>
            <FadeIn direction="left" delay={0.2}>
              <div className="order-1 md:order-2">
                <div className="flex items-center gap-4 mb-6">
                  <ThemeIcon size={50} radius="md" color="brand" variant="light">
                    <Eye size={24} className="text-fresh-sky" />
                  </ThemeIcon>
                  <h2 className="text-3xl font-bold">Nuestra Visión</h2>
                </div>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Aspiramos a ser la academia de tecnificación de referencia a nivel nacional, reconocida por la excelencia de nuestros programas y el éxito de nuestros jugadores.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Queremos crear un entorno donde la innovación deportiva y los valores humanos vayan de la mano, formando no solo grandes futbolistas, sino también grandes personas.
                </p>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <ThemeIcon size={50} radius="md" color="brand" variant="light">
                    <BookOpen size={24} className="text-fresh-sky" />
                  </ThemeIcon>
                  <h2 className="text-3xl font-bold text-ink-black">Metodología</h2>
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Nuestra metodología se basa en el aprendizaje significativo. No solo enseñamos cómo hacer un movimiento, sino por qué y cuándo hacerlo.
                </p>
                <ul className="space-y-4 text-gray-600">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-fresh-sky mt-2 shrink-0"></div>
                    <span><strong>Análisis individual:</strong> Evaluamos las fortalezas y áreas de mejora de cada jugador.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-fresh-sky mt-2 shrink-0"></div>
                    <span><strong>Progresión didáctica:</strong> Ejercicios que van de lo simple a lo complejo.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-fresh-sky mt-2 shrink-0"></div>
                    <span><strong>Simulación de juego:</strong> Transferencia de las habilidades técnicas a situaciones reales de partido.</span>
                  </li>
                </ul>
              </div>
            </FadeIn>
            <FadeIn direction="left" delay={0.2}>
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-video">
                <img src="https://images.unsplash.com/photo-1431324155629-1a6d0a11f479?q=80&w=2070&auto=format&fit=crop" alt="Metodología" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <Section className="bg-gray-50">
        <Container>
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-ink-black mb-6">Nuestros Valores</h2>
              <p className="text-gray-600">
                Estos son los pilares fundamentales sobre los que construimos nuestra academia y formamos a nuestros jugadores.
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <Card className="text-center h-full hover:-translate-y-2 transition-transform duration-300">
                  <ThemeIcon size={60} radius="md" color="brand" variant="light" className="mx-auto mb-6">
                    <val.icon size={30} className="text-fresh-sky" />
                  </ThemeIcon>
                  <h3 className="text-xl font-bold text-ink-black mb-3">{val.title}</h3>
                  <p className="text-gray-600">{val.desc}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <FadeIn>
            <div className="bg-white border border-gray-100 shadow-xl rounded-3xl p-8 md:p-12 text-center max-w-4xl mx-auto relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-fresh-sky to-cerulean"></div>
              <Award size={60} className="text-fresh-sky mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-ink-black mb-6">Años de Experiencia</h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Llevamos más de una década dedicados a la formación de futbolistas. Durante este tiempo, hemos perfeccionado nuestros métodos y hemos visto a cientos de jugadores alcanzar sus objetivos, desde mejorar en sus equipos locales hasta dar el salto a canteras profesionales.
              </p>
            </div>
          </FadeIn>
        </Container>
      </Section>

      <CTA 
        title="¿Quieres entrenar con nosotros?"
        description="Descubre nuestros programas de tecnificación y elige el que mejor se adapte a ti."
        buttonText="Ver Programas"
        buttonLink="/tecnificacion"
      />
    </div>
  );
}
