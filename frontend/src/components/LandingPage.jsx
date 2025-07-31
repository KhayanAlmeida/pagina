import React from 'react';
import Header from './Header';
import HeroSection from './HeroSection';
import BenefitsSection from './BenefitsSection';
import ProductSection from './ProductSection';
import TestimonialsSection from './TestimonialsSection';
import GuaranteeSection from './GuaranteeSection';
import Footer from './Footer';

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <BenefitsSection />
      <ProductSection />
      <TestimonialsSection />
      <GuaranteeSection />
      <Footer />
    </div>
  );
};

export default LandingPage;