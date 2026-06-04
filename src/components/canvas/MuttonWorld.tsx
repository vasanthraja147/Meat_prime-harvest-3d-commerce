'use client';

import { Float } from '@react-three/drei';
import * as THREE from 'three';

export function MuttonWorld({ active = false }) {
  return (
    <group visible={active}>
      {/* Premium Pedestal */}
      <mesh position={[0, -2, 0]}>
        <cylinderGeometry args={[2, 2.5, 0.5, 64]} />
        <meshStandardMaterial color="#111" metalness={1} roughness={0.1} />
      </mesh>

      <Float speed={3} rotationIntensity={2} floatIntensity={1}>
        <group>
          {/* Ribs section */}
          <mesh position={[0, 0, 0]}>
            <torusKnotGeometry args={[0.7, 0.25, 128, 32]} />
            <meshStandardMaterial
              color="#5e0000"
              roughness={0.2}
              metalness={0.1}
              emissive="#200000"
              emissiveIntensity={0.5}
            />
          </mesh>
          {/* Fat layering */}
          <mesh position={[0, 0, 0.1]} rotation={[0.5, 0, 0]}>
            <torusKnotGeometry args={[0.72, 0.1, 128, 32]} />
            <meshStandardMaterial color="#fffbe6" roughness={0.1} />
          </mesh>
        </group>
      </Float>

      <spotLight
        position={[0, 10, 0]}
        intensity={8}
        angle={0.2}
        penumbra={1}
        color="#ffd700"
        castShadow
      />
    </group>
  );
}
