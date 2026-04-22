import { motion } from 'framer-motion';
import { Award, Globe, MessageSquare } from 'lucide-react';

export const CertsAndLangs = ({ certifications, languages }) => {
  return (
    <section id="extras">
      <div className="container" style={{ width: '100%', maxWidth: '1200px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem' }}>
          
          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
              <Award color="var(--secondary-color)" size={32} />
              <h2 className="secondary-glow glitch-text" data-text="Certifications" style={{ fontSize: '2rem', color: 'var(--secondary-color)' }}>Certifications</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {certifications.map((cert, index) => (
                <motion.div 
                  key={index}
                  className="glass-card tech-border"
                  whileHover={{ scale: 1.02, x: 5 }}
                  style={{ padding: '1.2rem', borderLeft: '4px solid var(--secondary-color)' }}
                >
                  <h4 style={{ color: 'var(--text-color)', fontSize: '1rem', fontWeight: 'bold', letterSpacing: '0.5px' }}>{cert}</h4>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Languages & Intro */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2.5rem' }}>
              <Globe color="var(--primary-color)" size={32} />
              <h2 className="primary-glow glitch-text" data-text="Languages" style={{ fontSize: '2rem', color: 'var(--primary-color)' }}>Languages</h2>
            </div>
            <div className="glass-card tech-border" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
              {languages.map((lang, index) => (
                <div key={index} style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.8rem' }}>
                  <p style={{ color: 'var(--primary-color)', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '0.9rem' }}>{lang.name}</p>
                  <p style={{ color: 'var(--text-dim)', fontSize: '0.8rem', letterSpacing: '1px' }}>{lang.level}</p>
                </div>
              ))}
            </div>

            <div className="glass-card tech-border" style={{ marginTop: '2.5rem', display: 'flex', alignItems: 'flex-start', gap: '1.5rem', background: 'rgba(255, 77, 77, 0.03)' }}>
              <MessageSquare size={24} color="var(--secondary-color)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
              <div>
                <p style={{ fontSize: '1.1rem', color: 'var(--text-color)', fontWeight: '700', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Status Report</p>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                  Currently deployed as a **Final Year Student** at FAST-NUCES. Optimized for **Full-Stack Performance** and **System Architecture**. 
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
