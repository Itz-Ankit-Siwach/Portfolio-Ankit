import { lazy, Suspense, useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowUpRight, FiMapPin } from 'react-icons/fi';
import { aboutData, editorialStats, siteMeta } from '../data/portfolioData';
import { WebGLErrorBoundary, useSceneCapabilities } from './three/WebGLGuard';
import './About.css';

const LiquidChromeObject = lazy(() => import('./three/LiquidChromeObject'));

function AnimatedStat({ value, decimals = 0, suffix = '', inView }) {
  const [display, setDisplay] = useState(decimals ? value.toFixed(decimals) : String(value));

  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(decimals ? value.toFixed(decimals) : String(value));
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frame;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = value * eased;
      setDisplay(decimals ? current.toFixed(decimals) : String(Math.round(current)));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, decimals]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { containerRef: chromeRef, inView: chromeInView, canRenderWebGL } = useSceneCapabilities('120px');

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="about-section">
      <div className="container" ref={ref}>
        <motion.div
          className="editorial-header"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="editorial-header-top">
            <span className="section-index">01 // PROFILE &amp; STUDIO</span>
            <span className="section-meta-tag">AI / ML · GENAI · DXP</span>
          </div>
          <h2 className="editorial-title">
            Engineering Intelligence <span className="accent-word">From First Principles.</span>
          </h2>
        </motion.div>

        <div className="about-editorial-grid">
          {/* Left: Bold Editorial Studio Narrative & Focus Pillars */}
          <motion.div
            className="about-narrative-col"
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="about-lead-statement">{aboutData.lead}</p>
            <p className="about-secondary-copy">{aboutData.secondary}</p>

            {/* Editorial Focus Pillars */}
            <div className="about-pillars-list">
              {aboutData.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.index}
                  className="pillar-row"
                  initial={{ opacity: 0, y: 18 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.18 + idx * 0.1 }}
                >
                  <span className="pillar-index">{pillar.index}</span>
                  <div className="pillar-body">
                    <h3 className="pillar-title">{pillar.title}</h3>
                    <p className="pillar-desc">{pillar.description}</p>
                    <div className="pillar-tags">
                      {pillar.tags.map((tag) => (
                        <span key={tag} className="pillar-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Spatial Chrome Object + Cardly-Inspired Dark Editorial Profile Card */}
          <div className="about-aside-stack">
            {canRenderWebGL && (
              <div ref={chromeRef} className="about-chrome-card" aria-hidden="true">
                <div className="chrome-card-meta">
                  <span className="chrome-tag">SPATIAL CORE // WEBGL</span>
                  <span className="chrome-hint">DRAG / HOVER</span>
                </div>
                <WebGLErrorBoundary fallback={<div className="chrome-fallback-orb" />}>
                  <Suspense fallback={<div className="chrome-fallback-orb" />}>
                    <LiquidChromeObject inView={chromeInView} />
                  </Suspense>
                </WebGLErrorBoundary>
              </div>
            )}

            <motion.aside
              className="cardly-profile-card"
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.2 }}
            aria-label="Profile Summary Card"
          >
            <div className="cardly-top-bar">
              <div className="cardly-status">
                <span className="cardly-status-dot" />
                <span>OPEN TO AI/ML ROLES</span>
              </div>
              <span className="cardly-handle">@Itz-Ankit-Siwach</span>
            </div>

            <div className="cardly-identity">
              <div className="cardly-avatar-frame">
                <img
                  src={siteMeta.avatar}
                  alt={`${siteMeta.name} — ${siteMeta.role}`}
                  className="cardly-avatar-img"
                />
              </div>
              <div className="cardly-identity-text">
                <h3 className="cardly-name">{siteMeta.name}</h3>
                <p className="cardly-role">{siteMeta.role}</p>
                <p className="cardly-location">
                  <FiMapPin />
                  <span>{siteMeta.location}</span>
                </p>
              </div>
            </div>

            <div className="cardly-skills-strip">
              <span className="cardly-strip-label">CORE STACK</span>
              <div className="cardly-skill-chips">
                {['Python', 'LangChain', 'RAG', 'Agentic AI', 'Pinecone', 'Contentstack'].map((item) => (
                  <span key={item} className="cardly-skill-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Verifiable Editorial Statistics */}
            <div className="cardly-stats-grid">
              {editorialStats.map((stat) => (
                <div key={stat.label} className="cardly-stat-cell" title={stat.detail}>
                  <span className="stat-number">
                    <AnimatedStat
                      value={stat.value}
                      decimals={stat.decimals}
                      suffix={stat.suffix}
                      inView={inView}
                    />
                  </span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="cardly-actions">
              <button onClick={scrollToContact} className="btn-primary cardly-cta">
                <FiMail />
                <span>Get in Touch</span>
              </button>
              <a
                href={siteMeta.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary cardly-resume-btn"
                aria-label="Download Resume"
              >
                <FiDownload />
                <span>Resume</span>
              </a>
            </div>

            <div className="cardly-social-footer">
              <a
                href={siteMeta.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="cardly-social-link"
              >
                <FiLinkedin />
                <span>LinkedIn</span>
                <FiArrowUpRight className="arrow-sm" />
              </a>
              <a
                href={siteMeta.github}
                target="_blank"
                rel="noopener noreferrer"
                className="cardly-social-link"
              >
                <FiGithub />
                <span>GitHub</span>
                <FiArrowUpRight className="arrow-sm" />
              </a>
            </div>
          </motion.aside>
          </div>
        </div>
      </div>
    </section>
  );
}
