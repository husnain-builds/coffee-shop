"use client";

import { motion } from "framer-motion";
import {
  gatheringHours,
  location,
  todayHours,
} from "@/lib/location-data";

export function FindUsPanel() {
  return (
    <div className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-14 lg:px-12 lg:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="label text-text-muted">Morning Sanctuary</p>
        <h1 className="mt-3 font-display text-3xl leading-tight text-primary sm:text-4xl lg:text-[2.65rem]">
          Visit us in the
          <br />
          heart of Seattle
        </h1>
        <p className="mt-4 max-w-md text-sm leading-7 text-text-muted sm:text-base">
          Step away from the city&apos;s pulse into a space designed for quiet
          contemplation and the perfect pour.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.06 }}
        className="mt-8 grid gap-4 sm:grid-cols-2"
      >
        <article className="info-card">
          <div className="flex items-start justify-between gap-3">
            <p className="label text-text-muted">Current Wait</p>
            <span className="status-badge">Live Status</span>
          </div>
          <p className="mt-3 font-display text-3xl text-primary">
            {location.waitMinutes} mins
          </p>
        </article>

        <article className="info-card">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral text-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v4l2.5 2.5" />
              </svg>
            </span>
            <div>
              <p className="label text-text-muted">{location.shortName}</p>
              <p className="mt-1 text-sm font-semibold leading-6 text-primary">
                {location.address}
                <br />
                {location.city}
              </p>
            </div>
          </div>
        </article>
      </motion.div>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.12 }}
        aria-labelledby="hours-heading"
        className="mt-10"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="hours-heading" className="font-display text-2xl text-primary">
            Gathering Hours
          </h2>
          <p className="text-sm text-text-muted">
            Open Today: {todayHours}
          </p>
        </div>

        <ul className="mt-5 divide-y divide-[var(--neutral-border)] border-t border-[var(--neutral-border)]">
          {gatheringHours.map((row) => (
            <li
              key={row.days}
              className="flex items-center justify-between gap-4 py-3.5 text-sm"
            >
              <span className="text-text-muted">{row.days}</span>
              <span className="font-medium text-primary">{row.hours}</span>
            </li>
          ))}
        </ul>
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.18 }}
        className="mt-8 grid gap-3 sm:grid-cols-2"
      >
        <a
          href={location.directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-primary justify-center gap-2"
        >
          Get Directions
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
        <a href={location.phoneHref} className="btn-outlined justify-center gap-2">
          Call the Hearth
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
          </svg>
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.24 }}
        className="mt-8 flex flex-wrap items-center gap-5 text-sm text-text-muted"
      >
        <a
          href={`mailto:${location.email}`}
          className="inline-flex items-center gap-2 transition-colors hover:text-primary"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
            <path d="M4 6h16v12H4z" />
            <path d="M4 7l8 6 8-6" />
          </svg>
          {location.email}
        </a>
        <a
          href="https://instagram.com/artisanroastsea"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 transition-colors hover:text-primary"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
          {location.social}
        </a>
      </motion.div>
    </div>
  );
}
