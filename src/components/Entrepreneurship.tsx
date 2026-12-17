import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Building2,
  CheckCircle,
  FlaskConical,
  Layers,
  MessageCircle,
} from 'lucide-react';
import { entrepreneurshipCards, partnershipTopics, contactReasons } from '../data';

interface EntrepreneurshipProps {
  onSelectAction?: (actionCategory: string) => void;
}

export const Entrepreneurship: React.FC<EntrepreneurshipProps> = ({ onSelectAction }) => {
  const getCardIcon = (iconName: string) => {
    switch (iconName) {
      case 'Bot':
        return <Bot size={22} style={{ color: 'var(--accent-amber)' }} />;
      case 'Layers':
        return <Layers size={22} style={{ color: 'var(--accent-cyan)' }} />;
      case 'Building2':
        return <Building2 size={22} style={{ color: 'var(--accent-blue)' }} />;
      default:
        return <FlaskConical size={22} style={{ color: 'var(--accent-violet)' }} />;
    }
  };

  const handleActionClick = (category: string) => {
    onSelectAction?.(category);
    const element = document.getElementById('contact');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
    }
  };

  return (
    <section id="entrepreneurship" className="position-relative">
      <div className="container">
        {/* Section Header */}
        <div className="section-heading-wrapper">
          <span className="section-label">// 04 &bull; Vyraxon Ventures &amp; Strategic Partnerships</span>
          <h2 className="section-heading">Vyraxon Ventures &amp; Strategic Partnerships</h2>
          <p className="section-subheading">
            Vyraxon builds commercial AI and web solutions for businesses — B2B AI automation, custom SaaS
            development, enterprise collaborations, and applied R&amp;D partnerships.
          </p>
        </div>

        {/* Narrative Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="card-futuristic p-4 p-md-5 mb-4"
        >
          <div className="row g-4 align-items-center">
            <div className="col-lg-8">
              <p
                className="lead fw-normal mb-3"
                style={{ color: 'var(--text-primary)', fontSize: '1.12rem', lineHeight: '1.75' }}
              >
                "Vyraxon is my company for turning applied AI into production software. We work with businesses
                that have a real operational bottleneck and need a working system — not a slide deck."
              </p>
              <p className="m-0" style={{ fontSize: '1rem', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
                Every engagement follows one path: understand the bottleneck, architect the system, ship it to
                production, and measure the operational result. That is how we handle B2B AI automation, custom
                SaaS development, enterprise collaborations, and R&amp;D partnerships.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <button
                type="button"
                onClick={() => handleActionClick(contactReasons[0])}
                className="btn-futuristic btn-futuristic-primary w-100"
              >
                <span>Start a Vyraxon Conversation</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* 4 Venture Pillars */}
        <div className="row g-4 mb-5">
          {entrepreneurshipCards.map((card, index) => (
            <div key={card.id} className="col-md-6 col-lg-3" style={{ minWidth: 0 }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="card-futuristic p-4"
              >
                <div>
                  <div
                    className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                    style={{
                      width: '44px',
                      height: '44px',
                      background: 'var(--bg-inset)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {getCardIcon(card.icon)}
                  </div>
                  <h3 className="h6 fw-bold mb-2" style={{ fontSize: '1.02rem' }}>
                    {card.title}
                  </h3>
                  <p className="small mb-0" style={{ lineHeight: '1.6' }}>
                    {card.summary}
                  </p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Strategic Partnerships Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="guidance-cta-banner"
        >
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-7">
              <span className="section-label mb-3">// Strategic Partnerships</span>
              <h3 className="h3 fw-bold mb-3">Partner With Vyraxon</h3>
              <p className="mb-4" style={{ fontSize: '1rem', lineHeight: '1.7' }}>
                We collaborate with companies, enterprise teams, and research groups on production AI and SaaS
                work. Current partnership areas include:
              </p>

              <div className="row g-2">
                {partnershipTopics.map((topic) => (
                  <div key={topic} className="col-sm-6">
                    <div className="d-flex align-items-start gap-2">
                      <CheckCircle size={16} className="mt-1 flex-shrink-0" style={{ color: 'var(--accent-cyan)' }} />
                      <span className="small" style={{ color: 'var(--text-secondary)' }}>
                        {topic}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Conversation Trigger */}
            <div className="col-lg-5">
              <div
                className="p-3 p-sm-4 rounded-4"
                style={{
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-medium)',
                  backdropFilter: 'blur(16px)',
                }}
              >
                <div className="d-flex align-items-center gap-2 mb-2">
                  <MessageCircle size={18} style={{ color: 'var(--accent-cyan)' }} />
                  <span
                    className="font-monospace small fw-bold text-uppercase"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Start a Direct Conversation
                  </span>
                </div>
                <p className="small mb-3" style={{ color: 'var(--text-secondary)' }}>
                  Pick a topic to jump to the contact form with that inquiry pre-selected:
                </p>

                <div className="d-flex flex-column gap-2">
                  {contactReasons.map((reason) => (
                    <button
                      key={reason}
                      type="button"
                      onClick={() => handleActionClick(reason)}
                      className="btn-futuristic btn-futuristic-secondary text-start justify-content-between"
                      style={{ padding: '10px 14px', fontSize: '0.86rem' }}
                    >
                      <span>{reason}</span>
                      <ArrowRight size={15} className="flex-shrink-0" />
                    </button>
                  ))}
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
