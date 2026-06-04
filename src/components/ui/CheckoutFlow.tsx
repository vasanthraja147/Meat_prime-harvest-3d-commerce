'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2 } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { useCart } from '@/components/providers/CartProvider';

export function CheckoutFlow({ onBack }: { onBack: () => void }) {
  const [step, setStep] = useState<'summary' | 'processing' | 'success'>('summary');
  const { total, clearCart, items } = useCart();

  const handlePay = () => {
    setStep('processing');
    setTimeout(() => {
      setStep('success');
      clearCart();
    }, 3000);
  };

  return (
    <div className="flex flex-col h-full">
      <AnimatePresence mode="wait">
        {step === 'summary' && (
          <motion.div
            key="summary"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex-1 flex flex-col"
          >
            <div className="space-y-6 mb-10">
              <h3 className="text-sm uppercase tracking-[0.3em] text-white/40">Order Summary</h3>
              <div className="space-y-4">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between">
                    <span className="font-bold uppercase text-sm">{item.name} x {item.quantity}</span>
                    <span className="text-accent font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="pt-6 border-t border-white/10 flex justify-between items-end">
                <span className="text-xl uppercase font-black tracking-tighter">Grand Total</span>
                <span className="text-4xl font-black text-accent">${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="space-y-4 mt-auto">
              <MagneticButton onClick={handlePay} className="w-full">
                Complete Payment
              </MagneticButton>
              <button
                onClick={onBack}
                className="w-full text-xs uppercase tracking-widest text-white/20 hover:text-white transition-colors"
              >
                Go Back to Cart
              </button>
            </div>
          </motion.div>
        )}

        {step === 'processing' && (
          <motion.div
            key="processing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center text-center"
          >
            <Loader2 className="w-12 h-12 text-accent animate-spin mb-6" />
            <h3 className="text-2xl font-black uppercase tracking-tighter">Processing</h3>
            <p className="text-white/40 font-light mt-2 italic">Securing your fresh harvest...</p>
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 flex flex-col items-center justify-center text-center"
          >
            <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-8">
              <Check className="w-10 h-10 text-green-500" />
            </div>
            <h3 className="text-4xl font-black uppercase tracking-tighter mb-4">Confirmed</h3>
            <p className="text-white/60 font-light mb-10 max-w-xs mx-auto">
              Your order has been received. Our team is hand-selecting your items now.
            </p>
            <MagneticButton onClick={onBack} className="bg-white/10 text-white hover:bg-white/20 shadow-none">
              Done
            </MagneticButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
