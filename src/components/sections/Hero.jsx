import { motion } from 'framer-motion';
import { ArrowRight, Code, Layout } from 'lucide-react';

const GitHubIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

const LinkedinIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

export const Hero = ({ data }) => {
  return (
    <section id="hero" style={{ paddingBottom: '0' }}>
      <div 
        className="container" 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          alignItems: 'center', 
          gap: '2rem',
          textAlign: 'left'
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          style={{ paddingBottom: '4rem' }}
        >
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{ 
              fontSize: 'clamp(0.9rem, 2vw, 1.2rem)', 
              fontWeight: '800', 
              color: 'var(--primary-color)', 
              textTransform: 'uppercase', 
              marginBottom: '1rem', 
              letterSpacing: '0.1em' 
            }}
          >
            Digital Craftsman
          </motion.h2>

          <h1 style={{ 
            fontSize: 'clamp(2.5rem, 10vw, 5.5rem)', 
            fontWeight: '900', 
            color: 'var(--secondary-color)', 
            lineHeight: '1.1', 
            marginBottom: '2rem' 
          }}>
            Hello, I'm <br />
            <span style={{ color: 'var(--primary-color)' }}>{data.name}!</span>
          </h1>

          <p style={{ 
            fontSize: 'clamp(1rem, 2vw, 1.25rem)', 
            color: 'var(--text-dim)', 
            lineHeight: '1.6', 
            marginBottom: '3rem', 
            maxWidth: '500px' 
          }}>
            I help companies build ideas into high-performance digital products and navigate the complex tech landscape of 2026.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
            <a href="#contact" className="btn-primary">
              Connect Now <ArrowRight size={20} />
            </a>
            
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <a 
                href={data.socials.github} 
                target="_blank" 
                rel="noreferrer" 
                style={{ color: 'var(--secondary-color)', transition: '0.2s' }}
                onMouseEnter={(e) => e.target.closest('a').style.color = 'var(--primary-color)'}
                onMouseLeave={(e) => e.target.closest('a').style.color = 'var(--secondary-color)'}
              >
                <GitHubIcon size={24} />
              </a>
              <a 
                href={data.socials.linkedin} 
                target="_blank" 
                rel="noreferrer" 
                style={{ color: 'var(--secondary-color)', transition: '0.2s' }}
                onMouseEnter={(e) => e.target.closest('a').style.color = 'var(--primary-color)'}
                onMouseLeave={(e) => e.target.closest('a').style.color = 'var(--secondary-color)'}
              >
                <LinkedinIcon size={24} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Spacer for 3D/Mobile Stack */}
        <div style={{ minHeight: '300px' }}></div>
      </div>
    </section>
  );
};
