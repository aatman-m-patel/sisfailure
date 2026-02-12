import { Navigation } from './sections/Navigation';
import { Hero } from './sections/Hero';
import { TrustedBy } from './sections/TrustedBy';
import { Problem } from './sections/Problem';
import { Features } from './sections/Features';
import { Architecture } from './sections/Architecture';
import { HowItWorks } from './sections/HowItWorks';
import { Results } from './sections/Results';
import { FeatureImportance } from './sections/FeatureImportance';
import { Team } from './sections/Team';
import { CTA } from './sections/CTA';
import { Footer } from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <main>
        <Hero />
        <TrustedBy />
        <Problem />
        <Features />
        <Architecture />
        <HowItWorks />
        <Results />
        <FeatureImportance />
        <Team />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
