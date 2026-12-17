import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { profileInfo } from '../data';
import profileImg from '../assets/profile.png';

interface NavbarProps {
  onSelectContactReason?: (reason: string) => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'entrepreneurship', label: 'Vyraxon' },
  { id: 'journey', label: 'Journey' },
  { id: 'career', label: 'Industry' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const scrollPosition = window.scrollY + 140;
      for (const link of NAV_LINKS) {
        const element = document.getElementById(link.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 96;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <nav className={`navbar navbar-expand-xl fixed-top navbar-custom ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container site-container">
        {/* Brand */}
        <a
          className="navbar-brand d-flex align-items-center gap-2 m-0 pe-2"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          aria-label={`${profileInfo.name} - Home`}
        >
          <img
            src={profileImg}
            alt="Bharath S portrait"
            className="navbar-avatar"
          />
          <span className="navbar-brand-text text-nowrap">{profileInfo.name}</span>
          <span className="navbar-role-pill d-none d-md-inline-flex">
            {profileInfo.role}
          </span>
        </a>

        {/* Mobile Controls */}
        <div className="d-flex align-items-center d-xl-none gap-2">
          <ThemeToggle />
          <button
            className="icon-btn"
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Navigation Items */}
        <div
          className={`collapse navbar-collapse ${isOpen ? 'show mt-3 mt-xl-0 p-3 rounded-4' : ''}`}
          style={isOpen ? { background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' } : {}}
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto align-items-xl-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.id} className="nav-item">
                <a
                  className={`nav-link nav-link-custom ${activeSection === link.id ? 'active' : ''}`}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}

            <li className="nav-item ms-xl-2 mt-2 mt-xl-0">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('contact');
                }}
                className="btn-futuristic btn-futuristic-primary nav-cta"
              >
                <span>Partner With Vyraxon</span>
                <ArrowUpRight size={14} />
              </a>
            </li>

            <li className="nav-item d-none d-xl-block ms-2">
              <ThemeToggle />
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
