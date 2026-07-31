import type { Metadata } from "next";
import { SiteNav } from "@/components/SiteNav";
import { MotionProvider } from "@/components/MotionProvider";
import { LocationMap } from "@/components/find-us/LocationMap";
import { FindUsPanel } from "@/components/find-us/FindUsPanel";
import { FindUsFooter } from "@/components/find-us/FindUsFooter";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Find Us — The Artisan Roast",
  description:
    "Visit The Artisan Roast in downtown Seattle. View hours, directions, and live wait times.",
  path: "/find-us",
});

export default function FindUsPage() {
  return (
    <MotionProvider>
      <SiteNav activePath="find-us" />
      <main className="bg-neutral">
        <div className="grid min-h-[calc(100svh-4rem)] lg:grid-cols-2 lg:min-h-[calc(100svh-4.5rem)]">
          <LocationMap />
          <FindUsPanel />
        </div>
      </main>
      <FindUsFooter />
    </MotionProvider>
  );
}
