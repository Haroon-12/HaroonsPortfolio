import { motion } from 'framer-motion';
import { Terminal, Code2, Database, Layout } from 'lucide-react';

export const Skills = ({ data }) => {
  // Helper to match icons based on category name
  const getIcon = (category) => {
    const cat = category.toLowerCase();
    if (cat.includes('front')) return <Layout size={24} />;
    if (cat.includes('back')) return <Database size={24} />;
    if (cat.includes('software') || cat.includes('engineering')) return <Code2 size={24} />;
    return <Terminal size={24} />;
  };

  if (!data) return null;

  return (
    <section id="skills" style={{ background: 'transparent' }}>
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'left' }}
        >
          Technical Arsenal.
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem' }}>
          {Object.entries(data).map(([category, skills], index) => (
            <motion.div
              key={category}
              className="glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              style={{ border: 'none', background: 'rgba(255, 255, 255, 0.45)', padding: '2rem' }}
            >
              <div style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>
                {getIcon(category)}
              </div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: '800', marginBottom: '1.5rem' }}>{category}</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {skills && skills.map((skill) => (
                  <span 
                    key={skill} 
                    style={{ 
                      fontSize: '0.75rem', 
                      fontWeight: '700', 
                      padding: '6px 12px', 
                      background: '#fff', 
                      color: 'var(--secondary-color)',
                      borderRadius: '100px',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.03)',
                      border: '1px solid rgba(0,0,0,0.05)'
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
