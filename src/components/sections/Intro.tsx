'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';

export function Intro() {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(() => setIsFinished(true), 500);
      }
    });

    // Initial state
    gsap.set(logoRef.current, { scale: 0.8, opacity: 0 });
    gsap.set(textRef.current, { y: 20, opacity: 0 });

    tl.to(logoRef.current, {
      opacity: 1,
      scale: 1,
      duration: 2,
      ease: "power3.out"
    })
    .to(textRef.current, {
      opacity: 1,
      y: 0,
      duration: 1.5,
      ease: "power3.out"
    }, "-=1")
    .to(logoRef.current, {
      scale: 1.2,
      opacity: 0,
      filter: "blur(20px)",
      duration: 2,
      ease: "power3.inOut"
    }, "+=1")
    .to(textRef.current, {
      opacity: 0,
      y: -20,
      duration: 1,
      ease: "power3.inOut"
    }, "-=1.5")
    .to(containerRef.current, {
      opacity: 0,
      duration: 1,
      ease: "power2.inOut"
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          ref={containerRef}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
        >
          <div ref={logoRef} className="relative mb-8 h-24 w-24">
            <div className="absolute inset-0 rounded-full bg-accent opacity-20 blur-2xl animate-pulse" />
            <svg
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-full text-accent"
            >
              <path
                d="M50 5L15 25V75L50 95L85 75V25L50 5Z"
                stroke="currentColor"
                strokeWidth="2"
                className="path-draw"
              />
              <path
                d="M50 25L30 35V65L50 75L70 65V35L50 25Z"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
          </div>
          <div ref={textRef} className="text-center">
            <h1 className="text-2xl font-light tracking-[0.5em] text-white uppercase">
              Freshness Perfected
            </h1>
          </div>

          <div className="absolute bottom-12 overflow-hidden">
            <div className="h-[1px] w-48 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
