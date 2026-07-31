"use client";

import { motion } from "framer-motion";
import { useCart } from "@/components/cart/CartProvider";
import type { CartItem } from "@/lib/cart";

type AddToCartButtonProps = {
  item: CartItem;
  className?: string;
  label?: string;
  variant?: "primary" | "outlined" | "secondary";
};

const variantClass = {
  primary: "btn-primary",
  outlined: "btn-outlined",
  secondary: "btn-secondary",
} as const;

export function AddToCartButton({
  item,
  className = "",
  label = "Add to Cart",
  variant = "outlined",
}: AddToCartButtonProps) {
  const { addItem } = useCart();

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      onClick={() => addItem(item)}
      className={`${variantClass[variant]} ${className}`.trim()}
    >
      {label}
    </motion.button>
  );
}
