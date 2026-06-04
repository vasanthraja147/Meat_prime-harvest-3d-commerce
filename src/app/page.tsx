'use client';

import { Intro } from "@/components/sections/Intro";
import { Scene } from "@/components/canvas/Scene";
import { Particles } from "@/components/canvas/Particles";
import { WorldController } from "@/components/canvas/WorldController";
import { Environment, ScrollControls, Scroll } from "@react-three/drei";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { FloatingCart } from "@/components/ui/FloatingCart";
import { motion } from "framer-motion";
import { useCart } from "@/components/providers/CartProvider";
import * as THREE from 'three';

const WORLD_DATA = [
  {
    id: "broiler-1",
    title: "Broiler Excellence",
    description: "Premium selection, meticulously raised for superior tenderness and succulence. The gold standard for modern poultry.",
    price: 12.99
  },
  {
    id: "country-1",
    title: "Country Heritage",
    description: "Authentic free-range growth, delivering a rich, traditional flavor profile that speaks of nature's purity.",
    price: 18.50
  },
  {
    id: "mutton-1",
    title: "Mountain Mutton",
    description: "Gourmet lamb from the highest peaks. Tender, aromatic, and presented on a marble stage for the discerning palate.",
    price: 24.99
  },
  {
    id: "beef-1",
    title: "Aged Beef",
    description: "Luxury steakhouse quality cuts. Intensely marbled and aged to perfection for an unparalleled culinary experience.",
    price: 45.00
  },
  {
    id: "seafood-1",
    title: "Deep Sea Bounty",
    description: "Freshly harvested from the ocean's depths. Pristine quality seafood, handled with the utmost care for purity.",
    price: 32.00
  }
];

export default function Home() {
  const { addToCart } = useCart();

  return (
    <main className="relative h-screen w-full bg-black">
      <Intro />
      <FloatingCart />

      <Scene>
        <ScrollControls pages={5} damping={0.3}>
          <color attach="background" args={["#000000"]} />
          <fog attach="fog" args={["#000000", 5, 20]} />

          <ambientLight intensity={0.2} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
          <pointLight position={[-10, -10, -10]} color="orange" intensity={1} />

          <Particles />
          <WorldController />
          <Environment preset="city" />

          <Scroll html>
            <div className="w-screen">
              {/* Hero Section */}
              <section className="h-screen flex flex-col items-center justify-center p-10 text-center">
                <div className="overflow-hidden mb-4">
                  <motion.h1
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 4 }}
                    className="text-[12vw] font-black tracking-tighter uppercase leading-[0.8] text-white"
                  >
                    Prime <span className="text-accent">Harvest</span>
                  </motion.h1>
                </div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 4.5 }}
                  className="max-w-2xl text-xl font-light tracking-[0.5em] text-white/40 uppercase"
                >
                  Freshness Perfected.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 5 }}
                  className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
                >
                  <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-4">Scroll to Explore</span>
                  <div className="w-[1px] h-20 bg-gradient-to-b from-white/40 to-transparent" />
                </motion.div>
              </section>

              {/* World Sections */}
              {WORLD_DATA.map((world, i) => (
                <section key={i} className="h-screen flex items-center justify-start px-10 md:px-24">
                  <div className="w-full max-w-7xl flex flex-col items-start">
                    <GlassCard
                      title={world.title}
                      description={world.description}
                      price={`$${world.price.toFixed(2)}`}
                    >
                      <MagneticButton
                        onClick={() => addToCart(
                          { id: world.id, name: world.title, price: world.price },
                          new THREE.Vector3(0, 0, 0) // Placeholder position for animation
                        )}
                        className="text-xs py-3 px-6"
                      >
                        Add to Cart
                      </MagneticButton>
                    </GlassCard>
                  </div>
                </section>
              ))}
            </div>
          </Scroll>
        </ScrollControls>
      </Scene>
    </main>
  );
}
