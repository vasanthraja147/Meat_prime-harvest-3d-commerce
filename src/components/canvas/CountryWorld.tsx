'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Float } from '@react-three/drei';

export function CountryWorld({ active = false }) {
  const count = 1000;
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = THREE.MathUtils.randFloatSpread(20);
      const y = THREE.MathUtils.randFloatSpread(20);
      const z = THREE.MathUtils.randFloatSpread(20);
      const s = Math.random() * 0.1;
      temp.push({ x, y, z, s, t: Math.random() * 100 });
    }
    return temp;
  }, []);

  useFrame((state) => {
    if (!meshRef.current || !active) return;

    particles.forEach((p, i) => {
      const { x, y, z, s, t } = p;
      const time = state.clock.getElapsedTime() + t;

      // Simulating wind movement
      dummy.position.set(
        x + Math.sin(time * 0.5) * 2,
        y + Math.cos(time * 0.3) * 2,
        z + Math.sin(time * 0.2) * 2
      );
      dummy.scale.set(s, s, s);
      dummy.rotation.set(time * 0.2, time * 0.3, 0);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group visible={active}>
      <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
        <planeGeometry args={[1, 1]} />
        <meshStandardMaterial color="#4ade80" transparent opacity={0.4} side={THREE.DoubleSide} />
      </instancedMesh>

      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[0, 0, 0]}>
          <coneGeometry args={[1, 2, 32]} />
          <meshStandardMaterial color="#8b4513" roughness={0.8} />
        </mesh>
      </Float>

      <directionalLight position={[5, 5, 5]} intensity={1} color="#fcd34d" />
    </group>
  );
}
