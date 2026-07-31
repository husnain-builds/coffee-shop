"use client";

import { motion } from "framer-motion";
import { loyaltyAccount, milestones } from "@/lib/loyalty-data";

export function LoyaltyDashboard() {
  return (
    <section
      aria-label="Loyalty balance"
      className="section-shell-wide relative z-10 -mt-20 sm:-mt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.1 }}
        className="card grid gap-8 p-6 shadow-[0_16px_48px_rgba(60,42,33,0.12)] sm:p-8 lg:grid-cols-2 lg:gap-10"
      >
        <div>
          <p className="label text-text-muted">Current Balance</p>
          <p className="mt-2 font-display text-4xl text-primary sm:text-5xl">
            {loyaltyAccount.balance}{" "}
            <span className="text-2xl sm:text-3xl">Beans</span>
          </p>
          <p className="mt-2 text-sm text-text-muted">
            You&apos;re doing great, {loyaltyAccount.memberName}!
          </p>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-primary">
              Next Milestone: {loyaltyAccount.nextMilestone}
            </p>
            <p className="text-sm text-text-muted">
              {loyaltyAccount.beansToGo} Beans to go
            </p>
          </div>

          <div
            className="mt-4 h-3 overflow-hidden rounded-full bg-neutral-muted"
            role="progressbar"
            aria-valuenow={loyaltyAccount.progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Progress to ${loyaltyAccount.nextMilestone}`}
          >
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${loyaltyAccount.progressPercent}%` }}
            />
          </div>

          <ul className="mt-5 flex flex-wrap gap-5">
            {milestones.map((milestone) => (
              <li
                key={milestone.id}
                className="flex items-center gap-2 text-sm text-text-muted"
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full ${
                    milestone.unlocked
                      ? "bg-tertiary/20 text-tertiary"
                      : "bg-neutral-muted text-primary/35"
                  }`}
                  aria-hidden="true"
                >
                  {milestone.unlocked ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="5" y="11" width="14" height="10" rx="2" />
                      <path d="M8 11V8a4 4 0 018 0v3" />
                    </svg>
                  )}
                </span>
                {milestone.label}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
