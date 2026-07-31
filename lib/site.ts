const productionUrl = "https://coffee-shop-sigma-puce.vercel.app";

function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }

  // Stable production domain — never use VERCEL_URL (deployment URLs may have SSO protection).
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  return productionUrl;
}

export const siteConfig = {
  name: "The Artisan Roast",
  shortDescription:
    "Small-batch coffee roasted with care. Shop featured brews, visit our hearth, and join the collective.",
  description:
    "The Artisan Roast is a Seattle coffee shop offering artisan espresso, pour-over selections, seasonal specialties, and a warm hearth to gather.",
  url: getSiteUrl(),
  locale: "en_US",
  twitterHandle: "@artisanroastsea",
  themeColor: "#3c2a21",
  email: "hello@artisanroast.com",
  ogImage: "/og-image.jpg",
} as const;
