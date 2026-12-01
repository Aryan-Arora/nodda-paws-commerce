export const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";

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
  maps: "https://www.google.com/maps/search/?api=1&query=Nodda%20Paws%20Tilak%20Nagar",
  services: { grooming: true, boarding: true, dayCare: true },
  ratingSnapshot: { value: 4.8, count: 49, checked: "12 November 2026" },
} as const;

export const money = (paise: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: paise % 100 ? 2 : 0,
  }).format(paise / 100);

export const phonePattern = /^[6-9]\d{9}$/;
export const pinPattern = /^\d{6}$/;
export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
