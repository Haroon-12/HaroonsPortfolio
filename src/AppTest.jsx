import { Canvas } from '@react-three/fiber';
import { Experience } from './components/3d/Experience';
import { Hero } from './components/sections/Hero';

const portfolioData = {
  name: "Muhammad Haroon Waheed",
  role: "Full Stack Developer",
  location: "Gujrat, Pakistan",
  socials: {
    github: "https://github.com/Haroon-12",
    linkedin: "https://www.linkedin.com/in/haroon-waheed-a46b452b1/",
    email: "haroonmust123@gmail.com"
  }
};

function App() {
  return (
    <div>
      <Canvas shadows dpr={[1, 2]}>
        <Experience />
      </Canvas>
      <Hero data={portfolioData} />
    </div>
  );
}

export default App;
