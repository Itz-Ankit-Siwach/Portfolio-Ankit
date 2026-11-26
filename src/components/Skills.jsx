import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { skillGroups } from '../data/portfolioData';
import './Skills.css';

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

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

        <div className="skills-bento-grid">
          {skillGroups.map((group, idx) => (
            <motion.article
              key={group.id}
              className={`skill-bento-card ${group.span === 'wide' ? 'span-wide' : group.span === 'full' ? 'span-full' : ''
                }`}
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
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
