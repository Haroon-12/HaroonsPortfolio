import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';

export const Timeline = ({ education = [], experience = [], isEducationOnly = false }) => {
  const items = isEducationOnly ? education : experience;
  const isExp = !isEducationOnly;

  return (
    <section id={isEducationOnly ? "education" : "experience"} style={{ background: 'transparent' }}>
      <div className="container">
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '4rem' }}
        >
          <div style={{ padding: '0.75rem', background: 'rgba(79, 70, 229, 0.1)', color: 'var(--primary-color)', borderRadius: '16px' }}>
            {isExp ? <Briefcase size={28} /> : <GraduationCap size={28} />}
          </div>
          <h2 className="section-title" style={{ marginBottom: 0, textAlign: 'left' }}>
            {isExp ? "Professional Experience." : "Academic Foundation."}
          </h2>
        </motion.div>

        <div style={{ borderLeft: '2px solid #e2e8f0', paddingLeft: '3rem', position: 'relative' }}>
          {items.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              style={{ position: 'relative', marginBottom: '4rem' }}
            >
              {/* Timeline Indicator */}
              <div style={{ 
                position: 'absolute', 
                left: '-3.7rem', 
                top: '0.5rem', 
                width: '1.2rem', 
                height: '1.2rem', 
                background: '#fff', 
                border: '3px solid var(--primary-color)',
                borderRadius: '50%',
                zIndex: 2
              }} />

              <div style={{ maxWidth: '800px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--primary-color)', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                   {item.period}
                </span>
                <h3 style={{ fontSize: '1.75rem', fontWeight: '800', marginTop: '0.5rem', color: 'var(--secondary-color)' }}>
                  {isExp ? item.role : item.degree}
                </h3>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-dim)', marginBottom: '1.5rem' }}>
                   {isExp ? item.company : item.school}
                </h4>
                
                {isExp ? (
                  <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-dim)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                    {item.details.map((detail, i) => (
                      <li key={i} style={{ marginBottom: '0.8rem' }}>{detail}</li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ color: 'var(--text-dim)', fontSize: '1.05rem', lineHeight: '1.7' }}>
                    {item.details}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
