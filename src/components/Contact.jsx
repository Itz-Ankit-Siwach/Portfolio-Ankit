import { lazy, Suspense, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiMail, FiLinkedin, FiGithub, FiSend, FiArrowUpRight, FiCheck, FiPhone } from 'react-icons/fi';
import { siteMeta } from '../data/portfolioData';
import { WebGLErrorBoundary, useSceneCapabilities } from './three/WebGLGuard';
import './Contact.css';

const SpatialTypography = lazy(() => import('./three/SpatialTypography'));

const contactChannels = [
  {
    id: 'phone',
    label: 'Phone / WhatsApp',
    value: siteMeta.phone,
    href: siteMeta.phoneHref,
    icon: <FiPhone />,
  },
  {
    id: 'email',
    label: 'Direct Email',
    value: siteMeta.email,
    href: `mailto:${siteMeta.email}`,
    icon: <FiMail />,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'in/itz-ankit-siwach',
    href: siteMeta.linkedin,
    icon: <FiLinkedin />,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'Itz-Ankit-Siwach',
    href: siteMeta.github,
    icon: <FiGithub />,
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { containerRef: spatialRef, inView: spatialInView, canRenderWebGL } = useSceneCapabilities('120px');
  const [formSent, setFormSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const message = form.message.value;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Ankit,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

    window.location.href = `mailto:${siteMeta.email}?subject=${subject}&body=${body}`;
    setFormSent(true);
    setTimeout(() => setFormSent(false), 5000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container" ref={ref}>
        <motion.div
          className="editorial-header"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="editorial-header-top">
            <span className="section-index">06 // COLLABORATION</span>
            <span className="section-meta-tag">AVAILABLE FOR AI/ML ROLES</span>
          </div>
          <h2 className="editorial-title">
            Let&apos;s Build Something <span className="accent-word">Intelligent.</span>
          </h2>
          <p className="editorial-subtitle">
            Open for AI/ML engineering roles, Generative AI systems, and technical collaboration.
          </p>
        </motion.div>

        <div className="contact-editorial-grid">
          <motion.div
            className="contact-channels-col"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            {canRenderWebGL && (
              <div ref={spatialRef} className="contact-spatial-card" aria-hidden="true">
                <div className="spatial-card-bar">
                  <span className="spatial-bar-tag">3D MONOGRAM // EXTRUDED</span>
                  <span className="spatial-bar-hint">MOVE POINTER</span>
                </div>
                <WebGLErrorBoundary fallback={null}>
                  <Suspense fallback={null}>
                    <SpatialTypography inView={spatialInView} />
                  </Suspense>
                </WebGLErrorBoundary>
              </div>
            )}

            <div className="contact-channels-list">
              {contactChannels.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  target={channel.id === 'phone' || channel.id === 'email' ? undefined : '_blank'}
                  rel={channel.id === 'phone' || channel.id === 'email' ? undefined : 'noopener noreferrer'}
                  className="channel-row-card"
                  id={`contact-${channel.id}-link`}
                >
                  <div className="channel-icon-box">{channel.icon}</div>
                  <div className="channel-info">
                    <span className="channel-label">{channel.label}</span>
                    <span className="channel-value">{channel.value}</span>
                  </div>
                  <FiArrowUpRight className="channel-arrow" />
                </a>
              ))}
            </div>

            <div className="availability-strip">
              <span className="availability-dot" />
              <p>
                Open to <strong>AI/ML Engineering</strong>, <strong>GenAI</strong>, and <strong>Agentic AI</strong> opportunities.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-col"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.22 }}
          >
            <form className="editorial-contact-form" onSubmit={handleSubmit} id="contact-message-form">
              <div className="form-top-row">
                <h3 className="form-heading">Send a Direct Message</h3>
                <span className="form-hint">DIRECT TO INBOX</span>
              </div>

              {formSent && (
                <div className="form-success-banner">
                  <FiCheck />
                  <span>Opening your email client to send your message to Ankit.</span>
                </div>
              )}

              <div className="form-field">
                <label htmlFor="contact-name" className="field-label">Your Name</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  required
                  placeholder="Your name"
                  className="field-input"
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="field-label">Email Address</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  required
                  placeholder="you@company.com"
                  className="field-input"
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="field-label">Project / Inquiry Details</label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Describe your role, project, or collaboration..."
                  className="field-input field-textarea"
                />
              </div>

              <button
                type="submit"
                className="btn-primary form-submit-btn"
                id="contact-submit-btn"
              >
                <span>Send Message</span>
                <FiSend />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
