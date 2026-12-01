import type { MetadataRoute } from "next";
import { demoMode } from "@/lib/config";
export default function robots(): MetadataRoute.Robots {
  return demoMode
    ? { rules: { userAgent: "*", disallow: "/" } }
    : {
        rules: [
          {
            userAgent: "*",
            allow: "/",
            disallow: ["/cart", "/checkout", "/orders/", "/search", "/staff/"],
          },
        ],
        sitemap: "https://www.noddapaws.example/sitemap.xml",
      };
}
