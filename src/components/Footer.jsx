import { FiGithub, FiLinkedin, FiMail, FiPhone, FiArrowUp } from 'react-icons/fi';
import { navItems, siteMeta } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollTo = (href) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container footer-container">
        <div className="footer-top-row">
          <div className="footer-brand">
            <span className="footer-logo">{siteMeta.name}</span>
            <p className="footer-tagline">
              {siteMeta.role} · {siteMeta.location}
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer Navigation">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollTo(item.href)}
                className="footer-link"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="footer-socials">
            <a
              href={siteMeta.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
            </a>
            <a
              href={siteMeta.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>
            <a
              href={`mailto:${siteMeta.email}`}
              className="footer-social-btn"
              aria-label="Email"
            >
              <FiMail />
            </a>
            <a
              href={siteMeta.phoneHref}
              className="footer-social-btn"
              aria-label={`Phone: ${siteMeta.phone}`}
              title={siteMeta.phone}
            >
              <FiPhone />
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="footer-social-btn to-top-btn"
              aria-label="Scroll to top"
            >
              <FiArrowUp />
            </button>
          </div>
        </div>

        <div className="footer-bottom-row">
          <p className="copyright-text">
            &copy; {currentYear} {siteMeta.name}. All rights reserved.
          </p>
          <p className="footer-built-text">
            REACT · FRAMER MOTION · MIDNIGHT EDITORIAL
          </p>
        </div>
      </div>
    </footer>
  );
}
