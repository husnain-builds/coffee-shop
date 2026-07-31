"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const sections = [
  {
    id: "about",
    title: "Coffee Heaven",
    description:
      "Step into a world where every sip transports you to paradise. Our master roasters select only the finest beans from sustainable farms around the globe, ensuring each cup delivers an unforgettable experience.",
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80",
    imageLeft: true,
  },
  {
    title: "Brew Lab Signature",
    description:
      "Our signature collection represents years of refinement. From bold espressos to silky lattes, each drink is calibrated by hand until every origin tastes unmistakably like itself.",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80",
    imageLeft: false,
  },
];

export function FeatureSections() {
  return (
    <div className="bean-pattern">
      {sections.map((section, index) => (
        <section
          key={section.title}
          id={section.id}
          className="section-shell-wide py-16 sm:py-24"
        >
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
              section.imageLeft ? "" : "lg:[&>*:first-child]:order-2"
            }`}
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-cream-dark shadow-lg">
              <Image
                src={section.image}
                alt={section.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div>
              <h2 className="font-display text-3xl font-bold text-brown-dark sm:text-4xl">
                {section.title}
              </h2>
              <p className="mt-5 text-sm leading-7 text-text-muted sm:text-base">
                {section.description}
              </p>
              <a href="#menu" className="btn-tan mt-8">
                View All
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </motion.div>

          {index < sections.length - 1 ? (
            <div className="my-16 h-px bg-tan/30 sm:my-24" aria-hidden="true" />
          ) : null}
        </section>
      ))}
    </div>
  );
}
