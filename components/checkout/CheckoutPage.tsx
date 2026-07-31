"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "@/components/cart/CartProvider";
import { SiteNav } from "@/components/SiteNav";
import { formatPrice } from "@/lib/cart";
import {
  addMinutes,
  estimatePrepMinutes,
  formatOrderTime,
  generateOrderId,
  getPickupSlots,
  saveOrder,
  type PlacedOrder,
} from "@/lib/order";

export function CheckoutForm() {
  const router = useRouter();
  const { items, totalItems, totalPrice, clearCart, closeCart } = useCart();
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [pickupPreference, setPickupPreference] = useState<"asap" | "scheduled">(
    "asap",
  );
  const [scheduledSlot, setScheduledSlot] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const prepMinutes = useMemo(() => estimatePrepMinutes(items), [items]);
  const slots = useMemo(() => getPickupSlots(prepMinutes), [prepMinutes]);
  const asapReady = useMemo(
    () => addMinutes(new Date(), prepMinutes),
    [prepMinutes],
  );

  if (items.length === 0) {
    return (
      <div className="section-shell-wide py-24 text-center">
        <h1 className="font-display text-3xl text-primary">Your cart is empty</h1>
        <p className="mt-3 text-sm text-text-muted">
          Add something from the menu before checking out.
        </p>
        <Link href="/menu" className="btn-primary mt-8 inline-flex">
          Browse Menu
        </Link>
      </div>
    );
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;

    setSubmitting(true);
    closeCart();

    const placedAt = new Date();
    const readyAt =
      pickupPreference === "scheduled" && scheduledSlot
        ? new Date(scheduledSlot)
        : addMinutes(placedAt, prepMinutes);

    const order: PlacedOrder = {
      id: generateOrderId(),
      customerName: name.trim(),
      items: [...items],
      totalPrice,
      totalItems,
      placedAt: placedAt.toISOString(),
      readyAt: readyAt.toISOString(),
      pickupWindowEnd: addMinutes(readyAt, 15).toISOString(),
      prepMinutes,
      notes: notes.trim() || undefined,
      pickupPreference,
      scheduledSlot:
        pickupPreference === "scheduled" ? scheduledSlot : undefined,
    };

    saveOrder(order);
    clearCart();
    router.push("/order/complete");
  };

  const orderSummary = (
    <section className="card p-6">
      <h2 className="font-display text-xl text-primary">Order Summary</h2>
      <ul className="mt-5 space-y-4">
        {items.map((item) => (
          <li key={item.id} className="flex gap-3">
            {item.image ? (
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-(--radius) bg-neutral-muted">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </div>
            ) : (
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-(--radius) bg-secondary-light text-xl">
                ☕
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-primary">
                {item.name}
              </p>
              <p className="text-xs text-text-muted">
                {item.category} · Qty {item.quantity}
              </p>
            </div>
            <p className="shrink-0 text-sm font-semibold text-primary">
              {formatPrice(item.price * item.quantity)}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-6 border-t border-neutral-border pt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-muted">Brew prep estimate</span>
          <span className="text-primary">{prepMinutes} min</span>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-medium text-primary">Total</span>
          <span className="font-display text-2xl text-primary">
            {formatPrice(totalPrice)}
          </span>
        </div>
      </div>

      <div className="mt-6 hidden lg:block">
        <button
          type="submit"
          disabled={submitting || !name.trim()}
          className="btn-primary w-full disabled:cursor-wait disabled:opacity-60"
        >
          {submitting ? "Placing order…" : "Place Coffee Order"}
        </button>
        <Link
          href="/menu"
          className="mt-3 block text-center text-sm text-text-muted underline underline-offset-2 hover:text-primary"
        >
          Continue shopping
        </Link>
      </div>
    </section>
  );

  return (
    <div className="section-shell-wide py-10 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl"
      >
        <p className="label text-text-muted">Checkout</p>
        <h1 className="mt-2 font-display text-3xl text-primary sm:text-4xl">
          Complete Your Coffee Order
        </h1>
        <p className="mt-3 text-sm text-text-muted sm:text-base">
          We&apos;ll start brewing as soon as you confirm. Estimated prep time:{" "}
          <strong className="text-primary">{prepMinutes} minutes</strong>.
        </p>
      </motion.div>

      <form
        onSubmit={handleSubmit}
        className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <aside className="order-1 space-y-6 lg:order-2">
          {orderSummary}
        </aside>

        <div className="order-2 space-y-6 lg:order-1">
          <section className="card p-6">
            <h2 className="font-display text-xl text-primary">Your Details</h2>
            <div className="mt-5 space-y-4">
              <div>
                <label className="label mb-2 block text-primary/70" htmlFor="name">
                  Name for order
                </label>
                <input
                  id="name"
                  className="input-ds"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex"
                  required
                />
              </div>
              <div>
                <label className="label mb-2 block text-primary/70" htmlFor="notes">
                  Brew notes (optional)
                </label>
                <textarea
                  id="notes"
                  className="input-ds min-h-24 resize-y"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Oat milk, extra hot, no sleeve..."
                  rows={3}
                />
              </div>
            </div>
          </section>

          <section className="card p-6">
            <h2 className="font-display text-xl text-primary">Pickup Time</h2>
            <p className="mt-2 text-sm text-text-muted">
              Choose when you&apos;d like to pick up your order at the hearth.
            </p>

            <div className="mt-5 space-y-3">
              <label className="flex cursor-pointer items-start gap-3 rounded-(--radius) border border-neutral-border p-4 pickup-option">
                <input
                  type="radio"
                  name="pickup"
                  checked={pickupPreference === "asap"}
                  onChange={() => setPickupPreference("asap")}
                  className="mt-1"
                />
                <span>
                  <span className="block font-medium text-primary">ASAP</span>
                  <span className="text-sm text-text-muted">
                    Ready around {formatOrderTime(asapReady.toISOString())} (
                    {prepMinutes} min brew time)
                  </span>
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-(--radius) border border-neutral-border p-4 pickup-option">
                <input
                  type="radio"
                  name="pickup"
                  checked={pickupPreference === "scheduled"}
                  onChange={() => {
                    setPickupPreference("scheduled");
                    if (!scheduledSlot && slots[0]) setScheduledSlot(slots[0]);
                  }}
                  className="mt-1"
                />
                <span className="w-full">
                  <span className="block font-medium text-primary">
                    Schedule pickup
                  </span>
                  <span className="text-sm text-text-muted">
                    Choose a 15-minute window
                  </span>
                  {pickupPreference === "scheduled" ? (
                    <select
                      className="input-ds mt-3"
                      value={scheduledSlot || slots[0]}
                      onChange={(e) => setScheduledSlot(e.target.value)}
                    >
                      {slots.map((slot) => (
                        <option key={slot} value={slot}>
                          {formatOrderTime(slot)}
                        </option>
                      ))}
                    </select>
                  ) : null}
                </span>
              </label>
            </div>
          </section>

          <div className="lg:hidden">
            <button
              type="submit"
              disabled={submitting || !name.trim()}
              className="btn-primary w-full disabled:cursor-wait disabled:opacity-60"
            >
              {submitting ? "Placing order…" : "Place Coffee Order"}
            </button>
            <Link
              href="/menu"
              className="mt-3 block text-center text-sm text-text-muted underline underline-offset-2 hover:text-primary"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}

export function CheckoutPageClient() {
  return (
    <>
      <SiteNav />
      <main className="min-h-screen bg-neutral">
        <CheckoutForm />
      </main>
    </>
  );
}
