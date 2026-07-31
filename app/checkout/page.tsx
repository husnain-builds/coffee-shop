import { CheckoutPageClient } from "@/components/checkout/CheckoutPage";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Checkout — The Artisan Roast",
  description: "Complete your coffee order and choose a pickup time.",
  path: "/checkout",
});

export default function CheckoutPage() {
  return <CheckoutPageClient />;
}
