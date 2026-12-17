import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowDown, Sparkles, Handshake, FileText, CheckCircle2, ShieldCheck, ExternalLink } from 'lucide-react';
import { profileInfo, projectList } from '../data';
import profileImg from '../assets/profile.png';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
    }
  };

  const liveProducts = projectList.filter((p) => p.demoUrl);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.08 },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.55, ease: 'easeOut' } },
  };

  return (
    <section id="home" className="hero-section position-relative overflow-hidden">
      <div className="container site-container">
        <div className="row align-items-center justify-content-between g-4 g-lg-5">
          {/* Main Info Column */}
          <div className="col-12 col-lg-7 order-2 order-lg-1">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="d-flex flex-column gap-3"
            >
              {/* Identity Pills */}
              <motion.div variants={itemVariants} className="d-flex flex-wrap gap-2">
                {profileInfo.badges.map((badge, idx) => (
                  <div key={idx} className="identity-badge">
                    <span className="identity-badge-dot" />
                    <span>{badge}</span>
                  </div>
                ))}
              </motion.div>

              {/* Headline */}
              <motion.h1 variants={itemVariants} className="hero-headline">
                Building Production AI Systems &amp;{' '}
                <span className="hero-headline-gradient">Autonomous Software.</span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p variants={itemVariants} className="hero-subhead">
                {profileInfo.tagline}
              </motion.p>

              {/* CTAs */}
              <motion.div variants={itemVariants} className="d-flex flex-wrap align-items-center gap-2 gap-sm-3 mt-2">
                <button
                  type="button"
                  onClick={() => scrollTo('projects')}
                  className="btn-futuristic btn-futuristic-primary"
                >
                  <Sparkles size={18} />
                  <span>Explore Shipped Products</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo('entrepreneurship')}
                  className="btn-futuristic btn-futuristic-secondary"
                >
                  <Handshake size={18} />
                  <span>Partner With Vyraxon</span>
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

              {/* Compact credibility strip */}
              <motion.div variants={itemVariants} className="hero-metrics d-flex flex-wrap gap-2 pt-2">
                <span className="metric-chip">
                  <CheckCircle2 size={14} /> {projectList.filter((p) => p.status === 'Completed').length} shipped products
                </span>
                <span className="metric-chip">
                  <ShieldCheck size={14} /> CGPA 8.00 / 10.00
                </span>
                <span className="metric-chip">
                  <ExternalLink size={14} /> Live on Vercel
                </span>
              </motion.div>
            </motion.div>
          </div>

          {/* Profile Column with contained preview card */}
          <div className="col-12 col-lg-5 order-1 order-lg-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="hero-card-wrap mx-auto"
            >
              <div className="hero-card">
                <div className="hero-card-media">
                  <img
                    src={profileImg}
                    alt={`${profileInfo.name} — Founder & CEO of Vyraxon`}
                  />
                </div>

                <div className="hero-card-body">
                  <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap">
                    <div>
                      <div className="hero-card-name">{profileInfo.name}</div>
                      <div className="hero-card-sub">Founder &amp; CEO, Vyraxon</div>
                    </div>
                    <span className="identity-badge hero-card-badge">
                      <span className="identity-badge-dot" />
                      <span>Founder @ Vyraxon • AI &amp; DS</span>
                    </span>
                  </div>

                  <div className="hero-card-preview">
                    <div className="hero-preview-row">
                      <span className="hero-preview-dot" />
                      <span className="hero-preview-label">vyraxon://shipped-products</span>
                    </div>
                    <div className="d-flex flex-wrap gap-2 mt-2">
                      {liveProducts.map((product) => (
                        <span key={product.title} className="tech-tag">{product.title}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Cue */}
        <div className="d-flex justify-content-center mt-4 mt-lg-5">
          <button
            type="button"
            onClick={() => scrollTo('about')}
            className="scroll-cue"
            aria-label="Scroll down to About section"
          >
            <span>Explore</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              style={{ display: 'inline-flex' }}
            >
              <ArrowDown size={18} style={{ color: 'var(--accent-cyan-bright)' }} />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
