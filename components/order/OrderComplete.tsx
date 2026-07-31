"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, startTransition } from "react";
import { motion } from "framer-motion";
import { SiteNav } from "@/components/SiteNav";
import { formatPrice } from "@/lib/cart";
import {
  clearSavedOrder,
  formatOrderDate,
  formatOrderTime,
  loadOrder,
  type PlacedOrder,
} from "@/lib/order";

export function OrderCompleteClient() {
  const router = useRouter();
  const [order, setOrder] = useState<PlacedOrder | null>(null);

  useEffect(() => {
    const saved = loadOrder();
    if (!saved) {
      router.replace("/");
      return;
    }
    startTransition(() => {
      setOrder(saved);
    });
  }, [router]);

  if (!order) {
    return (
      <>
        <SiteNav />
        <main className="flex min-h-[60vh] items-center justify-center bg-neutral">
          <p className="text-sm text-text-muted">Loading your order…</p>
        </main>
      </>
    );
  }

  return (
    <>
      <SiteNav />
      <main className="bg-neutral py-12 sm:py-16">
        <div className="section-shell-wide max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="card overflow-hidden shadow-[0_16px_48px_rgba(60,42,33,0.1)]"
          >
            <div className="bg-primary px-6 py-8 text-center text-white sm:px-10">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.15, type: "spring", stiffness: 260 }}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-3xl"
              >
                ☕
              </motion.div>
              <h1 className="mt-5 font-display text-3xl sm:text-4xl">
                Order Complete
              </h1>
              <p className="mt-2 text-sm text-white/80">
                Thanks, {order.customerName}. We&apos;re preparing your brew now.
              </p>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[var(--radius-lg)] bg-neutral-muted p-4">
                  <p className="label text-text-muted">Order number</p>
                  <p className="mt-1 font-display text-xl text-primary">
                    {order.id}
                  </p>
                </div>
                <div className="rounded-[var(--radius-lg)] bg-tertiary/15 p-4">
                  <p className="label text-tertiary">Ready for pickup</p>
                  <p className="mt-1 font-display text-xl text-primary">
                    {formatOrderTime(order.readyAt)}
                  </p>
                  <p className="mt-1 text-xs text-text-muted">
                    Window until {formatOrderTime(order.pickupWindowEnd)}
                  </p>
                </div>
              </div>

              <div className="rounded-[var(--radius-lg)] border border-[var(--neutral-border)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm text-text-muted">
                    {formatOrderDate(order.placedAt)}
                  </p>
                  <p className="text-sm font-medium text-primary">
                    Est. brew time: {order.prepMinutes} min
                  </p>
                </div>
                <p className="mt-3 text-sm leading-6 text-text-muted">
                  Your drinks enter the queue in order. Pour-overs and seasonal
                  specials may take a little longer — we&apos;ll have everything
                  ready within your pickup window.
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl text-primary">Your Order</h2>
                <ul className="mt-4 space-y-3">
                  {order.items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-3 border-b border-[var(--neutral-border)] pb-3 last:border-0 last:pb-0"
                    >
                      {item.image ? (
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[var(--radius)]">
                          <Image
                            src={item.image}
                            alt=""
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        </div>
                      ) : null}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-primary">
                          {item.name}
                        </p>
                        <p className="text-xs text-text-muted">
                          Qty {item.quantity}
                          {item.category ? ` · ${item.category}` : ""}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-primary">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-right font-display text-2xl text-primary">
                  {formatPrice(order.totalPrice)}
                </p>
              </div>

              {order.notes ? (
                <div className="rounded-[var(--radius-lg)] bg-neutral-muted p-4">
                  <p className="label text-text-muted">Brew notes</p>
                  <p className="mt-1 text-sm text-primary">{order.notes}</p>
                </div>
              ) : null}

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/find-us" className="btn-primary flex-1 text-center">
                  Get Directions
                </Link>
                <Link
                  href="/menu"
                  onClick={() => clearSavedOrder()}
                  className="btn-outlined flex-1 text-center"
                >
                  Order Again
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </>
  );
}
