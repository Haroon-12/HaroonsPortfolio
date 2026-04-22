import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';

export const Projects = ({ data }) => {
  return (
    <section id="projects" style={{ background: 'transparent' }}>
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'left' }}
        >
          Featured Works.
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))', gap: '2rem' }}>
          {data.map((project, index) => (
            <motion.div 
              key={index}
              className="glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              style={{ display: 'flex', flexDirection: 'column', padding: '0', border: 'none', background: 'rgba(255, 255, 255, 0.45)', overflow: 'hidden' }}
            >
              {project.image && (
                <div style={{ width: '100%', height: '220px', overflow: 'hidden', position: 'relative' }}>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  />
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to bottom, transparent 60%, rgba(255,255,255,0.45))' }} />
                </div>
              )}
              <div style={{ display: 'flex', flexDirection: 'column', flex: 1, padding: 'clamp(1.5rem, 2vw, 2.5rem)' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', fontWeight: '800', marginBottom: '1rem', color: 'var(--secondary-color)' }}>
                  {project.title}
                </h3>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  {project.description}
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem', marginTop: 'auto' }}>
                {project.tech.map((t) => (
                  <span key={t} style={{ fontSize: '0.7rem', color: 'var(--primary-color)', fontWeight: '700', padding: '4px 10px', background: 'rgba(79, 70, 229, 0.08)', borderRadius: '100px' }}>
                    {t}
                  </span>
                ))}
              </div>

              <div style={{ borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '1.5rem' }}>
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="btn-secondary"
                >
                  <Code2 size={16} /> View Code
                </a>
              </div>
            </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
