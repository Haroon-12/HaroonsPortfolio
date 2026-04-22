import { Canvas } from '@react-three/fiber';
import { Experience } from './components/3d/Experience';
import { Hero } from './components/sections/Hero';
import { Intro } from './components/sections/Intro';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Contact } from './components/sections/Contact';
import { Timeline } from './components/sections/Timeline';
import { CertsAndLangs } from './components/sections/CertsAndLangs';
import { motion } from 'framer-motion';

import portfolioData from './data/portfolio';

function App() {
  return (
    <div className="app-container">
      <Canvas 
        shadows 
        dpr={[1, 2]} 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: -1,
          pointerEvents: 'none'
        }}
      >
        <Experience />
      </Canvas>

      <main>
        {/* Section 1: Hero (Name) */}
        <Hero data={portfolioData} />

        {/* Section 2: Intro (Detailed Services) */}
        <Intro data={portfolioData} />

        {/* Section 3: Projects */}
        <Projects data={portfolioData.projects} />

        {/* Section 4: Experience */}
        <Timeline education={[]} experience={portfolioData.experience} />

        {/* Section 5: Skills */}
        <Skills data={portfolioData.skills} />

        {/* Section 6: Education (Moved from Timeline) */}
        <Timeline education={portfolioData.education} experience={[]} isEducationOnly />

        {/* Section 7: Contact */}
        <Contact info={portfolioData.socials} />
      </main>

      <footer style={{ padding: '3rem', textAlign: 'center', opacity: 0.8, background: '#fff', borderTop: '1px solid #eee' }}>
        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
          &copy; {new Date().getFullYear()} {portfolioData.name}. Designed for the future.
        </p>
      </footer>
    </div>
  );
}

export default App;
