export interface Offer {
  title: string;
  /** Calendar dates, inclusive, in India time. */
  start: string;
  end: string;
  covers: string;
  terms: string;
  claim: string;
}

export type OfferStatus = "Live" | "Upcoming" | "Ended";

export const todayInIndia = (now: Date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);

export function offerStatus(offer: Offer, today: string): OfferStatus {
  if (today < offer.start) return "Upcoming";
  return today > offer.end ? "Ended" : "Live";
}

export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));

export const offers: Offer[] = [
  {
    title: "Noddy’s Birthday Offer",
    start: "2026-10-27",
    end: "2026-10-28",
    covers: "25% off full grooming, with a free bandana.",
    terms: "Prebooking only.",
    claim: "This offer has ended and can no longer be booked.",
  },
];
