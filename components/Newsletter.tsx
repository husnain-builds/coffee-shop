"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setStatus("success");
      setEmail("");
    }
  };

  return (
    <section className="bg-tan py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="section-shell-wide flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center"
      >
        <h2 className="max-w-md font-display text-2xl font-bold text-brown-dark sm:text-3xl">
          Stay Up To Date On All News And Offers
        </h2>

        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-md gap-0 sm:w-auto"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="min-w-0 flex-1 border-0 bg-cream px-4 py-3 text-sm text-brown-dark outline-none placeholder:text-brown-dark/40"
          />
          <button
            type="submit"
            className="flex shrink-0 items-center justify-center bg-brown-dark px-5 py-3 text-white transition-colors hover:bg-brown-mid"
            aria-label="Subscribe"
          >
            →
          </button>
        </form>

        {status === "success" ? (
          <p className="text-sm text-brown-dark/70" aria-live="polite">
            Thanks for subscribing!
          </p>
        ) : null}
      </motion.div>
    </section>
  );
}
