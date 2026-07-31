"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { SeasonalItem } from "@/lib/menu-data";
import { parsePrice } from "@/lib/cart";
import { AddToCartButton } from "@/components/cart/AddToCartButton";

type SeasonalGridProps = {
  items: SeasonalItem[];
};

export function SeasonalGrid({ items }: SeasonalGridProps) {
  if (items.length === 0) return null;

  const featured = items.find((item) => item.featured);
  const others = items.filter((item) => !item.featured);

  return (
    <section aria-labelledby="seasonal-heading" className="mt-16 sm:mt-20">
      <div className="menu-section-heading">
        <h2 id="seasonal-heading">Seasonal Specialties</h2>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        {featured ? (
          <motion.article
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="relative min-h-[320px] overflow-hidden rounded-[var(--radius-lg)] lg:min-h-[420px]"
          >
            <Image
              src={featured.image}
              alt={featured.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 60vw"
              priority
            />
            <div className="absolute inset-0 bg-linear-to-t from-primary/85 via-primary/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
              <div className="max-w-md text-white">
                {featured.badge ? (
                  <span className="label text-white/80">{featured.badge}</span>
                ) : null}
                <h3 className="mt-2 font-display text-2xl sm:text-3xl">
                  {featured.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/75">
                  {featured.description}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
                <span className="price-pill">{featured.price}</span>
                <AddToCartButton
                  variant="secondary"
                  label="Add to Cart"
                  item={{
                    id: featured.id,
                    name: featured.name,
                    price: parsePrice(featured.price),
                    priceLabel: featured.price,
                    image: featured.image,
                    category: "Seasonal",
                  }}
                />
              </div>
            </div>
          </motion.article>
        ) : null}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
          {others.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="card overflow-hidden shadow-[0_8px_28px_rgba(60,42,33,0.06)]"
            >
              <div className="relative aspect-[16/10] bg-neutral-muted">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                <span className="price-pill absolute right-3 top-3">
                  {item.price}
                </span>
              </div>
              <div className="p-5">
                {item.sublabel ? (
                  <span className="label text-text-muted">{item.sublabel}</span>
                ) : null}
                <h3 className="mt-2 font-display text-xl text-primary">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-text-muted">
                  {item.description}
                </p>
                <AddToCartButton
                  className="mt-4 w-full"
                  item={{
                    id: item.id,
                    name: item.name,
                    price: parsePrice(item.price),
                    priceLabel: item.price,
                    image: item.image,
                    category: "Seasonal",
                  }}
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
