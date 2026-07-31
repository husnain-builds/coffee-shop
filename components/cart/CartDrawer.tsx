"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/components/cart/CartProvider";
import { formatPrice } from "@/lib/cart";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    totalItems,
    totalPrice,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[60] bg-primary/40 backdrop-blur-[2px]"
            aria-label="Close cart"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col bg-neutral shadow-[-12px_0_40px_rgba(60,42,33,0.15)]"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between border-b border-[var(--neutral-border)] px-6 py-5">
              <div>
                <h2 className="font-display text-2xl text-primary">Your Cart</h2>
                <p className="text-sm text-text-muted">
                  {totalItems} {totalItems === 1 ? "item" : "items"}
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="flex h-10 w-10 items-center justify-center rounded-[var(--radius)] text-primary hover:bg-neutral-muted"
                aria-label="Close cart panel"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-display text-xl text-primary">Cart is empty</p>
                  <p className="mt-2 max-w-xs text-sm text-text-muted">
                    Browse our menu and add brews to get started.
                  </p>
                  <a href="/menu" onClick={closeCart} className="btn-primary mt-6">
                    View Menu
                  </a>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <motion.li
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 24 }}
                      className="card flex gap-4 p-4"
                    >
                      {item.image ? (
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[var(--radius)] bg-neutral-muted">
                          <Image
                            src={item.image}
                            alt=""
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        </div>
                      ) : (
                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[var(--radius)] bg-secondary-light text-2xl">
                          ☕
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium text-primary">{item.name}</p>
                        {item.category ? (
                          <p className="text-xs text-text-muted">{item.category}</p>
                        ) : null}
                        <p className="mt-1 text-sm font-semibold text-primary">
                          {item.priceLabel}
                        </p>
                        <div className="mt-3 flex items-center gap-3">
                          <div className="inline-flex items-center rounded-[var(--radius)] border border-[var(--neutral-border)]">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              className="px-2.5 py-1 text-sm hover:bg-neutral-muted"
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className="min-w-6 text-center text-sm">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              className="px-2.5 py-1 text-sm hover:bg-neutral-muted"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="text-xs text-text-muted underline underline-offset-2 hover:text-primary"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 ? (
              <div className="border-t border-[var(--neutral-border)] px-6 py-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-muted">Subtotal</span>
                  <span className="font-display text-2xl text-primary">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-text-muted">
                  Pickup at the hearth — pay when you arrive.
                </p>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="btn-primary mt-4 block w-full text-center"
                >
                  Checkout
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className="mt-3 w-full text-center text-xs text-text-muted underline underline-offset-2 hover:text-primary"
                >
                  Clear cart
                </button>
              </div>
            ) : null}
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
