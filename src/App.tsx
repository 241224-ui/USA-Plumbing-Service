/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EmergencySection } from './components/EmergencySection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ReviewsSection } from './components/ReviewsSection';
import { GallerySection } from './components/GallerySection';
import { LocationSection } from './components/LocationSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { PipeDivider } from './components/PipeDivider';
import { EmergencyModal } from './components/EmergencyModal';
import { EstimateCalculatorModal } from './components/EstimateCalculatorModal';
import { MobileEmergencyBar } from './components/MobileEmergencyBar';

export default function App() {
  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false);
  const [estimateModalOpen, setEstimateModalOpen] = useState(false);

  const handleOpenEmergency = () => {
    setEmergencyModalOpen(true);
  };

  const handleCloseEmergency = () => {
    setEmergencyModalOpen(false);
  };

  const handleOpenEstimate = () => {
    setEstimateModalOpen(true);
  };

  const handleCloseEstimate = () => {
    setEstimateModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#070b12] text-slate-100 font-sans relative selection:bg-[#ff6200] selection:text-white pb-16 lg:pb-0">
      
      {/* Sticky Navigation Bar */}
      <Navbar
        onOpenEmergency={handleOpenEmergency}
        onOpenEstimate={handleOpenEstimate}
      />

      {/* Main Website Sections */}
      <main>
        {/* 1. Cinematic Hero Section with 3D Background */}
        <Hero
          onOpenEmergency={handleOpenEmergency}
          onOpenEstimate={handleOpenEstimate}
        />

        {/* Pipe Transition to Emergency Section */}
        <PipeDivider label="Emergency Fast-Track" withValve={true} withDroplet={true} />

        {/* 2. Urgent 24/7 Emergency Service Section */}
        <EmergencySection
          onOpenEmergency={handleOpenEmergency}
        />

        {/* Pipe Transition to Services */}
        <PipeDivider label="Residential Service Manifold" withValve={true} withDroplet={true} />

        {/* 3. Comprehensive Services Catalog */}
        <ServicesSection
          onOpenEmergency={handleOpenEmergency}
          onOpenEstimate={handleOpenEstimate}
        />

        {/* Pipe Transition to Process */}
        <PipeDivider label="How We Work" withValve={true} withDroplet={false} />

        {/* 4. Four-Step Work Process */}
        <ProcessSection />

        {/* Pipe Transition to Why Us */}
        <PipeDivider label="Local Trust Standards" withValve={true} withDroplet={true} />

        {/* 5. Why Choose USA Plumbing Service */}
        <WhyChooseUs
          onOpenEmergency={handleOpenEmergency}
        />

        {/* Pipe Transition to Reviews */}
        <PipeDivider label="Verified 3.9★ Google Reviews" withValve={true} withDroplet={false} />

        {/* 6. Customer Reviews & Testimonials Carousel */}
        <ReviewsSection />

        {/* Pipe Transition to Gallery */}
        <PipeDivider label="Field Craftsmanship & Tools" withValve={true} withDroplet={true} />

        {/* 7. Interactive Lightbox Photo Gallery */}
        <GallerySection />

        {/* Pipe Transition to Location */}
        <PipeDivider label="Rancho Cucamonga Dispatch Center" withValve={true} withDroplet={false} />

        {/* 8. Google Maps Location & Service Area */}
        <LocationSection />

        {/* Pipe Transition to About */}
        <PipeDivider label="Community Heritage" withValve={true} withDroplet={true} />

        {/* 9. Warm Local Business About Section */}
        <AboutSection
          onOpenEmergency={handleOpenEmergency}
          onOpenEstimate={handleOpenEstimate}
        />

        {/* Pipe Transition to Contact */}
        <PipeDivider label="Direct Contact Line" withValve={true} withDroplet={true} />

        {/* 10. Contact & Estimate Form Section */}
        <ContactSection
          onOpenEmergency={handleOpenEmergency}
        />

        {/* 11. FAQ & Preparedness Section */}
        <FaqSection />
      </main>

      {/* Website Footer */}
      <Footer />

      {/* Interactive Priority Emergency Modal */}
      <EmergencyModal
        isOpen={emergencyModalOpen}
        onClose={handleCloseEmergency}
      />

      {/* Interactive Free Estimate Calculator Modal */}
      <EstimateCalculatorModal
        isOpen={estimateModalOpen}
        onClose={handleCloseEstimate}
      />

      {/* Persistent Mobile Emergency Bar (Call Now & Dispatch) */}
      <MobileEmergencyBar
        onOpenEmergency={handleOpenEmergency}
      />

    </div>
  );
}

