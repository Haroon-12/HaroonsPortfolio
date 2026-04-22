import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { title: 'Home', href: '#hero' },
    { title: 'Intro', href: '#intro' },
    { title: 'Projects', href: '#projects' },
    { title: 'Experience', href: '#experience' },
    { title: 'Skills', href: '#skills' },
    { title: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      style={{
        position: 'fixed',
        top: '1.5rem',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        width: '90%',
        maxWidth: '1000px',
        transition: 'all 0.3s ease'
      }}
    >
      <div 
        className="glass-card"
        style={{
          padding: '0.75rem 1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderRadius: '100px',
          background: scrolled ? 'rgba(255, 255, 255, 0.6)' : 'rgba(255, 255, 255, 0.4)',
          border: '1px solid rgba(255, 255, 255, 0.3)'
        }}
      >
        {/* Logo / Name */}
        <a href="#hero" style={{ textDecoration: 'none', fontWeight: '800', color: 'var(--secondary-color)', fontSize: '1.1rem' }}>
          HW<span style={{ color: 'var(--primary-color)' }}>.</span>
        </a>

        {/* Desktop Links */}
        <div style={{ display: 'none', gap: '2rem' }} className="desktop-menu">
          {navLinks.map((link) => (
            <a 
              key={link.title} 
              href={link.href} 
              style={{ textDecoration: 'none', color: 'var(--text-dim)', fontWeight: '600', fontSize: '0.9rem', transition: '0.2s' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--primary-color)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-dim)'}
            >
              {link.title}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          style={{ background: 'none', border: 'none', color: 'var(--secondary-color)', cursor: 'pointer', display: 'flex' }}
          className="mobile-toggle"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Inline CSS for Desktop/Mobile Display (Quick workaround for pure CSS) */}
        <style dangerouslySetInnerHTML={{ __html: `
          @media (min-width: 769px) {
            .desktop-menu { display: flex !important; }
            .mobile-toggle { display: none !important; }
          }
        `}} />
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 10, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="glass-card"
            style={{
              marginTop: '0.5rem',
              borderRadius: '24px',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              border: '1px solid rgba(255, 255, 255, 0.3)'
            }}
          >
            {navLinks.map((link) => (
              <a 
                key={link.title} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                style={{ textDecoration: 'none', color: 'var(--secondary-color)', fontWeight: '700', fontSize: '1rem' }}
              >
                {link.title}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
