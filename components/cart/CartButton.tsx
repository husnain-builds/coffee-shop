"use client";

import { motion } from "framer-motion";
import { useCart } from "@/components/cart/CartProvider";

export function CartButton() {
  const { totalItems, toggleCart } = useCart();

  return (
    <motion.button
      type="button"
      onClick={toggleCart}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="relative flex h-10 w-10 items-center justify-center text-primary transition-colors hover:text-primary-hover"
      aria-label={`Open cart${totalItems > 0 ? `, ${totalItems} items` : ""}`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="M6 6h15l-1.5 9h-12z" />
        <path d="M6 6L5 3H2" />
        <circle cx="9" cy="20" r="1" />
        <circle cx="18" cy="20" r="1" />
      </svg>
      {totalItems > 0 ? (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-tertiary px-1 text-[10px] font-bold text-white"
        >
          {totalItems > 9 ? "9+" : totalItems}
        </motion.span>
      ) : null}
    </motion.button>
  );
}
