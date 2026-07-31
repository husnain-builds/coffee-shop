"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/components/cart/CartProvider";

export function CartToast() {
  const { toastMessage } = useCart();

  return (
    <AnimatePresence>
      {toastMessage ? (
        <motion.div
          key={toastMessage}
          initial={{ opacity: 0, y: 20, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 12, x: "-50%" }}
          className="fixed bottom-6 left-1/2 z-[80] flex items-center gap-3 rounded-[var(--radius-pill)] bg-primary px-5 py-3 text-sm text-white shadow-[0_8px_24px_rgba(60,42,33,0.25)]"
          role="status"
          aria-live="polite"
        >
          <span aria-hidden="true">✓</span>
          Added <strong className="font-semibold">{toastMessage}</strong> to cart
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
