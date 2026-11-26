import { lazy, Suspense, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiArrowUpRight, FiX } from 'react-icons/fi';
import { experienceData, projectsData, skillGroups } from '../data/portfolioData';
import { WebGLErrorBoundary, useSceneCapabilities } from './three/WebGLGuard';
import './Skills.css';

const OrbitalTechScene = lazy(() => import('./three/OrbitalTechScene'));

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { containerRef: orbitRef, inView: orbitInView, canRenderWebGL } = useSceneCapabilities('120px');
  const [selectedSkill, setSelectedSkill] = useState(null);

  const matchingProjects = selectedSkill
    ? projectsData.filter((p) =>
        p.technologies.some((t) => t.toLowerCase().includes(selectedSkill.toLowerCase()))
      )
    : [];

  const matchingExperience = selectedSkill
    ? experienceData.filter((exp) =>
        exp.technologies.some((t) => t.toLowerCase().includes(selectedSkill.toLowerCase()))
      )
    : [];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="skills" className="skills-section">
      <div className="container" ref={ref}>
        <motion.div
          className="editorial-header"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="editorial-header-top">
            <span className="section-index">03 // TECHNICAL MATRIX</span>
            <span className="section-meta-tag">8 CORE DOMAINS</span>
          </div>
          <h2 className="editorial-title">
            Technical <span className="accent-word">Capabilities.</span>
          </h2>
          <p className="editorial-subtitle">
            Languages, AI/ML frameworks, agentic orchestration, and enterprise platforms used in production.
          </p>
        </motion.div>

        {canRenderWebGL && (
          <div ref={orbitRef} className="skills-orbital-panel">
            <div className="orbital-panel-bar">
              <span className="orbital-bar-tag">03.A // INTERACTIVE TECH ORBIT</span>
              <span className="orbital-bar-hint">
                {selectedSkill
                  ? `ACTIVE: ${selectedSkill.toUpperCase()}`
                  : 'CLICK ANY NODE TO TRACE PROJECT USAGE · DRAG TO ORBIT'}
              </span>
            </div>

            <WebGLErrorBoundary fallback={null}>
              <Suspense fallback={<div className="orbital-loading">Initializing 3D Orbit…</div>}>
                <OrbitalTechScene
                  inView={orbitInView}
                  selectedSkill={selectedSkill}
                  onSelectSkill={setSelectedSkill}
                />
              </Suspense>
            </WebGLErrorBoundary>

            {selectedSkill && (
              <div className="orbital-selection-bar">
                <div className="orbital-selection-info">
                  <span className="orbital-sel-name">{selectedSkill}</span>
                  {matchingProjects.length > 0 && (
                    <div className="orbital-sel-projects">
                      <span className="orbital-sel-label">Projects:</span>
                      {matchingProjects.map((proj) => (
                        <button
                          key={proj.id}
                          type="button"
                          onClick={() => scrollTo('projects')}
                          className="orbital-proj-pill"
                        >
                          <span>{proj.title}</span>
                          <FiArrowUpRight />
                        </button>
                      ))}
                    </div>
                  )}
                  {matchingExperience.length > 0 && (
                    <div className="orbital-sel-projects">
                      <span className="orbital-sel-label">Experience:</span>
                      {matchingExperience.map((exp) => (
                        <button
                          key={exp.id}
                          type="button"
                          onClick={() => scrollTo('experience')}
                          className="orbital-proj-pill exp-pill"
                        >
                          <span>{exp.company} · {exp.projectHighlight}</span>
                          <FiArrowUpRight />
                        </button>
                      ))}
                    </div>
                  )}
                  {matchingProjects.length === 0 && matchingExperience.length === 0 && (
                    <span className="orbital-sel-label">
                      Core production stack · Highlighted in matrix below
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  className="orbital-clear-btn"
                  aria-label="Clear selected technology"
                >
                  <FiX />
                </button>
              </div>
            )}
          </div>
        )}

        <div className="skills-bento-grid">
          {skillGroups.map((group, idx) => {
            const hasSelected =
              selectedSkill &&
              group.skills.some((s) => s.toLowerCase().includes(selectedSkill.toLowerCase()));
            return (
              <motion.article
                key={group.id}
                className={`skill-bento-card ${
                  group.span === 'wide' ? 'span-wide' : group.span === 'full' ? 'span-full' : ''
                } ${hasSelected ? 'skill-card-highlighted' : ''}`}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.08 + idx * 0.05 }}
              >
                <div className="skill-card-head">
                  <span className="skill-index">{group.index}</span>
                  <span className="skill-count">{group.skills.length} ITEMS</span>
                </div>

                <h3 className="skill-category-title">{group.category}</h3>
                <p className="skill-category-desc">{group.description}</p>

                <div className="skill-tags-wrap">
                  {group.skills.map((skill) => {
                    const isMatch =
                      selectedSkill && skill.toLowerCase().includes(selectedSkill.toLowerCase());
                    return (
                      <span
                        key={skill}
                        className={`skill-tag ${isMatch ? 'skill-tag-active' : ''}`}
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
