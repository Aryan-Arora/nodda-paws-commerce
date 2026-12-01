import type { MetadataRoute } from "next";
import { collections } from "@/lib/catalogue";
import { demoMode, siteUrl } from "@/lib/config";

/** Only real, indexable pages. Empty until demo mode is off and a domain is set. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (demoMode || !siteUrl) return [];
  return [
    "",
    "/shop",
    ...collections.map(({ slug }) => `/collections/${slug}`),
    "/grooming",
    "/boarding",
    "/day-care",
    "/offers",
    "/about",
    "/contact",
  ].map((path) => ({ url: `${siteUrl}${path}` }));
}
