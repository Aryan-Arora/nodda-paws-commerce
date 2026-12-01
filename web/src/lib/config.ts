export const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";

/** Set at launch. Canonical links and the sitemap are omitted until a real domain exists. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || undefined;

export const siteConfig = {
  name: "Nodda Paws",
  tagline: "Curated By Paws, Approved By Tails.",
  message: "Good things for pets. Good people to ask.",
  address: "19/18A, G Block, Tilak Nagar, New Delhi 110018",
  shortAddress: "19/18A, G Block, Tilak Nagar",
  phone: "9650767651",
  phoneDisplay: "96507 67651",
  secondaryPhone: "8929469026",
  secondaryPhoneDisplay: "89294 69026",
  instagram: "https://www.instagram.com/noddapaws/",
  instagramHandle: "@noddapaws",
  maps: "https://www.google.com/maps/search/?api=1&query=Nodda%20Paws%20Tilak%20Nagar",
  mapEmbed:
    "https://www.google.com/maps?q=Nodda%20Paws%2C%2019%2F18A%2C%20G%20Block%2C%20Tilak%20Nagar%2C%20New%20Delhi%20110018&output=embed",
  ratingSnapshot: { value: 4.8, count: 49, checked: "12 November 2026" },
  /** From a public listing, not confirmed by the client: shown only in demo mode. */
  listedHours: [
    { days: "Monday to Saturday", time: "11:00 am to 8:30 pm" },
    { days: "Sunday", time: "11:00 am to 9:00 pm" },
  ],
  /** Public Instagram reel links. None are recorded yet. */
  reels: [] as { url: string; caption: string }[],
} as const;

export const telLink = (phone: string) => `tel:+91${phone}`;
