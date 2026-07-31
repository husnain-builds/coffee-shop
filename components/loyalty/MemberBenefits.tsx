"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { memberBenefits } from "@/lib/loyalty-data";

export function MemberBenefits() {
  return (
    <section
      aria-labelledby="benefits-heading"
      className="section-shell-wide py-16 sm:py-20"
    >
      <div className="text-center">
        <h2
          id="benefits-heading"
          className="font-display text-3xl text-primary sm:text-4xl"
        >
          Crafted Member Benefits
        </h2>
        <div className="mx-auto mt-4 h-px w-16 bg-[var(--neutral-border)]" />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {memberBenefits.map((benefit, index) => (
          <motion.article
            key={benefit.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            className="card overflow-hidden shadow-[0_8px_28px_rgba(60,42,33,0.06)]"
          >
            {benefit.variant === "image" ? (
              <div className="relative aspect-[16/10] bg-neutral-muted">
                <Image
                  src={benefit.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                {benefit.badge ? (
                  <span className="benefit-badge absolute left-4 top-4">
                    {benefit.badge}
                  </span>
                ) : null}
              </div>
            ) : (
              <div className="flex aspect-[16/10] items-center justify-center bg-secondary-light">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-2xl shadow-sm">
                  🎂
                </span>
              </div>
            )}

            <div className="p-6">
              <h3 className="font-display text-xl text-primary">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-text-muted">
                {benefit.description}
              </p>
              {benefit.variant === "icon" ? (
                <Link
                  href="/#contact"
                  className="mt-4 inline-block text-sm font-semibold text-primary underline underline-offset-4"
                >
                  Manage Profile
                </Link>
              ) : null}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
