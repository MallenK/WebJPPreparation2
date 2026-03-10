import Section from '../shared/Section';
import Container from '../shared/Container';
import FadeIn from '../shared/FadeIn';
import ButtonPrimary from '../shared/ButtonPrimary';

export default function AboutPreview() {
  return (
    <Section className="py-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn direction="right">
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1935&auto=format&fit=crop" 
                  alt="Entrenamiento JP Preparation" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hidden md:block">
                <p className="text-4xl font-bold text-fresh-sky mb-1">+10</p>
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wider">Años de experiencia</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.2}>
            <div>
              <p className="font-accent text-fresh-sky text-2xl mb-4">Nuestra Filosofía</p>
              <h2 className="text-4xl md:text-5xl font-bold text-ink-black mb-6 leading-tight">
                Formamos jugadores, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-deep-space-blue to-fresh-sky">
                  construimos futuro
                </span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                En JP Preparation no solo enseñamos a jugar al fútbol. Transmitimos valores, disciplina y la pasión necesaria para alcanzar el éxito tanto dentro como fuera del campo.
              </p>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                Nuestra academia nació con el objetivo de acercar el entrenamiento profesional a jugadores de todas las edades, proporcionando las herramientas necesarias para que cada uno alcance su máximo potencial.
              </p>
              <ButtonPrimary to="/sobre-jp-preparation" size="lg">
                Conoce nuestra historia
              </ButtonPrimary>
            </div>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
