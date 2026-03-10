import { Image, Text, Group, Badge, Button } from '@mantine/core';
import { Link } from 'react-router-dom';
import Section from '../shared/Section';
import Container from '../shared/Container';
import Card from '../shared/Card';
import FadeIn from '../shared/FadeIn';

export default function TrainersPreview() {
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
    }
  ];

  return (
    <Section className="bg-gray-50">
      <Container>
        <FadeIn>
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-ink-black mb-4">Conoce a nuestro equipo</h2>
              <p className="text-gray-600">
                Profesionales titulados con amplia experiencia en la formación y desarrollo de futbolistas de todas las categorías.
              </p>
            </div>
            <Button component={Link} to="/entrenadores" variant="outline" color="darkBlue" radius="md">
              Ver todo el equipo
            </Button>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <Card className="h-full hover:-translate-y-2 transition-transform duration-300">
                <Card.Section>
                  <Image
                    src={trainer.image}
                    height={240}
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
  );
}
