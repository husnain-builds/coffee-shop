import { OrderCompleteClient } from "@/components/order/OrderComplete";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Order Complete — The Artisan Roast",
  description: "Your coffee order has been placed. See pickup time and order details.",
  path: "/order/complete",
});

export default function OrderCompletePage() {
  return <OrderCompleteClient />;
}
