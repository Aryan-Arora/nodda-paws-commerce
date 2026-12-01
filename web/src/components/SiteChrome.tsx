"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { demoMode, siteConfig } from "@/lib/config";
import { useCart } from "./CartProvider";
import { CartContents } from "./CartContents";
const links = [
  ["Shop", "/shop"],
  ["Grooming", "/grooming"],
  ["Boarding", "/boarding"],
  ["Day care", "/day-care"],
  ["About", "/about"],
  ["Visit", "/contact"],
];
export function Header() {
  const [menu, setMenu] = useState(false),
    { count, openCart, cartOpen, closeCart } = useCart(),
    ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (cartOpen && !d?.open) d?.showModal();
    if (!cartOpen && d?.open) d.close();
  }, [cartOpen]);
  return (
    <>
      {demoMode ? (
        <div className="demo-bar" role="note">
          Front-end demonstration · Products, prices, stock, services and checkout outcomes are mock
          data
        </div>
      ) : null}
      <header className="site-header">
        <div className="shell header-row">
          <Link className="brand" href="/">
            <span className="logo-placeholder">
              LOGO
              <br />
              SLOT
            </span>
            <span>Nodda Paws</span>
          </Link>
          <nav className="desktop-nav" aria-label="Primary">
            {links.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <Link className="icon-button" href="/search" aria-label="Search">
              ⌕
            </Link>
            <button
              className="icon-button"
              type="button"
              onClick={openCart}
              aria-label={"Bag " + count + " items"}
            >
              Bag {count}
            </button>
            <button
              className="icon-button menu-button"
              type="button"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              Menu
            </button>
          </div>
        </div>
        <nav className={"mobile-menu " + (menu ? "open" : "")} aria-label="Mobile navigation">
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setMenu(false)}>
              {label}
            </Link>
          ))}
        </nav>
      </header>
      <dialog ref={ref} className="dialog" aria-labelledby="cart-title" onClose={closeCart}>
        <div className="dialog-inner">
          <div className="dialog-head">
            <h2 id="cart-title">Your bag</h2>
            <button className="icon-button" type="button" onClick={closeCart}>
              Close
            </button>
          </div>
          <CartContents compact />
        </div>
      </dialog>
    </>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <h2>Nodda Paws</h2>
          <p>{siteConfig.message}</p>
          <p className="caption">{siteConfig.tagline}</p>
        </div>
        <div>
          <h3>Shop</h3>
          <Link href="/shop">All products</Link>
          <Link href="/collections/clothing">Wear</Link>
          <Link href="/gift-box">Gift box</Link>
          <Link href="/offers">Offers</Link>
        </div>
        <div>
          <h3>Care</h3>
          <Link href="/grooming">Grooming</Link>
          <Link href="/boarding">Boarding</Link>
          <Link href="/day-care">Day care</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h3>Help</h3>
          <Link href="/shipping">Shipping draft</Link>
          <Link href="/returns">Returns draft</Link>
          <Link href="/privacy">Privacy draft</Link>
          <Link href="/terms">Terms draft</Link>
          <Link href="/staff/login">Staff demo</Link>
        </div>
      </div>
    </footer>
  );
}
export function MobileDock() {
  const { count, openCart } = useCart();
  return (
    <nav className="mobile-dock" aria-label="Quick actions">
      <a href={"tel:+91" + siteConfig.phone}>Call</a>
      <a href={siteConfig.maps} target="_blank" rel="noreferrer">
        Directions
      </a>
      <button type="button" onClick={openCart}>
        Bag {count}
      </button>
    </nav>
  );
}
