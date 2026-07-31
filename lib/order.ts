import type { CartLine } from "@/components/cart/CartProvider";
import { formatPrice } from "@/lib/cart";

export const ORDER_STORAGE_KEY = "artisan-roast-last-order";

export type PlacedOrder = {
  id: string;
  customerName: string;
  items: CartLine[];
  totalPrice: number;
  totalItems: number;
  placedAt: string;
  readyAt: string;
  pickupWindowEnd: string;
  prepMinutes: number;
  notes?: string;
  pickupPreference: "asap" | "scheduled";
  scheduledSlot?: string;
};

export function generateOrderId(): string {
  const segment = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `AR-${Date.now().toString().slice(-4)}${segment}`;
}

export function estimatePrepMinutes(items: CartLine[]): number {
  let minutes = 6;

  for (const item of items) {
    const qty = item.quantity;
    if (item.category === "Pour-Over") minutes += 9 * qty;
    else if (item.category === "Espresso") minutes += 4 * qty;
    else if (item.category === "Seasonal") minutes += 5 * qty;
    else minutes += 3 * qty;
  }

  return Math.min(Math.max(minutes, 8), 40);
}

export function addMinutes(date: Date, minutes: number): Date {
  return new Date(date.getTime() + minutes * 60_000);
}

export function formatOrderTime(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function formatOrderDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}

export function getPickupSlots(prepMinutes: number, count = 6): string[] {
  const start = addMinutes(new Date(), prepMinutes);
  start.setSeconds(0, 0);
  const remainder = start.getMinutes() % 15;
  if (remainder !== 0) {
    start.setMinutes(start.getMinutes() + (15 - remainder));
  }

  return Array.from({ length: count }, (_, index) => {
    const slot = addMinutes(start, index * 15);
    return slot.toISOString();
  });
}

export function buildOrderSummary(order: PlacedOrder): string {
  return `${order.totalItems} items · ${formatPrice(order.totalPrice)} · Ready ${formatOrderTime(order.readyAt)}`;
}

export function saveOrder(order: PlacedOrder): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
}

export function loadOrder(): PlacedOrder | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(ORDER_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PlacedOrder;
  } catch {
    return null;
  }
}

export function clearSavedOrder(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(ORDER_STORAGE_KEY);
}
