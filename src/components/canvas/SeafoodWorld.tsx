'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Float, Sparkles } from '@react-three/drei';

export function SeafoodWorld({ active = false }) {
  const schoolRef = useRef<THREE.Group>(null);

  const fishCount = 10;
  const fishes = useMemo(() => {
    return Array.from({ length: fishCount }).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10
      ],
      speed: 0.5 + Math.random(),
      offset: Math.random() * Math.PI * 2
    }));
  }, []);

  useFrame((state) => {
    if (schoolRef.current && active) {
      const t = state.clock.getElapsedTime();
      schoolRef.current.children.forEach((child, i) => {
        const fish = fishes[i];
        child.position.x = fish.position[0] + Math.sin(t * fish.speed + fish.offset) * 2;
        child.position.y = fish.position[1] + Math.cos(t * fish.speed * 0.8 + fish.offset) * 1;
        child.rotation.y = Math.atan2(Math.cos(t * fish.speed + fish.offset), 1) + Math.PI / 2;
      });
    }
  });

  return (
    <group visible={active}>
      {/* Underwater Atmosphere */}
      <Sparkles count={200} scale={15} size={2} speed={0.4} color="#3b82f6" />

      <group ref={schoolRef}>
        {fishes.map((fish, i) => (
          <mesh key={i} scale={0.2}>
            <sphereGeometry args={[1, 32, 16]} />
            <meshStandardMaterial color="#60a5fa" metalness={0.8} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Main Product Showcase */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <mesh position={[0, 0, 0]}>
          <capsuleGeometry args={[0.5, 2, 32, 64]} />
          <meshStandardMaterial
            color="#93c5fd"
            metalness={0.9}
            roughness={0.1}
            emissive="#1e3a8a"
            emissiveIntensity={0.2}
          />
        </mesh>
      </Float>

      {/* Underwater Lighting */}
      <directionalLight position={[0, 10, 0]} intensity={2} color="#00ffff" />
      <pointLight position={[5, -5, 5]} intensity={1} color="#0000ff" />
    </group>
  );
}
