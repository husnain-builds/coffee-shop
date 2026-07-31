export type CartItem = {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  image?: string;
  category?: string;
};

export function parsePrice(label: string): number {
  const value = parseFloat(label.replace(/[^0-9.]/g, ""));
  return Number.isFinite(value) ? value : 0;
}

export function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export const CART_STORAGE_KEY = "artisan-roast-cart";
