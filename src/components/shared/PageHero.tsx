import Container from './Container';

interface PageHeroProps {
  title: string;
  description?: string;
  backgroundImage?: string;
}

export default function PageHero({ 
  title, 
  description, 
  backgroundImage = "https://images.unsplash.com/photo-1518605368461-1e1e38ce8ba6?q=80&w=2070&auto=format&fit=crop" 
}: PageHeroProps) {
  return (
    <div className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-deep-space-blue">
      <div className="absolute inset-0 z-0">
        <img 
          src={backgroundImage} 
          alt={title} 
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-space-blue to-transparent"></div>
      </div>
      
      <Container className="relative z-10 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
          {title}
        </h1>
        {description && (
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            {description}
          </p>
        )}
      </Container>
    </div>
  );
}
