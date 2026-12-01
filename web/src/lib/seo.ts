import type { Metadata } from "next";
import { demoMode, siteConfig, siteUrl } from "./config";

export function pageMeta(path: string, title: string, description: string, index = true): Metadata {
  return {
    title,
    description,
    alternates: siteUrl ? { canonical: path } : undefined,
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      siteName: siteConfig.name,
      locale: "en_IN",
      type: "website",
    },
    robots: demoMode || !index ? { index: false, follow: false } : undefined,
  };
}

/** Verified facts only (DESIGN.md sections 2 and 15). */
export const localBusiness = {
  "@context": "https://schema.org",
  "@type": "PetStore",
  name: siteConfig.name,
  slogan: siteConfig.tagline,
  address: {
    "@type": "PostalAddress",
    streetAddress: "19/18A, G Block, Tilak Nagar",
    addressLocality: "New Delhi",
    postalCode: "110018",
    addressCountry: "IN",
  },
  telephone: [`+91${siteConfig.phone}`, `+91${siteConfig.secondaryPhone}`],
  sameAs: [siteConfig.instagram],
  ...(siteUrl ? { url: siteUrl } : {}),
};
