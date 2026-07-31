import { SiteNav } from "@/components/SiteNav";
import { DailyMenu } from "@/components/menu/DailyMenu";
import { MenuFooter } from "@/components/menu/MenuFooter";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Our Daily Menu — The Artisan Roast",
  description:
    "Explore espresso classics, pour-over selections, and seasonal specialties at The Artisan Roast.",
  path: "/menu",
});

export default function MenuPage() {
  return (
    <>
      <SiteNav activePath="menu" />
      <main className="bg-neutral">
        <DailyMenu />
      </main>
      <MenuFooter />
    </>
  );
}
