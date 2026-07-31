import { images } from "@/lib/images";

export const loyaltyAccount = {
  memberName: "Alex",
  balance: 155,
  nextMilestone: "Brewmaster Status",
  beansToGo: 45,
  progressPercent: 78,
  totalForMilestone: 200,
} as const;

export const milestones = [
  {
    id: "syrups",
    label: "Free Syrups Unlocked",
    unlocked: true,
  },
  {
    id: "pastry",
    label: "Free Pastry Reward",
    unlocked: false,
  },
] as const;

export const memberBenefits = [
  {
    id: "early-release",
    badge: "Exclusive Access",
    title: "Early Release Brews",
    description:
      "First access to limited seasonal roasts and single-origin drops before they hit the bar.",
    image: images.loyaltyEarlyRelease,
    variant: "image" as const,
  },
  {
    id: "birthday",
    title: "Birthday Treat",
    description:
      "A complimentary pastry or drink upgrade on your birthday — our way of celebrating you.",
    variant: "icon" as const,
  },
  {
    id: "zero-waste",
    badge: "Sustainable",
    title: "Zero-Waste Perk",
    description:
      "Bring your own cup and earn double Beans on every visit while reducing waste.",
    image: images.loyaltyZeroWaste,
    variant: "image" as const,
  },
] as const;
