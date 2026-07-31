import Link from "next/link";

export function LoyaltyFooter() {
  return (
    <footer className="border-t border-[var(--neutral-border)] bg-neutral-muted">
      <div className="section-shell-wide flex flex-col gap-6 py-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-display text-xl text-primary">The Artisan Roast</p>
          <p className="mt-2 max-w-sm text-sm leading-6 text-text-muted">
            Crafting moments of warmth, one pour at a time.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-5 text-sm text-text-muted"
        >
          <Link href="#" className="transition-colors hover:text-primary">
            Privacy Policy
          </Link>
          <Link href="#" className="transition-colors hover:text-primary">
            Terms of Service
          </Link>
          <Link href="/#contact" className="transition-colors hover:text-primary">
            Contact Us
          </Link>
        </nav>
      </div>

      <div className="border-t border-[var(--neutral-border)] py-5">
        <p className="section-shell-wide text-right text-xs text-text-muted">
          © {new Date().getFullYear()} The Artisan Roast. Handcrafted in Seattle.
        </p>
      </div>
    </footer>
  );
}
