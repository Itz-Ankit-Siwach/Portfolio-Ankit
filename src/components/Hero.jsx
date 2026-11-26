import { lazy, Suspense, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FiDownload, FiMail, FiGithub, FiLinkedin, FiArrowRight, FiPhone } from 'react-icons/fi';
import { heroData, siteMeta } from '../data/portfolioData';
import AINeuralVisual from './AINeuralVisual';
import { WebGLErrorBoundary, useSceneCapabilities } from './three/WebGLGuard';
import './Hero.css';

const NeuralNetworkHero = lazy(() => import('./three/NeuralNetworkHero'));

export default function Hero() {
  const { containerRef, inView, isMobile, canRenderWebGL } = useSceneCapabilities('100px');
  const pointerRef = useRef({ x: 0, y: 0 });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
    pointerRef.current.x = x * 2;
    pointerRef.current.y = -y * 2;
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={containerRef}
      id="home"
      className="hero-section"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="hero-atmosphere" aria-hidden="true">
        <div className="hero-glow-coral" />
        <div className="hero-glow-violet" />
        <div className="hero-grid-lines" />
        {canRenderWebGL && (
          <div className="hero-webgl-layer">
            <WebGLErrorBoundary fallback={null}>
              <Suspense fallback={null}>
                <NeuralNetworkHero
                  inView={inView}
                  isMobile={isMobile}
                  pointerRef={pointerRef}
                />
              </Suspense>
            </WebGLErrorBoundary>
          </div>
        )}
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={siteMeta.avatar}
              alt={siteMeta.name}
              className="hero-badge-avatar"
            />
            <span className="badge-pulse" />
            <span className="badge-text">{heroData.badge}</span>
          </motion.div>

          <motion.div
            className="hero-identity-row"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <span className="hero-name">{siteMeta.name}</span>
            <span className="hero-location-sep">/</span>
            <span className="hero-location">{siteMeta.location}</span>
          </motion.div>

          <h1 className="hero-display-headline" aria-label={heroData.headlineWords.join(' ')}>
            {heroData.headlineWords.map((word, index) => (
              <span key={word + index} className="headline-word-mask">
                <motion.span
                  className={`headline-word ${index === 1 || index === 2 ? 'headline-accent' : ''}`}
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.14 + index * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            className="hero-focus-strip"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.45 }}
          >
            {heroData.subheadline.map((item, i) => (
              <span key={item} className="focus-token">
                {item}
                {i < heroData.subheadline.length - 1 && <span className="focus-dot">·</span>}
              </span>
            ))}
          </motion.div>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.52 }}
          >
            {heroData.description}
          </motion.p>

          <motion.div
            className="hero-actions-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.6 }}
          >
            <button
              onClick={() => scrollTo('projects')}
              className="btn-primary hero-btn"
              id="hero-explore-work-btn"
            >
              <span>Explore My Work</span>
              <FiArrowRight />
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="btn-secondary hero-btn"
              id="hero-lets-connect-btn"
            >
              <FiMail />
              <span>Let&apos;s Connect</span>
            </button>
          </motion.div>

          <motion.div
            className="hero-secondary-links"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <a
              href={siteMeta.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-link"
              id="hero-linkedin-link"
            >
              <FiLinkedin />
              <span>LinkedIn</span>
            </a>
            <a
              href={siteMeta.github}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-link"
              id="hero-github-link"
            >
              <FiGithub />
              <span>GitHub</span>
            </a>
            <a
              href={siteMeta.phoneHref}
              className="secondary-link"
              id="hero-phone-link"
              title={`Call / WhatsApp: ${siteMeta.phone}`}
            >
              <FiPhone />
              <span>{siteMeta.phone}</span>
            </a>
            <a
              href={siteMeta.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-link resume-link"
              id="hero-resume-link"
            >
              <FiDownload />
              <span>Resume PDF</span>
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual-wrapper"
          style={{ rotateX, rotateY, transformPerspective: 1100 }}
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <AINeuralVisual />
        </motion.div>
      </div>

      <motion.button
        className="hero-scroll-cue"
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.95 }}
        aria-label="Scroll to About section"
      >
        <span className="scroll-line" />
        <span className="scroll-label">SCROLL</span>
      </motion.button>
    </section>
  );
}
