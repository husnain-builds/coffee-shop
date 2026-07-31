import Link from "next/link";

export function FindUsFooter() {
  return (
    <footer className="border-t border-[var(--neutral-border)] bg-neutral-muted">
      <div className="section-shell-wide flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-lg text-primary">The Artisan Roast</p>
          <p className="mt-1 text-xs text-text-muted">
            © {new Date().getFullYear()} The Artisan Roast. Handcrafted in Seattle.
          </p>
        </div>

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
      </div>
    </footer>
  );
}
