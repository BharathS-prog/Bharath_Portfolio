import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Entrepreneurship } from './components/Entrepreneurship';
import { Journey } from './components/Journey';
import { CareerReadiness } from './components/CareerReadiness';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { AmbientBackground } from './components/AmbientBackground';
import { NeuralBackground } from './components/NeuralBackground';
import { AIChatbot } from './components/AIChatbot';
import { contactReasons } from './data';

const App: React.FC = () => {
  const [contactReason, setContactReason] = useState<string>(contactReasons[0]);

  const handleSelectContactReason = (reason: string) => {
    setContactReason(reason);
  };

  return (
    <div className="app-container position-relative">
      {/* Lightweight CSS ambient glow (no WebGL) */}
      <AmbientBackground />

      {/* Interactive 3D-perspective neural network canvas */}
      <NeuralBackground />

      {/* Top Sticky Navigation */}
      <Navbar onSelectContactReason={handleSelectContactReason} />

      {/* Main Content Sections */}
      <main id="main-content" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section 0: Hero */}
        <Hero onPartner={() => handleSelectContactReason(contactReasons[1])} />

        {/* Section 1: About Me & Direction */}
        <About />

        {/* Section 2: Featured Projects */}
        <Projects />

        {/* Section 3: Technical Skills */}
        <Skills />

        {/* Section 4: Vyraxon Ventures & Strategic Partnerships */}
        <Entrepreneurship onSelectAction={handleSelectContactReason} />

        {/* Section 5: Roadmap & Journey */}
        <Journey />

        {/* Section 6: Industry Focus & Verified Proof */}
        <CareerReadiness />

        {/* Section 7: Contact */}
        <Contact initialReason={contactReason} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Action */}
      <WhatsAppButton />

      {/* Floating Vyraxon AI Chatbot (bottom-left) */}
      <AIChatbot />
    </div>
  );
};

export default App;
