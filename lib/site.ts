const productionUrl = "https://coffee-shop-sigma-puce.vercel.app";

export const siteConfig = {
  name: "The Artisan Roast",
  shortDescription:
    "Small-batch coffee roasted with care. Shop featured brews, visit our hearth, and join the collective.",
  description:
    "The Artisan Roast is a Seattle coffee shop offering artisan espresso, pour-over selections, seasonal specialties, and a warm hearth to gather.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : productionUrl),
  locale: "en_US",
  twitterHandle: "@artisanroastsea",
  themeColor: "#3c2a21",
  email: "hello@artisanroast.com",
} as const;
