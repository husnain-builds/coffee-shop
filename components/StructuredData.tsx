import { siteConfig } from "@/lib/site";

export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: "en-US",
      },
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/#webpage`,
        url: siteConfig.url,
        name: `${siteConfig.name} — Artisanal Brew & Hearth`,
        description: siteConfig.description,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        inLanguage: "en-US",
      },
      {
        "@type": "CafeOrCoffeeShop",
        "@id": `${siteConfig.url}/#cafe`,
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        email: siteConfig.email,
        telephone: "(206) 555-0198",
        address: {
          "@type": "PostalAddress",
          streetAddress: "123 Pike Street",
          addressLocality: "Seattle",
          addressRegion: "WA",
          postalCode: "98101",
          addressCountry: "US",
        },
        sameAs: ["https://instagram.com/artisanroastsea"],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
