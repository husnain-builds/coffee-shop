"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { EspressoItem } from "@/lib/menu-data";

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

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            className="card overflow-hidden shadow-[0_8px_28px_rgba(60,42,33,0.06)]"
          >
            <div className="relative aspect-[4/3] bg-neutral-muted">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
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
              <button type="button" className="btn-outlined mt-5 w-full">
                Add to Order
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
