"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { PourOverItem } from "@/lib/menu-data";
import { parsePrice } from "@/lib/cart";
import { AddToCartButton } from "@/components/cart/AddToCartButton";

type PourOverListProps = {
  items: PourOverItem[];
};

export function PourOverList({ items }: PourOverListProps) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="pour-over-heading" className="mt-16 sm:mt-20">
      <div className="menu-section-heading">
        <h2 id="pour-over-heading">Pour-Over Selection</h2>
      </div>

      <div className="mt-8 space-y-6">
        {items.map((item, index) => {
          const imageFirst = index % 2 === 0;
          const fromX = imageFirst ? -56 : 56;

          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, x: fromX }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="card grid overflow-hidden shadow-[0_8px_28px_rgba(60,42,33,0.06)] md:grid-cols-2"
            >
              <div
                className={`relative min-h-[220px] bg-neutral-muted md:min-h-[280px] ${
                  imageFirst ? "md:order-1" : "md:order-2"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div
                className={`flex flex-col justify-center p-6 sm:p-8 ${
                  imageFirst ? "md:order-2" : "md:order-1"
                }`}
              >
                <p className="label text-text-muted">{item.origin}</p>
                <h3 className="mt-2 font-display text-2xl text-primary sm:text-[1.65rem]">
                  {item.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-text-muted">
                  {item.notes}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <span className="font-display text-xl text-primary">
                    {item.price}
                  </span>
                  <AddToCartButton
                    variant="primary"
                    label="Add to Cart"
                    item={{
                      id: item.id,
                      name: item.name,
                      price: parsePrice(item.price),
                      priceLabel: item.price,
                      image: item.image,
                      category: "Pour-Over",
                    }}
                  />
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
