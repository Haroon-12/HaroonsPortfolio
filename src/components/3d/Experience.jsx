import { OrbitControls, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import { Suspense, useRef, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

const TechAvatar = ({ isMobile }) => {
  const avatarRef = useRef();
  
  useFrame((state) => {
    if (avatarRef.current) {
      avatarRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      avatarRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.05 + (isMobile ? -2 : 0.5);
    }
  });

  return (
    <group ref={avatarRef} position={isMobile ? [0, -2, -2] : [2.5, 0.5, 0]}>
      {/* Robot Body - White Ceramic / Chrome Style */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[0.4, 0.5, 0.4]} />
        <meshStandardMaterial color="#fff" roughness={0.1} metalness={0.8} />
      </mesh>
      
      {/* Visor - Clean Blue Pulse */}
      <mesh position={[0, 0.6, 0.21]}>
        <planeGeometry args={[0.3, 0.1]} />
        <meshStandardMaterial color="#4f46e5" emissive="#4f46e5" emissiveIntensity={2} />
      </mesh>

      {/* Industrial Neck / Joints */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.1, 0.15, 0.3]} />
        <meshStandardMaterial color="#ddd" metalness={1} />
      </mesh>

      {/* Chest / Shoulders */}
      <mesh position={[0, -0.1, 0]} castShadow>
        <boxGeometry args={[1, 0.4, 0.6]} />
        <meshStandardMaterial color="#f8f8f8" roughness={0.2} metalness={0.5} />
      </mesh>
    </group>
  );
};

const StudioEnvironment = () => {
  return (
    <group>
      {/* Floor - Clean White Reflective */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#f1f3f7" roughness={0.3} metalness={0.1} />
      </mesh>

      {/* Infinite Back Wall */}
      <mesh position={[0, 10, -15]}>
        <planeGeometry args={[100, 40]} />
        <meshStandardMaterial color="#f8fafc" roughness={1} />
      </mesh>
    </group>
  );
};

export const Experience = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 1, isMobile ? 12 : 10]} fov={isMobile ? 45 : 35} />
      <OrbitControls 
        enablePan={false} 
        enableZoom={false} 
        maxPolarAngle={Math.PI / 1.8} 
        minPolarAngle={Math.PI / 2.5}
        target={isMobile ? [0, 0, 0] : [1, 1, 0]}
      />
      
      <color attach="background" args={["#f8fafc"]} />
      <Environment preset="apartment" environmentIntensity={0.5} />
      
      <ambientLight intensity={0.6} />
      
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={2} 
        castShadow 
      />
      <pointLight position={[-5, 5, 2]} color="#4f46e5" intensity={20} />

      <Suspense fallback={null}>
        <StudioEnvironment />
        <TechAvatar isMobile={isMobile} />
        <ContactShadows resolution={1024} scale={20} blur={2.5} opacity={0.4} far={10} color="#64748b" />
      </Suspense>

      <EffectComposer disableNormalPass>
        <Bloom luminanceThreshold={1.2} mipmapBlur intensity={0.5} radius={0.4} />
        <Vignette eskil={false} offset={0.5} darkness={0.3} />
      </EffectComposer>
    </>
  );
};
