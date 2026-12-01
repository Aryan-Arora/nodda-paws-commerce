"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { demoMode } from "@/lib/config";
import { guides } from "@/lib/content";

const pages = [
  { href: "/grooming", title: "Grooming", words: "grooming bath trim haircut book" },
  { href: "/boarding", title: "Boarding", words: "boarding stay overnight" },
  { href: "/day-care", title: "Day care", words: "day care daycare daytime" },
  { href: "/offers", title: "Offers", words: "offer discount deal" },
  { href: "/contact", title: "Contact and directions", words: "contact address phone map visit" },
  ...(demoMode
    ? guides.map((guide) => ({
        href: `/guides/${guide.slug}`,
        title: guide.title,
        words: `guide ${guide.summary.toLowerCase()}`,
      }))
    : []),
];

/** Matches for services and other pages, shown above product results. */
export function SearchPages() {
  const query = (useSearchParams().get("q") ?? "").toLowerCase().trim();
  const found = query
    ? pages.filter((page) =>
        query
          .split(/\s+/)
          .every((word) => `${page.title.toLowerCase()} ${page.words}`.includes(word)),
      )
    : [];
  return found.length ? (
    <nav className="notice" aria-label="Matching pages">
      <strong>Pages</strong>
      <ul>
        {found.map((page) => (
          <li key={page.href}>
            <Link href={page.href}>{page.title}</Link>
          </li>
        ))}
      </ul>
    </nav>
  ) : null;
}
