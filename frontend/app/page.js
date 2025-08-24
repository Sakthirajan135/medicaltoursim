import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import ProceduresSection from '../components/ProceduresSection';
import DestinationsSection from '../components/DestinationsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import CalculatorSection from '../components/CalculatorSection';
import CTASection from '../components/CTASection';
import StatsSection from '../components/StatsSection';
import TrustSection from '../components/TrustSection';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Trust & Safety Section */}
      <TrustSection />
      
      {/* Stats Section */}
      <StatsSection />
      
      {/* Features Section */}
      <FeaturesSection />
      
      {/* Featured Procedures */}
      <ProceduresSection />
      
      {/* Featured Destinations */}
      <DestinationsSection />
      
      {/* Cost Calculator */}
      <CalculatorSection />
      
      {/* Patient Testimonials */}
      <TestimonialsSection />
      
      {/* Call to Action */}
      <CTASection />
    </main>
  );
}