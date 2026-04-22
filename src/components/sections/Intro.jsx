import { motion } from 'framer-motion';
import { Layout, Globe, Server, Database } from 'lucide-react';

export const Intro = ({ data }) => {
  const services = [
    {
      icon: <Globe size={24} />,
      title: "Frontend Engineering",
      desc: "Creating high-performance, accessible, and stunning user interfaces using React, Next.js, and modern CSS."
    },
    {
      icon: <Server size={24} />,
      title: "Backend Development",
      desc: "Building robust, scalable server-side systems and APIs to power complex digital platforms."
    },
    {
      icon: <Database size={24} />,
      title: "Full-Stack Solutions",
      desc: "End-to-end development, ensuring seamless integration between data, business logic, and UI."
    },
    {
      icon: <Layout size={24} />,
      title: "UI/UX Architecture",
      desc: "Designing intuitive user journeys and scalable design systems for modern web applications."
    }
  ];

  return (
    <section id="intro" style={{ background: 'transparent' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ maxWidth: '800px', marginBottom: 'clamp(2.5rem, 5vh, 5rem)' }}
        >
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>What I Do.</h2>
          <p style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)', color: 'var(--text-dim)', lineHeight: '1.6' }}>
            I help companies and entrepreneurs bring their digital visions to life. From architectural design to deployment, 
            I provide expert engineering to build systems that are fast, secure, and delightful to use.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(250px, 45%, 300px), 1fr))', gap: '1.5rem' }}>
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              style={{ border: 'none', background: 'rgba(255, 255, 255, 0.4)' }}
            >
              <div style={{ color: 'var(--primary-color)', marginBottom: '1.5rem' }}>
                {service.icon}
              </div>
              <h3 style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', marginBottom: '1rem', fontWeight: '800' }}>{service.title}</h3>
              <p style={{ color: 'var(--text-dim)', fontSize: '0.95rem', lineHeight: '1.5' }}>
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
