'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float, useCursor, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

export function BroilerModel({ active = false }) {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  useFrame((state) => {
    if (!meshRef.current) return;

    if (active) {
      const t = state.clock.getElapsedTime();
      meshRef.current.rotation.y = Math.sin(t / 4) / 4;
      meshRef.current.rotation.x = Math.cos(t / 4) / 8;

      const targetX = state.mouse.x * 0.5;
      const targetY = state.mouse.y * 0.5;
      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetX, 0.1);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.1);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group ref={meshRef} scale={active ? 1.5 : 0}>
        {/* Main Body */}
        <mesh
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <sphereGeometry args={[1, 64, 64]} />
          <MeshDistortMaterial
            color="#fdf2f2"
            speed={1}
            distort={0.25}
            radius={1}
            roughness={0.15}
            metalness={0.05}
          />
        </mesh>
        {/* Organic Details */}
        <mesh position={[0.7, 0, 0]}>
          <sphereGeometry args={[0.4, 32, 32]} />
          <MeshWobbleMaterial color="#fdf2f2" factor={0.2} speed={1} roughness={0.2} />
        </mesh>
        <mesh position={[-0.7, 0, 0]}>
          <sphereGeometry args={[0.4, 32, 32]} />
          <MeshWobbleMaterial color="#fdf2f2" factor={0.2} speed={1} roughness={0.2} />
        </mesh>
      </group>
    </Float>
  );
}
