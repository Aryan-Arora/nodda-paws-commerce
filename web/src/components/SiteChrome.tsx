"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { demoMode, siteConfig, telLink } from "@/lib/config";
import { persisted } from "@/lib/store/persisted";
import { useHydrated, useStore } from "@/lib/store";
import { CartContents } from "./CartContents";
import { useCart } from "./CartProvider";
import { BagIcon, CallIcon, SearchIcon } from "./Icons";

const links = [
  ["Shop", "/shop"],
  ["Grooming", "/grooming"],
  ["Boarding", "/boarding"],
  ["Day care", "/day-care"],
  ["Offers", "/offers"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

const isCurrent = (path: string, href: string) =>
  path === href ||
  path.startsWith(`${href}/`) ||
  (href === "/shop" && /^\/(products|collections)\//.test(path));

function NavLinks({ onClick }: { onClick?: () => void }) {
  const path = usePathname();
  return links.map(([label, href]) => (
    <Link
      key={href}
      href={href}
      onClick={onClick}
      aria-current={isCurrent(path, href) ? "page" : undefined}
    >
      {label}
    </Link>
  ));
}

export function Header() {
  const [menu, setMenu] = useState(false);
  const { count, openCart, cartOpen, closeCart } = useCart();
  const dialog = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const [at, setAt] = useState(path);
  if (at !== path) {
    setAt(path);
    setMenu(false);
  }

  useEffect(() => {
    const node = dialog.current;
    if (cartOpen && !node?.open) node?.showModal();
    if (!cartOpen && node?.open) node.close();
  }, [cartOpen]);

  useEffect(() => {
    if (!menu) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenu(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [menu]);

  return (
    <>
      {demoMode ? (
        <div className="demo-bar" role="note">
          Demonstration only: products, prices, stock and checkout are made-up data.
        </div>
      ) : null}
      <header className="site-header">
        <div className="shell header-row">
          <Link className="brand" href="/">
            {demoMode ? (
              <span className="logo-placeholder" aria-hidden="true">
                LOGO
              </span>
            ) : null}
            <span className="brand-name">Nodda Paws</span>
          </Link>
          <nav className="desktop-nav" aria-label="Primary">
            <NavLinks />
          </nav>
          <div className="header-actions">
            <Link className="icon-button" href="/search" aria-label="Search">
              <SearchIcon />
            </Link>
            <a
              className="icon-button"
              href={telLink(siteConfig.phone)}
              aria-label={`Call ${siteConfig.phoneDisplay}`}
            >
              <CallIcon />
            </a>
            <button
              className="icon-button bag-button"
              type="button"
              onClick={openCart}
              aria-label={`Bag, ${count} items`}
            >
              <BagIcon />
              <span>{count}</span>
            </button>
            <button
              ref={toggle}
              className="icon-button menu-button"
              type="button"
              aria-expanded={menu}
              aria-controls="mobile-menu"
              onClick={() => setMenu((value) => !value)}
            >
              Menu
            </button>
          </div>
        </div>
        <nav
          id="mobile-menu"
          className={`mobile-menu ${menu ? "open" : ""}`}
          aria-label="Mobile navigation"
        >
          <NavLinks onClick={() => setMenu(false)} />
        </nav>
      </header>
      <dialog
        ref={dialog}
        className="dialog drawer"
        aria-labelledby="cart-title"
        onClose={closeCart}
      >
        <div className="dialog-inner">
          <div className="dialog-head">
            <h2 id="cart-title">Your bag</h2>
            <button className="icon-button" type="button" onClick={closeCart}>
              Close
            </button>
          </div>
          {cartOpen ? <CartContents compact /> : null}
        </div>
      </dialog>
    </>
  );
}

const headlineStore = persisted<string>(
  "nodda-headline",
  process.env.NEXT_PUBLIC_HEADLINE_STYLE === "fraunces" ? "fraunces" : "paytone",
  demoMode,
);

/** Demo-only comparison of the two headline faces, which are still undecided. */
function HeadlineSwitch() {
  const choice = useStore(headlineStore);
  const hydrated = useHydrated();
  useEffect(() => {
    if (hydrated) document.documentElement.dataset.headline = choice;
  }, [choice, hydrated]);
  return (
    <label className="headline-switch">
      Demo headline font{" "}
      <select value={choice} onChange={(event) => headlineStore.set(() => event.target.value)}>
        <option value="paytone">Paytone One</option>
        <option value="fraunces">Fraunces</option>
      </select>
    </label>
  );
}

const subscribeOnline = (listener: () => void) => {
  window.addEventListener("online", listener);
  window.addEventListener("offline", listener);
  return () => {
    window.removeEventListener("online", listener);
    window.removeEventListener("offline", listener);
  };
};

export function OfflineNotice() {
  const online = useSyncExternalStore(
    subscribeOnline,
    () => navigator.onLine,
    () => true,
  );
  return (
    <div role="status">
      {online ? null : (
        <p className="offline-bar">You’re offline. Some pages may not load until you reconnect.</p>
      )}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <p className="footer-title">Nodda Paws</p>
          <p className="caption">{siteConfig.tagline}</p>
          <address>
            {siteConfig.address}
            <a href={telLink(siteConfig.phone)}>{siteConfig.phoneDisplay}</a>
            <a href={telLink(siteConfig.secondaryPhone)}>{siteConfig.secondaryPhoneDisplay}</a>
          </address>
          <a href={siteConfig.instagram} target="_blank" rel="noreferrer">
            Instagram {siteConfig.instagramHandle}
          </a>
        </div>
        <nav aria-label="Shop links">
          <h2>Shop</h2>
          <Link href="/shop">All products</Link>
          <Link href="/collections/winter-collection-26">Winter Collection ’26</Link>
          <Link href="/offers">Offers</Link>
          {demoMode ? <Link href="/gift-box">Gift box</Link> : null}
        </nav>
        <nav aria-label="Care links">
          <h2>Care</h2>
          <Link href="/grooming">Grooming</Link>
          <Link href="/boarding">Boarding</Link>
          <Link href="/day-care">Day care</Link>
          {demoMode ? <Link href="/guides">Guides</Link> : null}
          <Link href="/contact">Contact</Link>
        </nav>
        <nav aria-label="Help links">
          <h2>Help</h2>
          <Link href="/shipping">Shipping</Link>
          <Link href="/returns">Returns</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          {demoMode ? <Link href="/staff/login">Staff demo</Link> : null}
          {demoMode ? <HeadlineSwitch /> : null}
        </nav>
      </div>
    </footer>
  );
}

export function MobileDock() {
  const { count, openCart } = useCart();
  const path = usePathname();
  // Product pages have their own buy bar; checkout and staff screens stay uncluttered.
  if (/^\/(products|checkout|staff)(\/|$)/.test(path)) return null;
  return (
    <nav className="mobile-dock" aria-label="Quick actions">
      <a href={telLink(siteConfig.phone)}>Call</a>
      <a href={siteConfig.maps} target="_blank" rel="noreferrer">
        Directions
      </a>
      <button type="button" onClick={openCart}>
        Bag ({count})
      </button>
    </nav>
  );
}
