import PageHero from '../components/shared/PageHero';
import Section from '../components/shared/Section';
import Container from '../components/shared/Container';
import CTA from '../components/shared/CTA';
import FadeIn from '../components/shared/FadeIn';

export default function Galeria() {
  const images = [
    'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1935&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?q=80&w=1931&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1431324155629-1a6d0a11f479?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1553152531-70ed5041f74d?q=80&w=1964&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1511886929837-354d827aae26?q=80&w=1964&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=1929&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=1973&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?q=80&w=1949&auto=format&fit=crop',
  ];

  return (
    <div>
      <PageHero title="Instalaciones y Galería" description="Descubre cómo son nuestros entrenamientos y vive la experiencia JP Preparation." />
      
      <Section className="bg-gray-50">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <FadeIn direction="right">
              <div>
                <h2 className="text-3xl font-bold text-ink-black mb-6">Nuestras Instalaciones</h2>
                <p className="text-gray-600 mb-4">
                  En JP Preparation contamos con instalaciones de primer nivel para garantizar que nuestros jugadores puedan desarrollar su máximo potencial en las mejores condiciones.
                </p>
                <p className="text-gray-600 mb-4">
                  Nuestros entrenamientos se realizan en campos de césped artificial de última generación, que ofrecen una superficie de juego perfecta en cualquier época del año.
                </p>
                <ul className="space-y-2 text-gray-600 list-disc list-inside">
                  <li>Campos de fútbol 11 y fútbol 7</li>
                  <li>Material de entrenamiento profesional</li>
                  <li>Vestuarios equipados</li>
                  <li>Zona de calentamiento específica</li>
                </ul>
              </div>
            </FadeIn>
            <FadeIn direction="left" delay={0.2}>
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-video">
                <img src="https://images.unsplash.com/photo-1518091043644-c1d4457512c6?q=80&w=1931&auto=format&fit=crop" alt="Instalaciones" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl font-bold text-ink-black mb-4">Galería de Entrenamientos</h2>
              <p className="text-gray-600">
                Un vistazo a nuestras sesiones de tecnificación y el esfuerzo de nuestros jugadores.
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((src, index) => (
              <FadeIn key={index} delay={index * 0.05}>
                <div className="aspect-square rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <img 
                    src={src} 
                    alt={`Entrenamiento ${index + 1}`} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      <CTA 
        title="¿Quieres ser parte de nuestra galería?"
        description="Apúntate a nuestros entrenamientos y demuestra tu talento en el campo."
        buttonText="Contactar Ahora"
        buttonLink="/contacto"
      />
    </div>
  );
}
