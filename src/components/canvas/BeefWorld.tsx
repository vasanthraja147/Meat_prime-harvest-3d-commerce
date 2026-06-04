'use client';

import { Float, Sparkles } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

export function BeefWorld({ active = false }) {
  const embersRef = useRef<THREE.Points>(null);
  const count = 500;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (embersRef.current && active) {
      embersRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group visible={active}>
      <points ref={embersRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
            count={count}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          color="#ff4500"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <Float speed={2} rotationIntensity={1.5} floatIntensity={0.5}>
        <group>
          {/* Main steak */}
          <mesh>
            <boxGeometry args={[1.6, 1.1, 0.6]} />
            <meshStandardMaterial
              color="#3d0101"
              roughness={0.3}
              metalness={0.1}
            />
          </mesh>
          {/* Marbling effect */}
          <mesh scale={1.01}>
            <boxGeometry args={[1.6, 1.1, 0.6]} />
            <meshStandardMaterial
              color="#ffffff"
              transparent
              opacity={0.1}
              roughness={0.1}
              wireframe
            />
          </mesh>
        </group>
      </Float>

      <rectAreaLight
        width={10}
        height={10}
        intensity={20}
        color="#ff0000"
        position={[0, 5, 0]}
      />
    </group>
  );
}
