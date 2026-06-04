'use client';

import { useMemo, useRef, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export function AddToCartAnimation({ startPosition, onComplete }: { startPosition: THREE.Vector3, onComplete: () => void }) {
  const meshRef = useRef<THREE.Points>(null);
  const count = 150;
  const { viewport } = useThree();

  const particles = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = startPosition.x;
      pos[i * 3 + 1] = startPosition.y;
      pos[i * 3 + 2] = startPosition.z;

      vel[i * 3] = (Math.random() - 0.5) * 0.4;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.4;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.4;
    }
    return { pos, vel };
  }, [startPosition]);

  const [progress, setProgress] = useState(0);

  // Target the top right where the cart icon usually sits
  const target = useMemo(() => {
    return new THREE.Vector3(viewport.width / 2.5, viewport.height / 2.5, 0);
  }, [viewport]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const positions = meshRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const pIdx = i * 3;
      // Interpolate towards target with easing-in
      positions[pIdx] += (particles.vel[pIdx] * (1 - progress) + (target.x - positions[pIdx]) * progress * 0.2);
      positions[pIdx + 1] += (particles.vel[pIdx + 1] * (1 - progress) + (target.y - positions[pIdx + 1]) * progress * 0.2);
      positions[pIdx + 2] += (particles.vel[pIdx + 2] * (1 - progress) + (target.z - positions[pIdx + 2]) * progress * 0.2);
    }

    meshRef.current.geometry.attributes.position.needsUpdate = true;
    setProgress(prev => {
      if (prev >= 1) {
        onComplete();
        return 1;
      }
      return prev + delta * 1.5; // Slightly faster animation
    });
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particles.pos, 3]}
          count={count}
          array={particles.pos}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#ffd700"
        transparent
        opacity={1 - Math.pow(progress, 2)}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
