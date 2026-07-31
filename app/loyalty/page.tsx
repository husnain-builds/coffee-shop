import type { Metadata } from "next";
import { SiteNav } from "@/components/SiteNav";
import { MotionProvider } from "@/components/MotionProvider";
import { LoyaltyHero } from "@/components/loyalty/LoyaltyHero";
import { LoyaltyDashboard } from "@/components/loyalty/LoyaltyDashboard";
import { MemberBenefits } from "@/components/loyalty/MemberBenefits";
import { ReferralSection } from "@/components/loyalty/ReferralSection";
import { LoyaltyFooter } from "@/components/loyalty/LoyaltyFooter";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Hearth Rewards — The Artisan Roast",
  description:
    "Join Hearth Rewards to earn Beans, unlock exclusive brews, and grow the coffee community.",
  path: "/loyalty",
});

export default function LoyaltyPage() {
  return (
    <MotionProvider>
      <SiteNav activePath="loyalty" />
      <main className="bg-neutral">
        <LoyaltyHero />
        <LoyaltyDashboard />
        <MemberBenefits />
        <ReferralSection />
      </main>
      <LoyaltyFooter />
    </MotionProvider>
  );
}
