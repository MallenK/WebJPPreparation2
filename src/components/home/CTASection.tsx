import Section from '../shared/Section';
import Container from '../shared/Container';
import ButtonPrimary from '../shared/ButtonPrimary';

export default function CTASection() {
  return (
    <Section className="bg-deep-space-blue relative overflow-hidden py-24">
      {/* Abstract background shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-10">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[150%] bg-fresh-sky rounded-full blur-3xl transform rotate-12"></div>
        <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[150%] bg-cerulean rounded-full blur-3xl transform -rotate-12"></div>
      </div>

      <Container className="relative z-10 text-center max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          ¿Listo para llevar tu juego al siguiente nivel?
        </h2>
        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          Únete a JP Preparation y empieza a entrenar como un profesional. Plazas limitadas para garantizar la calidad del entrenamiento.
        </p>
        <ButtonPrimary 
          to="/contacto" 
          size="xl" 
          radius="md"
          className="hover:scale-105 transition-transform"
        >
          Solicita información ahora
        </ButtonPrimary>
      </Container>
    </Section>
  );
}
