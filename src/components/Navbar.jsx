import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiDownload, FiMenu, FiX } from 'react-icons/fi';
import { navItems, siteMeta } from '../data/portfolioData';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.replace('#', ''));

    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
      const scrollPosition = window.scrollY + 220;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      className={`site-navbar ${scrolled ? 'navbar-scrolled' : ''}`}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="navbar-shell">
        <a
          href="#home"
          className="brand-logo"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          aria-label="Ankit Siwach — Home"
        >
          <span className="logo-mark">AS</span>
          <span className="logo-name">{siteMeta.name}</span>
        </a>

        <nav className="desktop-nav-menu" aria-label="Main Navigation">
          <ul className="nav-list">
            {navItems.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <li key={item.label} className="nav-item">
                  <button
                    className={`nav-button ${isActive ? 'nav-button-active' : ''}`}
                    onClick={() => handleNavClick(item.href)}
                  >
                    <span className="nav-button-label">{item.label}</span>
                    {isActive && (
                      <motion.span
                        className="active-indicator"
                        layoutId="activeNavIndicator"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-actions">
          <a
            href={siteMeta.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="resume-nav-btn"
            id="nav-download-resume-btn"
            aria-label="Download Resume"
          >
            <FiDownload />
            <span>Resume</span>
          </a>

          <button
            className="mobile-toggle-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mobile-nav-inner">
              {navItems.map((item) => {
                const id = item.href.replace('#', '');
                const isActive = activeSection === id;
                return (
                  <button
                    key={item.label}
                    className={`mobile-nav-btn ${isActive ? 'active' : ''}`}
                    onClick={() => handleNavClick(item.href)}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="mobile-dot" />}
                  </button>
                );
              })}

              <a
                href={siteMeta.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mobile-resume-btn"
              >
                <FiDownload />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
