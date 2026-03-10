import { Button } from '@mantine/core';
import { Link } from 'react-router-dom';
import Section from '../shared/Section';
import Container from '../shared/Container';
import FadeIn from '../shared/FadeIn';

export default function GalleryPreview() {
  const images = [
    'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1935&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?q=80&w=1931&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1431324155629-1a6d0a11f479?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1553152531-70ed5041f74d?q=80&w=1964&auto=format&fit=crop',
  ];

  return (
    <Section className="bg-white">
      <Container>
        <FadeIn>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-ink-black mb-4">JP Preparation en Acción</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Un vistazo a nuestros entrenamientos, instalaciones y la dedicación de nuestros jugadores.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {images.map((src, index) => (
            <FadeIn 
              key={index} 
              delay={index * 0.1}
              className={`rounded-xl overflow-hidden ${index === 0 || index === 3 ? 'md:col-span-2 md:row-span-2 aspect-square md:aspect-auto' : 'aspect-square'}`}
            >
              <img 
                src={src} 
                alt={`Galería ${index + 1}`} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.4}>
          <div className="text-center">
            <Button component={Link} to="/galeria" variant="subtle" color="darkBlue" size="lg">
              Ver galería completa
            </Button>
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
