import type { Metadata } from "next";
import { SiteNav } from "@/components/SiteNav";
import { MotionProvider } from "@/components/MotionProvider";
import { DailyMenu } from "@/components/menu/DailyMenu";
import { MenuFooter } from "@/components/menu/MenuFooter";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Our Daily Menu — The Artisan Roast",
  description:
    "Explore espresso classics, pour-over selections, and seasonal specialties at The Artisan Roast.",
  path: "/menu",
});

export default function MenuPage() {
  return (
    <MotionProvider>
      <SiteNav activePath="menu" />
      <main className="bg-neutral">
        <DailyMenu />
      </main>
      <MenuFooter />
    </MotionProvider>
  );
}
