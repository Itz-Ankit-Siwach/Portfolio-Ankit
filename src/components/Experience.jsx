import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { FiMapPin, FiCalendar, FiExternalLink, FiCheck } from 'react-icons/fi';
import { experienceData } from '../data/portfolioData';
import './Experience.css';

export default function Experience() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="experience-section" ref={sectionRef}>
      <div className="container">
        <motion.div
          className="editorial-header"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="editorial-header-top">
            <span className="section-index">02 // CAREER TIMELINE</span>
            <span className="section-meta-tag">BENGALURU · ON-SITE</span>
          </div>
          <h2 className="editorial-title">
            Professional <span className="accent-word">Experience.</span>
          </h2>
          <p className="editorial-subtitle">
            Production Generative AI pipelines and enterprise Digital Experience Platforms.
          </p>
        </motion.div>

        <div className="editorial-timeline" ref={timelineRef}>
          <div className="timeline-track" aria-hidden="true">
            <motion.div className="timeline-progress" style={{ scaleY: lineScaleY }} />
          </div>

          {experienceData.map((exp, idx) => (
            <motion.article
              key={exp.id}
              className={`timeline-entry ${exp.isCurrent ? 'is-current' : ''}`}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + idx * 0.14 }}
            >
              <div className="timeline-marker" aria-hidden="true">
                <span className={`marker-dot ${exp.isCurrent ? 'active' : ''}`} />
              </div>

              <div className="exp-editorial-card">
                <div className="exp-card-top">
                  <div>
                    <div className="exp-company-row">
                      <h3 className="exp-company-name">{exp.company}</h3>
                      {exp.isCurrent ? (
                        <span className="exp-badge-current">CURRENT</span>
                      ) : (
                        <span className="exp-badge-muted">{exp.formerName}</span>
                      )}
                    </div>
                    {exp.isCurrent && (
                      <p className="exp-former-note">{exp.formerName}</p>
                    )}
                    <div className="exp-location">
                      <FiMapPin />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  {exp.linkedin && (
                    <a
                      href={exp.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="exp-verify-link"
                      aria-label="Verify on LinkedIn"
                    >
                      <span>LinkedIn</span>
                      <FiExternalLink />
                    </a>
                  )}
                </div>

                {/* Roles / Progression */}
                <div className="exp-roles-list">
                  {exp.roles.map((role) => (
                    <div key={role.title} className="exp-role-row">
                      <div className="exp-role-title-group">
                        <h4 className="exp-role-title">{role.title}</h4>
                        <span className="exp-role-type">{role.type}</span>
                      </div>
                      <div className="exp-role-duration">
                        <FiCalendar />
                        <span>{role.duration}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Highlight & Responsibilities */}
                <div className="exp-contributions">
                  <span className="exp-sub-label">KEY WORK // {exp.projectHighlight}</span>
                  <ul className="exp-resp-list">
                    {exp.responsibilities.map((item) => (
                      <li key={item}>
                        <FiCheck className="resp-check" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="exp-tech-row">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="exp-tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
