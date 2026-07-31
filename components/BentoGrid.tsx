"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { images } from "@/lib/images";

export function BentoGrid() {
  return (
    <section className="bg-neutral pb-16 sm:pb-24">
      <div className="section-shell-wide grid gap-4 sm:grid-cols-[1.35fr_1fr] sm:grid-rows-2 lg:gap-5">
        <motion.article
          id="visit"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card relative flex min-h-70 flex-col justify-between overflow-hidden p-6 pb-44 sm:p-8 sm:pb-48 sm:col-span-1 sm:row-span-1 lg:min-h-80 lg:pb-8"
        >
          <div className="relative z-10 max-w-56 sm:max-w-xs">
            <h3 className="font-display text-2xl text-primary">
              The Pour-Over Bar
            </h3>
            <p className="mt-3 max-w-xs text-sm leading-6 text-text-muted">
              Slow, intentional brewing at our signature bar. Reserve a seat for
              a guided tasting experience.
            </p>
            <a href="#contact" className="btn-outlined mt-6">
              Reserve a Seat
            </a>
          </div>
          <div className="pointer-events-none absolute bottom-4 right-4 z-0 h-32 w-36 overflow-hidden rounded-(--radius) sm:bottom-6 sm:right-6 sm:h-40 sm:w-52 lg:h-36 lg:w-44">
            <Image
              src={images.pourOver}
              alt="Iced pour-over with cream swirling in a glass"
              fill
              className="object-cover"
              sizes="(max-width: 640px) 176px, 208px"
            />
          </div>
        </motion.article>

        <motion.article
          id="loyalty"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="flex min-h-70 flex-col justify-between rounded-(--radius-lg) bg-primary p-8 text-white lg:min-h-80"
        >
          <div>
            <span
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-lg"
              aria-hidden="true"
            >
              🏷
            </span>
            <h3 className="mt-5 font-display text-2xl">Artisan Loyalty</h3>
            <p className="mt-3 text-sm leading-6 text-white/70">
              Earn rewards with every bag and every visit. Members get early
              access to limited releases.
            </p>
          </div>
          <a href="/loyalty" className="btn-secondary mt-6 w-fit">
            Join Now
          </a>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex min-h-60 flex-col justify-between rounded-(--radius-lg) bg-secondary p-8 lg:min-h-70"
        >
          <div>
            <h3 className="font-display text-2xl text-primary">
              Find Your Hearth
            </h3>
            <p className="mt-3 text-sm leading-6 text-primary/70">
              Visit us in Seattle for pour-overs, pastries, and a quiet place
              to stay awhile.
            </p>
          </div>
          <a
            href="/find-us"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4"
          >
            <span aria-hidden="true">📍</span>
            Locate Us
          </a>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative min-h-70 overflow-hidden rounded-(--radius-lg) sm:col-span-1 lg:min-h-80"
        >
          <Image
            src={images.cafeCollective}
            alt="People gathering in a modern coffee shop"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-linear-to-t from-primary/80 via-primary/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8 text-white">
            <h3 className="font-display text-2xl sm:text-3xl">
              The Coffee Collective Space
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-6 text-white/75">
              A shared table for remote work, conversation, and the quiet joy of
              a well-made cup.
            </p>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
