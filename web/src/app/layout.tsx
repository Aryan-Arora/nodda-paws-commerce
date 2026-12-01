import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces, Paytone_One } from "next/font/google";
import { CartProvider } from "@/components/CartProvider";
import { JsonLd } from "@/components/JsonLd";
import { Footer, Header, MobileDock, OfflineNotice } from "@/components/SiteChrome";
import { demoMode, siteUrl } from "@/lib/config";
import { localBusiness } from "@/lib/seo";
import "./globals.css";

const body = DM_Sans({ subsets: ["latin"], variable: "--font-dm" });
const display = Paytone_One({ subsets: ["latin"], weight: "400", variable: "--font-paytone" });
const accent = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: "Nodda Paws | Pet shop and grooming in Tilak Nagar",
    template: "%s | Nodda Paws",
  },
  description:
    "Pet essentials, grooming and pet care from Nodda Paws in Tilak Nagar, West Delhi. Call the store or visit.",
  robots: demoMode ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FFC92B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      data-headline={process.env.NEXT_PUBLIC_HEADLINE_STYLE === "fraunces" ? "fraunces" : "paytone"}
      className={`${body.variable} ${display.variable} ${accent.variable}`}
      suppressHydrationWarning
    >
      <body>
        <JsonLd data={localBusiness} />
        <CartProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Header />
          <OfflineNotice />
          {children}
          <Footer />
          <MobileDock />
        </CartProvider>
      </body>
    </html>
  );
}
