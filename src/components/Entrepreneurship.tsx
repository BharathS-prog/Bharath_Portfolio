import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layers, Building2, Handshake, ArrowRight, MessageCircle, CheckCircle } from 'lucide-react';
import { ventureCards, partnershipTopics } from '../data';

interface EntrepreneurshipProps {
  onSelectAction?: (actionCategory: string) => void;
}

export const Entrepreneurship: React.FC<EntrepreneurshipProps> = ({ onSelectAction }) => {
  const getCardIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu':
        return <Cpu size={24} style={{ color: 'var(--accent-cyan-bright)' }} />;
      case 'Layers':
        return <Layers size={24} style={{ color: 'var(--accent-blue)' }} />;
      case 'Building2':
        return <Building2 size={24} style={{ color: 'var(--accent-violet)' }} />;
      default:
        return <Handshake size={24} style={{ color: 'var(--accent-emerald)' }} />;
    }
  };

  const handleActionClick = (category: string) => {
    if (onSelectAction) {
      onSelectAction(category);
    }
    const element = document.getElementById('contact');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
    }
  };

  return (
    <section id="entrepreneurship" className="position-relative">
      <div className="container site-container">
        <div className="section-heading-wrapper">
          <span className="section-label">// 04 &bull; Vyraxon</span>
          <h2 className="section-heading">Vyraxon Ventures &amp; Strategic Partnerships</h2>
          <p className="section-subheading">
            Vyraxon is an AI &amp; SaaS company building production systems for businesses. Open for B2B AI automation, custom SaaS development, enterprise collaborations, and R&amp;D partnerships.
          </p>
        </div>

        {/* Founder Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="card-futuristic p-4 p-md-5 mb-4 mb-lg-5"
        >
          <div className="row g-4 align-items-center">
            <div className="col-12 col-lg-8">
              <p className="lead fw-semibold mb-3" style={{ color: 'var(--text-primary)', fontSize: 'clamp(1.05rem, 2vw, 1.2rem)', lineHeight: '1.7' }}>
                "I founded Vyraxon to turn applied AI research into software that businesses can deploy, measure, and rely on every day."
              </p>
              <p className="m-0" style={{ fontSize: '1rem', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
                Every Vyraxon engagement starts with an operational bottleneck — manual supervision, slow hiring,
                fuel losses, or fragmented workflows — and ends with a working product. We take on select B2B AI
                automation and custom SaaS builds, and we partner with enterprises and R&amp;D teams on longer-term
                initiatives.
              </p>
            </div>
            <div className="col-12 col-lg-4">
              <button
                type="button"
                onClick={() => handleActionClick('Build an AI / SaaS Product with Vyraxon')}
                className="btn-futuristic btn-futuristic-primary w-100"
              >
                <span>Start a Vyraxon Engagement</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Venture Pillars */}
        <div className="row g-4 mb-4 mb-lg-5">
          {ventureCards.map((card, index) => (
            <div key={card.id} className="col-12 col-sm-6 col-lg-3 d-flex">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="card-futuristic p-4 d-flex flex-column justify-content-between w-100"
              >
                <div>
                  <div className="icon-tile mb-3">{getCardIcon(card.icon)}</div>
                  <h3 className="h6 fw-bold mb-2" style={{ color: 'var(--text-primary)', fontSize: '1.05rem' }}>
                    {card.title}
                  </h3>
                  <p className="small mb-4">{card.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleActionClick(card.actionCategory)}
                  className="btn-futuristic btn-futuristic-ghost w-100 justify-content-between mt-auto"
                >
                  <span>{card.actionLabel}</span>
                  <ArrowRight size={14} />
                </button>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Partnership Panel */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="guidance-cta-banner"
        >
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-12 col-lg-7">
              <span className="section-label mb-3">// Strategic Partnerships</span>
              <h3 className="h3 fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>
                Where Vyraxon Partners Best
              </h3>
              <p className="mb-4" style={{ fontSize: '1rem', lineHeight: '1.7' }}>
                We collaborate with founders, enterprises, research groups, and investors across these areas:
              </p>

              <div className="row g-2 mb-3">
                {partnershipTopics.map((topic, idx) => (
                  <div key={idx} className="col-12 col-sm-6">
                    <div className="d-flex align-items-start gap-2">
                      <CheckCircle size={16} className="mt-1 flex-shrink-0" style={{ color: 'var(--accent-cyan-bright)' }} />
                      <span className="small" style={{ color: 'var(--text-secondary)' }}>{topic}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-12 col-lg-5">
              <div className="partner-action-panel">
                <div className="d-flex align-items-center gap-2 mb-3">
                  <MessageCircle size={18} style={{ color: 'var(--accent-cyan-bright)' }} />
                  <span className="mini-label" style={{ color: 'var(--text-primary)' }}>
                    Start a Direct Conversation
                  </span>
                </div>
                <p className="small mb-3" style={{ color: 'var(--text-secondary)' }}>
                  Choose a topic to jump to the contact form with that inquiry pre-selected:
                </p>

                <div className="d-flex flex-column gap-2">
                  <button
                    type="button"
                    onClick={() => handleActionClick('Build an AI / SaaS Product with Vyraxon')}
                    className="btn-futuristic btn-futuristic-secondary text-start justify-content-between w-100"
                  >
                    <span>Build with Vyraxon</span>
                    <ArrowRight size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleActionClick('Enterprise Collaboration / Partnership')}
                    className="btn-futuristic btn-futuristic-secondary text-start justify-content-between w-100"
                  >
                    <span>Enterprise Collaboration</span>
                    <ArrowRight size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleActionClick('Investment & Startup Inquiry')}
                    className="btn-futuristic btn-futuristic-secondary text-start justify-content-between w-100"
                  >
                    <span>Investment &amp; Startup Inquiry</span>
                    <ArrowRight size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleActionClick('General Tech Consultation')}
                    className="btn-futuristic btn-futuristic-secondary text-start justify-content-between w-100"
                  >
                    <span>General Tech Consultation</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Entrepreneurship;
