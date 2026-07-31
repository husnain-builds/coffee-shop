import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

type PageMetadataOptions = {
  title: string;
  description?: string;
  path: string;
};

const sharedImages = [
  {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: "The Artisan Roast — artisan coffee in Seattle",
  },
];

const sharedTwitterImages = ["/twitter-image"];

export function createPageMetadata({
  title,
  description = siteConfig.shortDescription,
  path,
}: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url: path,
      siteName: siteConfig.name,
      title,
      description,
      images: sharedImages,
    },
    twitter: {
      card: "summary_large_image",
      site: siteConfig.twitterHandle,
      title,
      description,
      images: sharedTwitterImages,
    },
  };
}

export const rootMetadata: Metadata = createPageMetadata({
  title: "The Artisan Roast — Artisanal Brew & Hearth",
  description: siteConfig.description,
  path: "/",
});
