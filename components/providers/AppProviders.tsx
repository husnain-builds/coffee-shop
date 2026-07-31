"use client";

import { CartDrawer } from "@/components/cart/CartDrawer";
import { CartProvider } from "@/components/cart/CartProvider";
import { CartToast } from "@/components/cart/CartToast";
import { MotionProvider } from "@/components/MotionProvider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <CartProvider>
        {children}
        <CartDrawer />
        <CartToast />
      </CartProvider>
    </MotionProvider>
  );
}
