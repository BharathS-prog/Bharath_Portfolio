import React from 'react';
import { ArrowUp, Mail, MessageSquare } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { profileInfo } from '../data';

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

  const socialLinks = [
    { href: profileInfo.linkedInUrl, title: 'LinkedIn', label: 'LinkedIn Profile', icon: <LinkedinIcon size={18} />, external: true },
    { href: profileInfo.githubUrl, title: 'GitHub', label: 'GitHub Profile', icon: <GithubIcon size={18} />, external: true },
    { href: `mailto:${profileInfo.email}`, title: 'Email', label: 'Email Bharath', icon: <Mail size={18} />, external: false },
    { href: profileInfo.whatsAppUrl, title: 'WhatsApp', label: 'Chat on WhatsApp', icon: <MessageSquare size={18} />, external: true },
  ];

  return (
    <footer className="position-relative pt-5 pb-4 footer-custom">
      <div className="container site-container">
        <div className="row g-4 justify-content-between align-items-start pb-4 pb-lg-5 border-bottom" style={{ borderColor: 'var(--border-subtle) !important' }}>
          <div className="col-12 col-lg-6">
            <span className="section-label mb-2">// Vyraxon</span>
            <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
              <h3 className="h3 fw-bold m-0" style={{ color: 'var(--text-primary)' }}>
                Building Production AI for Real Operations.
              </h3>
            </div>
            <p className="small mb-0" style={{ maxWidth: '540px', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
              I'm Bharath S, Founder &amp; CEO of Vyraxon — an AI &amp; SaaS company building production AI systems,
              computer vision pipelines, and enterprise software. Open to B2B engagements, enterprise collaborations,
              and investment conversations.
            </p>
            <span className="navbar-role-pill footer-role-pill mt-3">
              Founder @ Vyraxon • AI &amp; DS
            </span>
          </div>

          <div className="col-12 col-lg-5 d-flex flex-column align-items-lg-end">
            <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
              {socialLinks.map((social) => (
                <a
                  key={social.title}
                  href={social.href}
                  {...(social.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="icon-btn"
                  title={social.title}
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}

              <button
                type="button"
                onClick={scrollToTop}
                className="btn-futuristic btn-futuristic-primary p-0 rounded-circle"
                style={{ width: '44px', height: '44px' }}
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
                  className="footer-nav-link"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-2 gap-md-3 pt-4">
          <div className="small font-monospace text-center text-md-start" style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
            &copy; 2026 Bharath S &bull; Founder @ Vyraxon
          </div>

          <div className="small font-monospace text-center text-md-end" style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
            Crafted with React 19, TypeScript &amp; Tailwind-grade UI
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
