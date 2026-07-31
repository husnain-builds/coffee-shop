"use client";

import { location } from "@/lib/location-data";

export function LocationMap() {
  return (
    <div className="relative min-h-[320px] bg-neutral-muted lg:min-h-full lg:h-full">
      <iframe
        title="Map showing The Artisan Roast in downtown Seattle"
        src={location.mapEmbedUrl}
        className="absolute inset-0 h-full w-full border-0 grayscale-[15%]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-4 top-4 max-w-[240px] rounded-[var(--radius-lg)] bg-white p-4 shadow-[0_8px_24px_rgba(60,42,33,0.12)] sm:left-6 sm:top-6">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral text-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </span>
            <div>
              <p className="label text-text-muted">Current Location</p>
              <p className="mt-1 text-sm font-semibold leading-5 text-primary">
                {location.name}
              </p>
            </div>
          </div>
        </div>

        <div
          className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-full"
          aria-hidden="true"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-[0_6px_20px_rgba(60,42,33,0.35)]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
              <path d="M8 3h8l1 5H7l1-5z" />
              <path d="M6 8h12v10a2 2 0 01-2 2H8a2 2 0 01-2-2V8z" />
              <path d="M10 12h4" />
            </svg>
          </div>
          <div className="mx-auto h-3 w-3 rotate-45 bg-primary" />
        </div>

        <div className="absolute bottom-4 right-4 flex flex-col gap-2 sm:bottom-6 sm:right-6">
          <a
            href={location.directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-[0_4px_16px_rgba(60,42,33,0.25)] transition-colors hover:bg-primary-hover"
            aria-label="Get directions"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          </a>
          <button
            type="button"
            className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-medium text-white shadow-[0_4px_16px_rgba(60,42,33,0.25)]"
            aria-label="Zoom in"
          >
            +
          </button>
          <button
            type="button"
            className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-medium text-white shadow-[0_4px_16px_rgba(60,42,33,0.25)]"
            aria-label="Zoom out"
          >
            −
          </button>
        </div>
      </div>
    </div>
  );
}
