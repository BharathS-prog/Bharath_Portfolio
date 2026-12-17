import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowDown, ArrowRight, CheckCircle2, FileText, Rocket, Sparkles } from 'lucide-react';
import { profileInfo } from '../data';
import profileImg from '../assets/profile.png';
import { Tilt3D } from './Tilt3D';

interface HeroProps {
  onPartner?: () => void;
}

const LIVE_PRODUCTS = [
  'AI Exam & Office Guardian',
  'AI Job Provided Portal',
  'FuelGuard AI',
];

export const Hero: React.FC<HeroProps> = ({ onPartner }) => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.06 },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 18, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left: Copy & CTAs */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            {/* Top Pills */}
            <motion.div variants={itemVariants} className="d-flex flex-wrap gap-2 mb-3">
              {profileInfo.badges.map((badge) => (
                <div key={badge} className="identity-badge">
                  <span className="identity-badge-dot" />
                  <span>{badge}</span>
                </div>
              ))}
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={itemVariants} className="hero-headline">
              Building <span className="hero-headline-gradient">Production AI Systems</span> &amp; Autonomous
              Software.
            </motion.h1>

            {/* Subheadline */}
            <motion.p variants={itemVariants} className="hero-subhead mb-4">
              {profileInfo.tagline}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="d-flex flex-wrap align-items-center gap-2 gap-sm-3">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="btn-futuristic btn-futuristic-primary"
              >
                <Rocket size={17} />
                <span>Explore Shipped Products</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onPartner?.();
                  scrollTo('contact');
                }}
                className="btn-futuristic btn-futuristic-secondary"
              >
                <span>Partner With Vyraxon</span>
                <ArrowRight size={17} />
              </button>

              <a
                href={profileInfo.resumeUrl}
                download="Bharath_S_Resume.pdf"
                className="btn-futuristic btn-futuristic-ghost"
                title="Download verified resume PDF"
              >
                <FileText size={16} />
                <span>Verified Resume</span>
              </a>
            </motion.div>

            {/* Compact Proof Strip */}
            <motion.div variants={itemVariants} className="hero-stats">
              <div>
                <div className="hero-stat-value">3</div>
                <div className="hero-stat-label">Live Products</div>
              </div>
              <div>
                <div className="hero-stat-value">5</div>
                <div className="hero-stat-label">AI Builds Shipped</div>
              </div>
              <div>
                <div className="hero-stat-value">8.00</div>
                <div className="hero-stat-label">CGPA / 10.00</div>
              </div>
              <div>
                <div className="hero-stat-value">Vyraxon</div>
                <div className="hero-stat-label">Founder &amp; CEO</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Contained Profile + Vyraxon preview card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
            className="hero-visual"
          >
            <div className="profile-halo" aria-hidden="true" />

            <Tilt3D maxTilt={8} scale={1.02}>
              <div className="profile-frame">
                <div className="profile-frame-inner">
                  <img src={profileImg} alt={`${profileInfo.name} — Founder of Vyraxon`} />
                </div>
              </div>
            </Tilt3D>

            <div className="profile-badge">
              <Sparkles size={13} style={{ color: 'var(--accent-cyan)' }} />
              <span>Founder @ Vyraxon • AI &amp; DS</span>
            </div>

            <div className="vyraxon-preview">
              <div className="d-flex align-items-center justify-content-between mb-1">
                <span
                  className="font-monospace"
                  style={{ fontSize: '0.7rem', letterSpacing: '0.08em', color: 'var(--text-muted)' }}
                >
                  VYRAXON / LIVE
                </span>
                <span className="status-pill status-completed" style={{ fontSize: '0.62rem', padding: '3px 8px' }}>
                  <span className="pulsing-dot" />
                  <span>Shipping</span>
                </span>
              </div>
              {LIVE_PRODUCTS.map((product) => (
                <div key={product} className="vyraxon-preview-row">
                  <span>{product}</span>
                  <span className="live-tag">
                    <CheckCircle2 size={12} />
                    Live
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <div className="d-flex justify-content-center mt-5 pt-2">
          <button
            type="button"
            onClick={() => scrollTo('about')}
            className="btn btn-link text-decoration-none d-flex flex-column align-items-center gap-1"
            style={{ color: 'var(--text-muted)', minHeight: '44px' }}
            aria-label="Scroll down to About section"
          >
            <span
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-mono)',
              }}
            >
              Explore
            </span>
            <ArrowDown size={16} style={{ color: 'var(--accent-cyan)' }} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
