import PageHero from '../components/shared/PageHero';
import Section from '../components/shared/Section';
import Container from '../components/shared/Container';
import Card from '../components/shared/Card';
import CTA from '../components/shared/CTA';
import FadeIn from '../components/shared/FadeIn';
import { Activity, Crosshair, Zap, Brain, Footprints, Timer, ChevronDown } from 'lucide-react';
import { ThemeIcon, Button, Accordion } from '@mantine/core';
import { Link } from 'react-router-dom';

export default function Tecnificacion() {
  const skills = [
    { icon: Footprints, title: 'Control Orientado', desc: 'Recepción del balón con intención, preparando la siguiente acción de forma fluida.' },
    { icon: Zap, title: 'Conducción', desc: 'Manejo del balón en carrera, cambios de ritmo, dirección y protección del balón.' },
    { icon: Activity, title: 'Pase', desc: 'Precisión en la entrega, pases cortos, largos, filtrados y cambios de orientación.' },
    { icon: Crosshair, title: 'Finalización', desc: 'Técnicas de tiro, posicionamiento, definición ante el portero y remates.' },
    { icon: Brain, title: 'Toma de Decisiones', desc: 'Lectura del juego, visión periférica y elección de la mejor opción en cada momento.' },
    { icon: Timer, title: 'Velocidad', desc: 'Velocidad de reacción, aceleración y velocidad máxima con y sin balón.' }
  ];

  const faqs = [
    {
      value: 'faq-1',
      title: '¿A partir de qué edad se puede empezar?',
      description: 'Aceptamos jugadores a partir de los 6 años. Los grupos se organizan por edades y niveles para garantizar un aprendizaje adecuado.'
    },
    {
      value: 'faq-2',
      title: '¿Qué material necesito llevar?',
      description: 'Solo necesitas ropa deportiva cómoda, botas de fútbol (preferiblemente multitaco o césped artificial) y una botella de agua. Nosotros proporcionamos todo el material de entrenamiento.'
    },
    {
      value: 'faq-3',
      title: '¿Puedo recuperar una sesión si falto?',
      description: 'Sí, avisando con 24 horas de antelación puedes recuperar la sesión en otro horario disponible dentro del mismo mes.'
    },
    {
      value: 'faq-4',
      title: '¿Los entrenamientos son compatibles con mi club?',
      description: 'Totalmente. Nuestro programa está diseñado como un complemento al entrenamiento de tu club, centrándonos en la mejora individual que a veces es difícil de trabajar en equipo.'
    }
  ];

  return (
    <div>
      <PageHero title="Programa de Tecnificación" description="Desarrolla tus habilidades técnicas, tácticas y físicas con nuestra metodología." />
      
      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div>
                <h2 className="text-3xl font-bold text-ink-black mb-6">¿Qué es la Tecnificación?</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  La tecnificación es un entrenamiento específico y personalizado centrado en la mejora de los fundamentos técnicos y tácticos individuales del jugador.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  A diferencia del entrenamiento en equipo, donde el enfoque es colectivo, aquí ponemos el foco en ti. Analizamos tus movimientos, corregimos detalles y potenciamos tus virtudes mediante la repetición consciente y la simulación de situaciones reales de juego.
                </p>
              </div>
            </FadeIn>
            <FadeIn direction="left" delay={0.2}>
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-video">
                <img src="https://images.unsplash.com/photo-1511886929837-354d827aae26?q=80&w=1964&auto=format&fit=crop" alt="Tecnificación" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <Section className="bg-gray-50">
        <Container>
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-ink-black mb-6">Habilidades que Trabajamos</h2>
              <p className="text-gray-600">
                Nuestro programa aborda todas las áreas clave para el éxito en el campo, formando jugadores completos y versátiles.
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <Card className="h-full hover:-translate-y-2 transition-transform duration-300">
                  <ThemeIcon size={50} radius="md" color="brand" variant="light" className="mb-4">
                    <skill.icon size={24} className="text-fresh-sky" />
                  </ThemeIcon>
                  <h3 className="text-xl font-bold text-ink-black mb-2">{skill.title}</h3>
                  <p className="text-gray-600">{skill.desc}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div className="order-2 md:order-1 rounded-2xl overflow-hidden shadow-lg aspect-video">
                <img src="https://images.unsplash.com/photo-1431324155629-1a6d0a11f479?q=80&w=2070&auto=format&fit=crop" alt="Entrenamiento" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </FadeIn>
            <FadeIn direction="left" delay={0.2}>
              <div className="order-1 md:order-2">
                <h2 className="text-3xl font-bold text-ink-black mb-6">Estructura de Entrenamiento</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Nuestras sesiones de 60-90 minutos están diseñadas para maximizar el tiempo de contacto con el balón y simular situaciones reales de partido.
                </p>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-fresh-sky/10 rounded-full flex items-center justify-center shrink-0 text-fresh-sky font-bold">1</div>
                    <div>
                      <h4 className="font-bold text-ink-black">Calentamiento Cognitivo</h4>
                      <p className="text-sm text-gray-600">Activación física y mental con balón.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-fresh-sky/10 rounded-full flex items-center justify-center shrink-0 text-fresh-sky font-bold">2</div>
                    <div>
                      <h4 className="font-bold text-ink-black">Parte Principal (Técnica)</h4>
                      <p className="text-sm text-gray-600">Ejercicios analíticos y globales del objetivo de la sesión.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-fresh-sky/10 rounded-full flex items-center justify-center shrink-0 text-fresh-sky font-bold">3</div>
                    <div>
                      <h4 className="font-bold text-ink-black">Situación Real (Táctica)</h4>
                      <p className="text-sm text-gray-600">Aplicación de la técnica en situaciones de 1v1, 2v2 o superioridad.</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <Section className="bg-deep-space-blue text-white">
        <Container>
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold mb-6">Paquetes de Entrenamiento</h2>
              <p className="text-gray-300">
                Elige el bono que mejor se adapte a tus necesidades y objetivos.
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeIn delay={0.1}>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-colors h-full flex flex-col">
                <h3 className="text-2xl font-bold mb-2">Sesión Individual</h3>
                <p className="text-gray-400 mb-6">Prueba nuestra metodología o trabaja un aspecto muy específico.</p>
                <div className="text-4xl font-bold text-fresh-sky mb-8">25€</div>
                <div className="mt-auto">
                  <Button component={Link} to="/contacto" fullWidth variant="outline" color="gray" className="border-white/20 text-white hover:bg-white/10">Reservar</Button>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-white rounded-2xl p-8 text-center shadow-2xl relative transform md:-translate-y-4 h-full flex flex-col">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-fresh-sky text-white px-4 py-1 rounded-full text-sm font-bold">RECOMENDADO</div>
                <h3 className="text-2xl font-bold text-ink-black mb-2">Bono 5 Sesiones</h3>
                <p className="text-gray-600 mb-6">Ideal para mantener un ritmo de entrenamiento semanal.</p>
                <div className="text-4xl font-bold text-fresh-sky mb-8">100€</div>
                <div className="mt-auto">
                  <Button component={Link} to="/contacto" fullWidth color="darkBlue" size="md">Reservar</Button>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-colors h-full flex flex-col">
                <h3 className="text-2xl font-bold mb-2">Bono 10 Sesiones</h3>
                <p className="text-gray-400 mb-6">Plan intensivo para una mejora notable a medio plazo.</p>
                <div className="text-4xl font-bold text-fresh-sky mb-8">180€</div>
                <div className="mt-auto">
                  <Button component={Link} to="/contacto" fullWidth variant="outline" color="gray" className="border-white/20 text-white hover:bg-white/10">Reservar</Button>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <Section className="bg-gray-50">
        <Container>
          <div className="max-w-3xl mx-auto">
            <FadeIn>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-ink-black mb-4">Preguntas Frecuentes</h2>
                <p className="text-gray-600">Resolvemos tus dudas sobre el programa de tecnificación.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <Accordion variant="separated" radius="md" chevron={<ChevronDown size={20} />}>
                {faqs.map((item) => (
                  <Accordion.Item key={item.value} value={item.value} className="bg-white border-gray-100">
                    <Accordion.Control className="font-semibold text-ink-black hover:bg-gray-50">{item.title}</Accordion.Control>
                    <Accordion.Panel className="text-gray-600">{item.description}</Accordion.Panel>
                  </Accordion.Item>
                ))}
              </Accordion>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <CTA 
        title="¿Preparado para dar el siguiente paso?"
        description="Reserva tu plaza en nuestro programa de tecnificación y empieza a marcar la diferencia en el campo."
        buttonText="Contactar Ahora"
        buttonLink="/contacto"
      />
    </div>
  );
}
