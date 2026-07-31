import Link from "next/link";

export function MenuFooter() {
  return (
    <footer className="border-t border-[var(--neutral-border)] bg-neutral">
      <div className="section-shell-wide flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-text-muted">
          © {new Date().getFullYear()} The Artisan Roast. Handcrafted in Seattle.
        </p>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-5 text-xs">
          <Link href="#" className="text-text-muted transition-colors hover:text-primary">
            Privacy Policy
          </Link>
          <Link href="#" className="text-text-muted transition-colors hover:text-primary">
            Terms of Service
          </Link>
          <Link href="/#contact" className="text-text-muted transition-colors hover:text-primary">
            Contact Us
          </Link>
        </nav>

        <div className="flex items-center gap-3 sm:justify-end">
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--neutral-border)] text-primary transition-colors hover:bg-neutral-muted"
            aria-label="Language"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c2.5 2.8 4 6 4 9s-1.5 6.2-4 9M12 3c-2.5 2.8-4 6-4 9s1.5 6.2 4 9" />
            </svg>
          </button>
          <Link
            href="/#contact"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--neutral-border)] text-primary transition-colors hover:bg-neutral-muted"
            aria-label="Account"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.5-6 8-6s8 2 8 6" />
            </svg>
          </Link>
          <Link
            href="/menu"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-[0_4px_16px_rgba(60,42,33,0.2)] transition-colors hover:bg-primary-hover"
            aria-label="Shopping cart"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path d="M6 6h15l-1.5 9h-12z" />
              <path d="M6 6L5 3H2" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
          </Link>
        </div>
      </div>
    </footer>
  );
}
