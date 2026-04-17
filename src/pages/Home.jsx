import React from 'react';
import Navbar from '../components/sds/Navbar';
import HeroSection from '../components/sds/HeroSection';
import ServicesSection from '../components/sds/ServicesSection';
import AboutSection from '../components/sds/AboutSection';
import TeamSection from '../components/sds/TeamSection';
import ContactSection from '../components/sds/ContactSection';
import OptInPolicy from '../components/sds/OptInPolicy';
import Footer from '../components/sds/Footer';

const IMAGES = {
  hero: 'https://media.base44.com/images/public/69cce36d32434ff0862d651b/a32823e80_generated_f8a9d570.png',
  landscaping: 'https://media.base44.com/images/public/69cce36d32434ff0862d651b/2972aa4ab_generated_25849900.png',
  irrigation: 'https://media.base44.com/images/public/69cce36d32434ff0862d651b/d557c75b4_generated_b18cc738.png',
  maintenance: 'https://media.base44.com/images/public/69cce36d32434ff0862d651b/9a3f93502_generated_9a79cd11.png',
  repair: 'https://media.base44.com/images/public/69cce36d32434ff0862d651b/c02a148ca_generated_6645f977.png',
  team: 'https://media.base44.com/images/public/69cce36d32434ff0862d651b/42711917d_generated_d91b4f90.png',
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection heroImage={IMAGES.hero} />
      <ServicesSection
        images={{
          landscaping: IMAGES.landscaping,
          maintenance: IMAGES.maintenance,
          repair: IMAGES.repair,
        }}
      />
      <AboutSection irrigationImage={IMAGES.irrigation} />
      <TeamSection teamImage={IMAGES.team} />
      <ContactSection />
      <OptInPolicy />
      <Footer />
    </div>
  );
}