'use client';

import { motion } from 'framer-motion';

export function GlassCard({ children, title, description, price }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      className="glass p-8 rounded-3xl max-w-md w-full"
    >
      <h3 className="text-3xl font-black mb-2 uppercase tracking-tighter">{title}</h3>
      <p className="text-white/60 mb-6 font-light leading-relaxed">{description}</p>
      {price && (
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-accent">{price}</span>
          {children}
        </div>
      )}
      {!price && children}
    </motion.div>
  );
}
