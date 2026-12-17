import React from 'react';
import { ArrowUp, Mail, MessageSquare } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { profileInfo } from '../data';

const ROLE_BADGE = 'Founder @ Vyraxon • AI & DS';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'entrepreneurship', label: 'Vyraxon' },
    { id: 'journey', label: 'Journey' },
    { id: 'career', label: 'Industry' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
    }
  };

  return (
    <footer
      className="position-relative pt-5 pb-4"
      style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        {/* Main Footer Headline & Subhead */}
        <div
          className="row g-4 justify-content-between align-items-start pb-4 mb-4 border-bottom"
          style={{ borderColor: 'var(--border-subtle) !important' }}
        >
          <div className="col-lg-6" style={{ minWidth: 0 }}>
            <span className="section-label mb-2">// Vyraxon</span>
            <h3 className="h3 fw-bold mb-2 text-heading">Building Production AI Systems &amp; Autonomous Software.</h3>
            <p className="small mb-3 text-body" style={{ maxWidth: '520px', lineHeight: '1.7' }}>
              Vyraxon partners with businesses on B2B AI automation, custom SaaS development, enterprise
              collaborations, and applied R&amp;D. If you have a product to build or a partnership to explore, let's
              talk.
            </p>
            <span className="navbar-badge">{ROLE_BADGE}</span>
          </div>

          <div className="col-lg-5 d-flex flex-column align-items-lg-end">
            <div className="d-flex align-items-center gap-2 mb-3">
              <a
                href={profileInfo.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-futuristic btn-futuristic-secondary icon-btn rounded-circle"
                title="LinkedIn"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={18} />
              </a>

              <a
                href={profileInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-futuristic btn-futuristic-secondary icon-btn rounded-circle"
                title="GitHub"
                aria-label="GitHub Profile"
              >
                <GithubIcon size={18} />
              </a>

              <a
                href={`mailto:${profileInfo.email}`}
                className="btn-futuristic btn-futuristic-secondary icon-btn rounded-circle"
                title="Email"
                aria-label="Email Bharath"
              >
                <Mail size={18} />
              </a>

              <a
                href={profileInfo.whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-futuristic btn-futuristic-secondary icon-btn rounded-circle"
                title="WhatsApp"
                aria-label="Chat on WhatsApp"
              >
                <MessageSquare size={18} />
              </a>

              <button
                type="button"
                onClick={scrollToTop}
                className="btn-futuristic btn-futuristic-primary icon-btn rounded-circle ms-1"
                title="Back to Top"
                aria-label="Back to top"
              >
                <ArrowUp size={18} />
              </button>
            </div>

            <div className="d-flex flex-wrap gap-2 justify-content-lg-end">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className="btn btn-link p-0 text-decoration-none small text-body"
                  style={{ fontSize: '0.84rem', minHeight: '44px' }}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-2 text-center text-md-start">
          <div className="small font-monospace text-body" style={{ fontSize: '0.8rem' }}>
            &copy; 2026 Bharath S &bull; Founder @ Vyraxon
          </div>

          <div className="small font-monospace text-body" style={{ fontSize: '0.8rem' }}>
            React 19, TypeScript &amp; Framer Motion
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
