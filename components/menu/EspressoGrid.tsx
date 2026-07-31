"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { EspressoItem } from "@/lib/menu-data";
import { parsePrice } from "@/lib/cart";
import { AddToCartButton } from "@/components/cart/AddToCartButton";

type EspressoGridProps = {
  items: EspressoItem[];
};

export function EspressoGrid({ items }: EspressoGridProps) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="espresso-heading" className="mt-16 sm:mt-20">
      <div className="menu-section-heading">
        <h2 id="espresso-heading">Espresso Classics</h2>
      </div>

      <div className="mt-8 flex gap-5 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:overflow-visible">
        {items.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, x: 48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            whileHover={{ y: -4 }}
            className="card w-[min(85vw,340px)] shrink-0 overflow-hidden shadow-[0_8px_28px_rgba(60,42,33,0.06)] lg:w-auto"
          >
            <div className="relative aspect-[4/3] bg-neutral-muted">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 85vw, 33vw"
              />
              <span className="price-pill absolute right-3 top-3">
                {item.price}
              </span>
            </div>
            <div className="p-5 sm:p-6">
              {item.badge ? (
                <span className="label text-text-muted">{item.badge}</span>
              ) : null}
              <h3 className="mt-2 font-display text-xl text-primary">
                {item.name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-text-muted">
                {item.description}
              </p>
              <AddToCartButton
                className="mt-5 w-full"
                item={{
                  id: item.id,
                  name: item.name,
                  price: parsePrice(item.price),
                  priceLabel: item.price,
                  image: item.image,
                  category: "Espresso",
                }}
              />
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
