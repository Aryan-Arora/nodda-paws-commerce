import type { MetadataRoute } from "next";
import { demoProducts } from "@/lib/catalogue";
import { guides } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.noddapaws.example";
  const routes = [
    "",
    "/shop",
    "/grooming",
    "/boarding",
    "/day-care",
    "/about",
    "/contact",
    "/offers",
    "/gift-box",
    "/guides",
    "/shipping",
    "/returns",
    "/privacy",
    "/terms",
  ];
  return [
    ...routes.map((url) => ({ url: base + url, lastModified: new Date() })),
    ...demoProducts
      .filter((p) => p.status === "active")
      .map((p) => ({ url: base + "/products/" + p.slug, lastModified: new Date() })),
    ...guides.map((g) => ({ url: base + "/guides/" + g.slug, lastModified: new Date() })),
  ];
}
