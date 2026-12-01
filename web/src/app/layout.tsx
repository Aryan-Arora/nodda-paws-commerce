import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { Footer, Header, MobileDock } from "@/components/SiteChrome";
import { demoMode } from "@/lib/config";
export const metadata: Metadata = {
  metadataBase: new URL("https://www.noddapaws.example"),
  title: {
    default: "Nodda Paws | Pet Shop & Grooming in Tilak Nagar",
    template: "%s | Nodda Paws",
  },
  description:
    "Shop pet essentials and explore grooming and pet-care services from Nodda Paws in Tilak Nagar, West Delhi.",
  robots: demoMode ? { index: false, follow: false } : { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#FFC92B", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      data-headline={process.env.NEXT_PUBLIC_HEADLINE_STYLE === "fraunces" ? "fraunces" : "paytone"}
    >
      <body>
        <CartProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Header />
          {children}
          <Footer />
          <MobileDock />
        </CartProvider>
      </body>
    </html>
  );
}
