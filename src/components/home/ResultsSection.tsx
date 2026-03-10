import Section from '../shared/Section';
import Container from '../shared/Container';
import FadeIn from '../shared/FadeIn';

export default function ResultsSection() {
  const stats = [
    { number: '+500', label: 'Jugadores Formados' },
    { number: '15', label: 'Torneos Ganados' },
    { number: '100%', label: 'Compromiso' },
    { number: '+50', label: 'Equipos Colaboradores' }
  ];

  return (
    <Section className="bg-gradient-to-br from-deep-space-blue to-ink-black text-white py-24 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img 
          src="https://images.unsplash.com/photo-1518091043644-c1d4457512c6?q=80&w=1931&auto=format&fit=crop" 
          alt="Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <Container className="relative z-10">
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Resultados que Hablan</h2>
            <p className="text-xl text-gray-300">
              Nuestro trabajo se refleja en el progreso de nuestros jugadores y en los éxitos conseguidos a lo largo de los años.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="text-center p-6 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors">
                <div className="text-4xl md:text-5xl font-bold text-fresh-sky mb-2">{stat.number}</div>
                <div className="text-sm md:text-base font-medium text-gray-300 uppercase tracking-wider">{stat.label}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </Section>
  );
}
