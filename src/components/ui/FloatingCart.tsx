'use client';

import { useCart } from "@/components/providers/CartProvider";
import { ShoppingBag, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "./MagneticButton";
import { useState } from "react";
import { CheckoutFlow } from "./CheckoutFlow";

export function FloatingCart() {
  const { items, total, isOpen, setIsOpen, removeFromCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => setIsCheckingOut(false), 500);
  };

  return (
    <>
      {/* Cart Trigger */}
      <div className="fixed top-10 right-10 z-[60]">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
          className="relative glass p-4 rounded-full text-white"
        >
          <ShoppingBag size={24} />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-accent text-black text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
              {itemCount}
            </span>
          )}
        </motion.button>
      </div>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[70]"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-screen w-full max-w-md glass z-[80] p-10 flex flex-col"
            >
              <div className="flex items-center justify-between mb-10">
                <h2 className="text-4xl font-black uppercase tracking-tighter">
                  {isCheckingOut ? "Checkout" : "Your Bag"}
                </h2>
                <button onClick={handleClose} className="text-white/40 hover:text-white">
                  <X size={32} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto pr-4">
                <AnimatePresence mode="wait">
                  {!isCheckingOut ? (
                    <motion.div
                      key="cart"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      {items.length === 0 ? (
                        <p className="text-white/40 font-light italic">Your bag is currently empty.</p>
                      ) : (
                        items.map((item) => (
                          <div key={item.id} className="flex justify-between items-start">
                            <div>
                              <h3 className="text-xl font-bold uppercase">{item.name}</h3>
                              <p className="text-white/40 text-sm">Qty: {item.quantity}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xl font-bold text-accent">${(item.price * item.quantity).toFixed(2)}</p>
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-xs text-white/20 hover:text-red-500 transition-colors uppercase tracking-widest mt-2"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        ))
                      )}

                      {items.length > 0 && (
                        <div className="mt-10 pt-10 border-t border-white/10">
                          <div className="flex justify-between items-end mb-8">
                            <span className="text-white/40 uppercase tracking-[0.2em] text-xs">Total Amount</span>
                            <span className="text-4xl font-black text-accent">${total.toFixed(2)}</span>
                          </div>
                          <MagneticButton onClick={() => setIsCheckingOut(true)} className="w-full">
                            Checkout Now
                          </MagneticButton>
                        </div>
                      )}
                    </motion.div>
                  ) : (
                    <CheckoutFlow onBack={() => setIsCheckingOut(false)} />
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
