import { lazy, Suspense, useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiArrowUpRight, FiX, FiCheck } from 'react-icons/fi';
import { projectsData, siteMeta } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';
import { WebGLErrorBoundary, useSceneCapabilities } from './three/WebGLGuard';
import './Projects.css';

const LiquidImageShader = lazy(() => import('./three/LiquidImageShader'));

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { containerRef: shaderRef, inView: shaderInView, canRenderWebGL } = useSceneCapabilities('120px');
  const [selectedProject, setSelectedProject] = useState(null);
  const [previewIdx, setPreviewIdx] = useState(0);

  const featured = projectsData.find((p) => p.isFeatured);
  const secondary = projectsData.filter((p) => !p.isFeatured);
  const activePreview = projectsData[previewIdx] || featured;

  const scrollToProjectCard = (projectId) => {
    const el = document.getElementById(`project-card-${projectId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container" ref={ref}>
        <motion.div
          className="editorial-header"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="editorial-header-top">
            <span className="section-index">04 // SELECTED CASE STUDIES</span>
            <span className="section-meta-tag">VISION · NLP · REGRESSION</span>
          </div>
          <h2 className="editorial-title">
            Featured <span className="accent-word">Projects.</span>
          </h2>
          <p className="editorial-subtitle">
            Computer vision, NLP classification, and statistical modeling — documented as engineering case studies.
          </p>
        </motion.div>

        {/* Midnight Editorial Bento + News Print Layout */}
        <div className="projects-bento">
          {/* Interactive Shader Visual Reel at Start of Projects */}
          <div ref={shaderRef} className="shader-reel-card">
            <div className="media-frame-bar">
              <span>VISUAL REEL // {activePreview.caseNumber} · {activePreview.title.toUpperCase()}</span>
              <div className="media-switcher-pills">
                {projectsData.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`media-switch-pill ${i === previewIdx ? 'active' : ''}`}
                    onClick={() => setPreviewIdx(i)}
                    aria-label={`Preview ${p.title}`}
                  >
                    0{i + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="shader-reel-body">
              <div
                className="media-viewport shader-reel-viewport"
                onClick={() => scrollToProjectCard(activePreview.id)}
                title={`Scroll to ${activePreview.title}`}
              >
                {canRenderWebGL ? (
                  <WebGLErrorBoundary
                    fallback={
                      <img
                        src={activePreview.image}
                        alt={activePreview.title}
                        loading="lazy"
                        className="case-img"
                      />
                    }
                  >
                    <Suspense
                      fallback={
                        <img
                          src={activePreview.image}
                          alt={activePreview.title}
                          loading="lazy"
                          className="case-img"
                        />
                      }
                    >
                      <LiquidImageShader
                        imageSrc={activePreview.image}
                        alt={activePreview.title}
                        inView={shaderInView}
                      />
                    </Suspense>
                  </WebGLErrorBoundary>
                ) : (
                  <img
                    src={activePreview.image}
                    alt={activePreview.title}
                    loading="lazy"
                    className="case-img"
                  />
                )}
              </div>

              <div className="shader-reel-meta">
                <div className="shader-thumb-strip" role="tablist" aria-label="Select project visual">
                  {projectsData.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={i === previewIdx}
                      className={`shader-thumb-btn ${i === previewIdx ? 'active' : ''}`}
                      onClick={() => setPreviewIdx(i)}
                    >
                      <img src={p.image} alt={p.title} className="shader-thumb-img" />
                      <span className="shader-thumb-label">0{i + 1}</span>
                    </button>
                  ))}
                </div>

                <span className="spec-label">{activePreview.category}</span>
                <h4 className="shader-reel-title">{activePreview.title}</h4>
                <p className="shader-reel-desc">{activePreview.description}</p>

                <div className="shader-reel-actions">
                  <button
                    type="button"
                    onClick={() => scrollToProjectCard(activePreview.id)}
                    className="btn-secondary shader-scroll-btn"
                  >
                    <span>Jump to Details ↓</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(activePreview)}
                    className="case-read-btn"
                  >
                    <span>Open Case Study</span>
                    <FiArrowUpRight />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {featured && (
            <Tilt3DCard
              id={`project-card-${featured.id}`}
              className="project-case-featured"
              maxTilt={3.5}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.1 }}
            >
              <div className="case-featured-content">
                <div className="case-meta-bar">
                  <span className="case-number">{featured.caseNumber}</span>
                  <span className="case-divider">/</span>
                  <span className="case-category">{featured.category}</span>
                  <span className="case-year">{featured.year}</span>
                </div>

                <h3 className="case-featured-title">{featured.title}</h3>
                <p className="case-featured-lead">{featured.description}</p>

                <div className="newsprint-spec-grid">
                  <div className="spec-block">
                    <span className="spec-label">PROBLEM</span>
                    <p>{featured.problemStatement}</p>
                  </div>
                  <div className="spec-block">
                    <span className="spec-label">IMPLEMENTATION</span>
                    <p>{featured.technicalImplementation}</p>
                  </div>
                </div>

                <ul className="case-highlights">
                  {featured.highlights.map((item) => (
                    <li key={item}>
                      <FiCheck className="case-check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="case-tech-row">
                  {featured.technologies.map((tech) => (
                    <span key={tech} className="case-tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="case-actions">
                  {featured.live && (
                    <a
                      href={featured.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      id="smart-controller-live-btn"
                    >
                      <span>Live Demo</span>
                      <FiExternalLink />
                    </a>
                  )}
                  {featured.github && (
                    <a
                      href={featured.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                      id="smart-controller-github-btn"
                    >
                      <FiGithub />
                      <span>GitHub</span>
                    </a>
                  )}
                  <button
                    onClick={() => setSelectedProject(featured)}
                    className="case-read-btn"
                  >
                    <span>Full Case Study</span>
                    <FiArrowUpRight />
                  </button>
                </div>
              </div>

              <div className="case-featured-media" onClick={() => setSelectedProject(featured)}>
                <div className="media-frame-bar">
                  <span>PREVIEW // HANDTRACK.EXE</span>
                  <span>OPEN CASE STUDY ↗</span>
                </div>
                <div className="media-viewport">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    loading="lazy"
                    className="case-img"
                  />
                </div>
              </div>
            </Tilt3DCard>
          )}

          {/* Asymmetric Secondary Cases */}
          <div className="projects-secondary-grid">
            {secondary.map((project, idx) => (
              <Tilt3DCard
                key={project.id}
                id={`project-card-${project.id}`}
                maxTilt={4.5}
                className={`project-case-card ${idx === 0 ? 'ratio-major' : 'ratio-minor'}`}
                initial={{ opacity: 0, y: 26 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.22 + idx * 0.1 }}
              >
                <div className="case-card-media" onClick={() => setSelectedProject(project)}>
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="case-img"
                  />
                  <span className="media-overlay-tag">{project.caseNumber}</span>
                </div>

                <div className="case-card-body">
                  <div className="case-meta-bar">
                    <span className="case-category">{project.category}</span>
                    <span className="case-year">{project.year}</span>
                  </div>

                  <h3 className="case-card-title">{project.title}</h3>
                  <p className="case-card-desc">{project.description}</p>

                  <div className="case-tech-row">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="case-tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="case-card-footer">
                    <div className="case-footer-links">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="case-icon-link"
                        >
                          <FiGithub />
                          <span>Code</span>
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="case-icon-link live"
                        >
                          <FiExternalLink />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="case-read-btn"
                    >
                      <span>Case Study</span>
                      <FiArrowUpRight />
                    </button>
                  </div>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </div>

        {/* GitHub Archive Strip */}
        <motion.div
          className="github-archive-strip"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.45 }}
        >
          <div>
            <span className="archive-eyebrow">OPEN SOURCE ARCHIVE</span>
            <h4 className="archive-title">Browse all repositories, algorithms, and prototypes on GitHub.</h4>
          </div>
          <a
            href={siteMeta.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            id="projects-view-all-github-btn"
          >
            <FiGithub />
            <span>GitHub Profile</span>
            <FiArrowUpRight />
          </a>
        </motion.div>
      </div>

      {/* News Print Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
            <motion.div
              className="newsprint-modal"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
            >
              <div className="newsprint-modal-header">
                <div className="case-meta-bar">
                  <span className="case-number">{selectedProject.caseNumber}</span>
                  <span className="case-divider">/</span>
                  <span className="case-category">{selectedProject.category}</span>
                  <span className="case-year">{selectedProject.year}</span>
                </div>
                <button
                  className="modal-close-btn"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                >
                  <FiX />
                </button>
              </div>

              <div className="newsprint-modal-body">
                <h3 id="modal-project-title" className="newsprint-modal-title">
                  {selectedProject.title}
                </h3>

                <div className="newsprint-modal-img-wrap">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="newsprint-modal-img"
                  />
                </div>

                <div className="newsprint-columns">
                  <div className="newsprint-col">
                    <span className="spec-label">01 // PROBLEM STATEMENT</span>
                    <p>{selectedProject.problemStatement}</p>
                  </div>
                  <div className="newsprint-col">
                    <span className="spec-label">02 // TECHNICAL IMPLEMENTATION</span>
                    <p>{selectedProject.technicalImplementation}</p>
                  </div>
                </div>

                <div className="newsprint-section">
                  <span className="spec-label">03 // KEY FEATURES</span>
                  <ul className="case-highlights">
                    {selectedProject.highlights.map((item) => (
                      <li key={item}>
                        <FiCheck className="case-check" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="newsprint-section">
                  <span className="spec-label">04 // TECHNOLOGIES</span>
                  <div className="case-tech-row">
                    {selectedProject.technologies.map((tech) => (
                      <span key={tech} className="case-tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="newsprint-modal-footer">
                <button
                  type="button"
                  onClick={() => {
                    const targetId = selectedProject.id;
                    setSelectedProject(null);
                    setTimeout(() => scrollToProjectCard(targetId), 80);
                  }}
                  className="case-read-btn"
                >
                  <span>Scroll to Project Card ↓</span>
                </button>
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <FiGithub />
                    <span>GitHub Repository</span>
                  </a>
                )}
                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <FiExternalLink />
                    <span>Launch Live Demo</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
