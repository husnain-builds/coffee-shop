import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { OurStoryDetail } from "@/components/our-story/OurStoryDetail";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Our Story — The Artisan Roast",
  description:
    "Meet the founders, follow our journey from garage roaster to Seattle hearth, and discover how we source, roast, and serve every cup with care.",
  path: "/our-story",
});

export default function OurStoryPage() {
  return (
    <>
      <SiteNav activePath="our-story" />
      <main className="bg-neutral">
        <OurStoryDetail />
      </main>
      <Footer />
    </>
  );
}
