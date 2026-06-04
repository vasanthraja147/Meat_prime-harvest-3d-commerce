'use client';

import { useScroll } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef, useState } from 'react';
import * as THREE from 'three';
import { BroilerModel } from './BroilerModel';
import { CountryWorld } from './CountryWorld';
import { MuttonWorld } from './MuttonWorld';
import { BeefWorld } from './BeefWorld';
import { SeafoodWorld } from './SeafoodWorld';
import { useCart } from '@/components/providers/CartProvider';
import { AddToCartAnimation } from './AddToCartAnimation';

export function WorldController() {
  const scroll = useScroll();
  const [world, setWorld] = useState(0);
  const group = useRef<THREE.Group>(null);
  const { animationPos, setAnimationPos } = useCart();

  useFrame((state) => {
    const offset = scroll.offset;
    const newWorld = Math.floor(offset * 4.99);
    if (newWorld !== world) setWorld(newWorld);

    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, offset * Math.PI, 0.05);
      const targetZ = world === 4 ? -5 : 0;
      group.current.position.z = THREE.MathUtils.lerp(group.current.position.z, targetZ, 0.05);
    }
  });

  return (
    <group ref={group}>
      <BroilerModel active={world === 0} />
      <CountryWorld active={world === 1} />
      <MuttonWorld active={world === 2} />
      <BeefWorld active={world === 3} />
      <SeafoodWorld active={world === 4} />

      {animationPos && (
        <AddToCartAnimation
          startPosition={animationPos}
          onComplete={() => setAnimationPos(null)}
        />
      )}
    </group>
  );
}
