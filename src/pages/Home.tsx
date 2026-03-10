import Hero from '../components/home/Hero';
import ValueProposition from '../components/home/ValueProposition';
import AboutPreview from '../components/home/AboutPreview';
import IntroSection from '../components/home/IntroSection';
import MethodologySection from '../components/home/MethodologySection';
import TrainingPreview from '../components/home/TrainingPreview';
import TrainersPreview from '../components/home/TrainersPreview';
import ResultsSection from '../components/home/ResultsSection';
import GalleryPreview from '../components/home/GalleryPreview';
import CTASection from '../components/home/CTASection';

export default function Home() {
  return (
    <div>
      <Hero />
      <ValueProposition />
      <AboutPreview />
      <IntroSection />
      <MethodologySection />
      <TrainingPreview />
      <TrainersPreview />
      <ResultsSection />
      <GalleryPreview />
      <CTASection />
    </div>
  );
}
