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
import { DEFAULT_CONTACT_REASON } from './data';

const App: React.FC = () => {
  const [contactReason, setContactReason] = useState<string>(DEFAULT_CONTACT_REASON);

  const handleSelectContactReason = (reason: string) => {
    setContactReason(reason);
  };

  return (
    <div className="app-container">
      {/* Lightweight ambient glow background (CSS only, no WebGL) */}
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-glow ambient-glow-top" />
        <div className="ambient-glow ambient-glow-side" />
        <div className="ambient-grid" />
      </div>

      {/* Top Sticky Navigation */}
      <Navbar onSelectContactReason={handleSelectContactReason} />

      {/* Main Content Sections */}
      <main id="main-content">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Entrepreneurship onSelectAction={handleSelectContactReason} />
        <Journey />
        <CareerReadiness />
        <Contact initialReason={contactReason} />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;
