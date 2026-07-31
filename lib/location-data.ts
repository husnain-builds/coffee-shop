export const location = {
  name: "Downtown Seattle Flagship",
  shortName: "The Hearth",
  address: "123 Pike Street",
  city: "Seattle, WA 98101",
  fullAddress: "123 Pike Street, Seattle, WA 98101",
  phone: "(206) 555-0198",
  phoneHref: "tel:+12065550198",
  email: "hello@artisanroast.com",
  social: "@artisanroastsea",
  coordinates: { lat: 47.6097, lng: -122.3421 },
  waitMinutes: 8,
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=123+Pike+Street+Seattle+WA+98101",
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-122.3521%2C47.6047%2C-122.3321%2C47.6147&layer=mapnik&marker=47.6097%2C-122.3421",
} as const;

export const gatheringHours = [
  { days: "Monday – Friday", hours: "6:00 AM – 8:00 PM" },
  { days: "Saturday", hours: "7:00 AM – 9:00 PM" },
  { days: "Sunday", hours: "7:00 AM – 7:00 PM" },
] as const;

export const todayHours = "6:00 AM – 8:00 PM";
