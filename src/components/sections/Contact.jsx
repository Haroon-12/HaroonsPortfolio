import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState, useRef } from 'react';
import emailjs from 'emailjs-com';

export const Contact = ({ info }) => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs.sendForm('service_2vnle5i', 'template_safcdnj', formRef.current, '5qx4GlNEaa3OO3Yig')
      .then(() => {
        setLoading(false);
        setSuccess(true);
        formRef.current.reset();
        setTimeout(() => setSuccess(false), 5000);
      })
      .catch((error) => {
        setLoading(false);
        alert('Failed to send. Please check your EmailJS keys.');
      });
  };

  return (
    <section id="contact" style={{ background: 'transparent' }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Let's Build Something.
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem' }}>
          {/* Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p style={{ fontSize: '1.25rem', color: 'var(--text-dim)', marginBottom: '3rem', lineHeight: '1.6' }}>
              I'm open to freelance work, full-stack roles, and interesting technical partnerships. 
              Let's discuss how we can work together.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ padding: '0.8rem', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                  <Mail color="var(--primary-color)" size={24} />
                </div>
                <div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: '700', textTransform: 'uppercase' }}>Email</p>
                  <p style={{ fontWeight: '800', color: 'var(--secondary-color)' }}>{info.email}</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ padding: '0.8rem', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                  <Phone color="var(--primary-color)" size={24} />
                </div>
                <div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: '700', textTransform: 'uppercase' }}>Phone</p>
                  <p style={{ fontWeight: '800', color: 'var(--secondary-color)' }}>{info.phone || "(+92) 346-8922038"}</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ padding: '0.8rem', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                  <MapPin color="var(--primary-color)" size={24} />
                </div>
                <div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontWeight: '700', textTransform: 'uppercase' }}>Location</p>
                  <p style={{ fontWeight: '800', color: 'var(--secondary-color)' }}>Islamabad, Pakistan</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{ background: '#fff', border: 'none', padding: '3rem' }}
          >
            <form ref={formRef} onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <input 
                type="text" 
                name="from_name" 
                placeholder="Full Name" 
                required 
                style={{ padding: '1.2rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '1rem', outline: 'none' }} 
              />
              <input 
                type="email" 
                name="email_id" 
                placeholder="Email Address" 
                required 
                style={{ padding: '1.2rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '1rem', outline: 'none' }} 
              />
              <textarea 
                name="message" 
                placeholder="Your Message" 
                rows="5" 
                required 
                style={{ padding: '1.2rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '1rem', outline: 'none', resize: 'none' }} 
              />
              <button type="submit" className="btn-primary" disabled={loading} style={{ justifyContent: 'center', width: '100%' }}>
                {loading ? 'Sending...' : success ? 'Message Sent!' : 'Send Message'}
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
