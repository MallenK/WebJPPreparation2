import Section from '../shared/Section';
import Container from '../shared/Container';
import FadeIn from '../shared/FadeIn';

export default function MethodologySection() {
  return (
    <Section className="bg-deep-space-blue text-white">
      <Container>
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Nuestra Metodología</h2>
            <p className="text-xl text-gray-300 mb-8">
              En JP Preparation no solo entrenamos, formamos. Nuestro programa está diseñado para identificar tus áreas de mejora y potenciar tus virtudes mediante ejercicios específicos de alta intensidad.
            </p>
            <p className="font-accent text-3xl text-fresh-sky">
              "El talento depende de la inspiración, pero el esfuerzo depende de cada uno."
            </p>
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
