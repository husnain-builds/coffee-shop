"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export function ReferralSection() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (email.trim()) {
      setSent(true);
      setEmail("");
    }
  };

  return (
    <section
      aria-labelledby="referral-heading"
      className="section-shell-wide pb-16 sm:pb-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="grid gap-8 rounded-[var(--radius-lg)] bg-primary p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12"
      >
        <div className="text-white">
          <h2 id="referral-heading" className="font-display text-3xl sm:text-4xl">
            Grow the Community
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-white/75 sm:text-base">
            Invite a friend to the hearth and earn 50 bonus Beans when they
            join Hearth Rewards and make their first visit.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex w-full flex-col gap-3 sm:flex-row lg:max-w-md"
        >
          <label htmlFor="referral-email" className="sr-only">
            Friend&apos;s email address
          </label>
          <input
            id="referral-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="friend@email.com"
            required
            className="referral-input min-w-0 flex-1"
          />
          <button type="submit" className="btn-secondary shrink-0">
            Send Invite
          </button>
        </form>

        {sent ? (
          <p className="text-sm text-white/80 lg:col-span-2" aria-live="polite">
            Invite sent! You&apos;ll earn 50 Beans when your friend joins.
          </p>
        ) : null}
      </motion.div>
    </section>
  );
}
