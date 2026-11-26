import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiAward, FiCalendar, FiMapPin, FiCheck } from 'react-icons/fi';
import { educationData } from '../data/portfolioData';
import './Education.css';

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="education" className="education-section">
      <div className="container" ref={ref}>
        <motion.div
          className="editorial-header"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="editorial-header-top">
            <span className="section-index">05 // ACADEMIC FOUNDATION</span>
            <span className="section-meta-tag">{educationData.duration}</span>
          </div>
          <h2 className="editorial-title">
            Higher <span className="accent-word">Education.</span>
          </h2>
        </motion.div>

        <motion.div
          className="edu-editorial-grid"
          initial={{ opacity: 0, y: 26 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="edu-primary-col">
            <div className="edu-meta-strip">
              <span className="edu-gpa-badge">
                <FiAward />
                <span>{educationData.gpa}</span>
              </span>
              <span className="edu-duration-tag">
                <FiCalendar />
                <span>{educationData.duration}</span>
              </span>
              <span className="edu-location-tag">
                <FiMapPin />
                <span>{educationData.location}</span>
              </span>
            </div>

            <h3 className="edu-institution">{educationData.institution}</h3>
            <p className="edu-degree">{educationData.degree}</p>
            <p className="edu-field">{educationData.field}</p>
            <p className="edu-summary">{educationData.summary}</p>
          </div>

          <div className="edu-coursework-col">
            <span className="edu-col-label">CORE COURSEWORK</span>
            <ul className="edu-coursework-list">
              {educationData.coursework.map((course) => (
                <li key={course}>
                  <FiCheck className="edu-check" />
                  <span>{course}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
