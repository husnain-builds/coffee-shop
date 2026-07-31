import type { Metadata } from "next";
import { SiteNav } from "@/components/SiteNav";
import { MotionProvider } from "@/components/MotionProvider";
import { LoyaltyHero } from "@/components/loyalty/LoyaltyHero";
import { LoyaltyDashboard } from "@/components/loyalty/LoyaltyDashboard";
import { MemberBenefits } from "@/components/loyalty/MemberBenefits";
import { ReferralSection } from "@/components/loyalty/ReferralSection";
import { LoyaltyFooter } from "@/components/loyalty/LoyaltyFooter";

export const metadata: Metadata = {
  title: "Hearth Rewards — The Artisan Roast",
  description:
    "Join Hearth Rewards to earn Beans, unlock exclusive brews, and grow the coffee community.",
};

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
