'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, OrbitControls, useTexture, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '@/store/useStore';

const AlbumCover = ({ position, rotation, url }: { position: [number, number, number], rotation: [number, number, number], url: string }) => {
  // Using a fallback color if texture is not provided yet to avoid suspension errors
  // but we should eventually load proper textures.
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2} position={position}>
      <mesh rotation={rotation}>
        <boxGeometry args={[2, 2, 0.1]} />
        <meshStandardMaterial color="#1DB954" roughness={0.2} metalness={0.8} />
      </mesh>
    </Float>
  );
};

const VinylRecord = () => {
  const vinylRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (vinylRef.current) {
      vinylRef.current.rotation.z -= 0.01;
      vinylRef.current.rotation.x = Math.PI / 2.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={vinylRef} position={[0, 0, -2]}>
        <cylinderGeometry args={[3, 3, 0.05, 64]} />
        <meshStandardMaterial color="#050505" roughness={0.4} metalness={0.6} />
        {/* Grooves */}
        <mesh position={[0, 0.03, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1, 2.9, 64]} />
          <meshStandardMaterial color="#111" roughness={0.8} metalness={0.2} />
        </mesh>
        {/* Center label */}
        <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1, 32]} />
          <meshStandardMaterial color="#1DB954" />
        </mesh>
      </mesh>
    </Float>
  );
};

const AnimatedBackground = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = clock.getElapsedTime() * 0.1;
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -10]} scale={1.5}>
      <sphereGeometry args={[15, 64, 64]} />
      <MeshDistortMaterial 
        color="#b026ff" 
        envMapIntensity={0.5} 
        clearcoat={1} 
        clearcoatRoughness={0.1} 
        metalness={0.8} 
        roughness={0.2}
        distort={0.4}
        speed={2}
      />
    </mesh>
  );
};

export const HeroScene = () => {
  const { is3dEnabled } = useStore();

  if (!is3dEnabled) return null;

  return (
    <div className="absolute inset-0 z-0 h-screen w-full">
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#39ff14" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#ff007f" />
        
        <React.Suspense fallback={null}>
          <AnimatedBackground />
          <VinylRecord />
          
          {/* Floating Albums */}
          <AlbumCover position={[-4, 2, 0]} rotation={[0, 0.2, 0]} url="" />
          <AlbumCover position={[4, -1, 1]} rotation={[0, -0.2, 0.1]} url="" />
          <AlbumCover position={[-3, -3, -1]} rotation={[-0.1, 0.3, 0]} url="" />
          <AlbumCover position={[3, 3, -2]} rotation={[0.1, -0.1, -0.2]} url="" />
          
          <Environment preset="city" />
        </React.Suspense>
        
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} maxPolarAngle={Math.PI / 2 + 0.2} minPolarAngle={Math.PI / 2 - 0.2} />
      </Canvas>
    </div>
  );
};
