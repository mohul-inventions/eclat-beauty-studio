import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PageIntro } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { SignatureExperience } from './components/SignatureExperience';
import { TransformationGallery } from './components/TransformationGallery';
import { BridalSection } from './components/BridalSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';

export function App() {
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleBookService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#08090D] text-[#F5F5F5] editorial-grain">
        <PageIntro />
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ServicesSection onSelectService={handleBookService} />
          <SignatureExperience />
          <TransformationGallery />
          <BridalSection onBookBridal={() => handleBookService('Bridal Makeup')} />
          <TestimonialsSection />
          <BookingSection preselectedService={selectedService} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
