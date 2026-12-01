# Front-end review against DESIGN.md

**Reviewer:** Claude · **Date:** 1 December 2026 · **Reviewed:** `main` at `f67036e` (`web/`)

## Resolution (1 December 2026, later)

Claude fixed the findings below in `web/`. Verified: lint, type check, 21 unit tests, 26 browser
runs (desktop and phone sizes, including 27 routes at eight widths and serious/critical axe checks)
and 2 demo-off runs.

- P0 1-9: fixed. The Noddy drawing is now a plain photo frame.
- P1: fixed, with one limit: reels load on tap, but no public reel links are recorded, so the home
  page links to Instagram instead.
- P2: titles, canonicals (when a domain is set), business and breadcrumb structured data, field
  errors, formatting, README and tests are done. Tap targets for controls were raised to 44px by
  styling; not every inline text link was measured.
- Local lab figures (phone profile, throttled, localhost): 155-159KB gzipped script, LCP under
  0.8s, layout shift 0.09 at most on four routes. These are not field figures.
- Technical change: `cacheComponents` and partial prefetching were turned off.

The text below is the original review of `f67036e`.

## Verdict

**Not ready to show a client, and not complete.** The routes exist and the project builds, but the buying flow is broken, the brand fonts never load, demo-off mode publishes invented data, and several items recorded as done are not.

## What passed

- `lint`, `typecheck`, 8 unit tests, `build` and 8 Playwright runs all pass.
- `prototype/`, `DESIGN.md`, `DESIGN_DIRECTIONS.md` and the board were not changed.
- No card fields; money is integer paise; demo mode shows a banner.
- No horizontal overflow at 320px on the routes sampled, except `/about` (8px).

The passing tests do not cover the failures below. The checkout test buys `sunny-day-knit`, a **draft** product, and only asserts the success heading.

Method: **[ran]** = reproduced in the production build or command output; **[code]** = read in source.

## P0: broken or untrue

1. **[ran] Cart sync loops forever.** `CartProvider` broadcasts on every `lines` change and its own listener sets `lines` again. Measured 2,052 storage writes in one idle second.
2. **[ran] "Add to bag" loses clicks.** 10 adds on `cloud-nap-blanket` left a quantity of 4; once the drawer opened empty after an add. Fix: load before writing, and only broadcast local changes (or use the `storage` event). Add a test that asserts exact quantity and idle write count.
3. **[ran] Brand fonts never load.** The `@import` in `globals.css` is absent from the built CSS: no Paytone One, DM Sans or Fraunces, and zero font faces. The headline comparison switch therefore compares nothing. Use `next/font`.
4. **[ran] Draft products are public and buyable.** Pages are generated for every product, including draft and discontinued (§11). At checkout a draft line shows as "1 ×" with no name and ₹0, while the subtotal still charges for it.
5. **[ran] Stock is not enforced.** A variant with stock 2 reached 11 in the bag. Nothing decrements stock after an order.
6. **[ran] Editing a product destroys variants.** Changing stock in the staff editor reduced `p-2` from 3 variants to 1. There is no variant management.
7. **[ran] Staff changes never reach the storefront.** Saved price ₹999; product page still showed ₹524. Storefront reads the static array and `catalogueService` is unused. `context.md` and the HANDOFFS entry describe this workflow as working.
8. **[ran] Demo-off publishes invented data.** With `NEXT_PUBLIC_DEMO_MODE=false` the banner disappears, `noindex` is gone, and demo prices, products and "demo" wording still render (§14, §18). Only the banner, robots and art marker are gated.
9. **[ran] Noddy is redrawn.** The hero placeholder draws a cartoon dog face labelled "NODDY HERO" with "Noddy says hi". The brief and §6 forbid imitating Noddy.

## P1: required and missing or wrong

**Shopping**
- [code] Product price does not change with the selected variant; checkout rows use the base price, so rows can disagree with the subtotal.
- [code] Failed and pending payments create orders with status **New**; they enter the staff queue and show "New" as done. Retrying creates another order (§11 truthful payment states).
- [code] No remove-with-undo, no changed-price or sold-out review, no sticky mobile add-to-cart.
- [ran] Filters are Search, Pet and Availability only; category is a button rail. Size, colour and price filters are missing. First product sits at 1264px on a 812px-tall phone.
- [code] On a collection page, "All favourites" cannot clear the collection. `/search` is the shop again.
- [code] No Winter Collection '26, the one verified collection (§2, §10).

**Staff**
- [code] No movement history (a fixed "Demo opening balance"), free status jumps, refund with no amount, no order CSV; product CSV exports only the first SKU. Tracking saves on every keystroke.

**Content and DESIGN.md**
- [ran] Internal language reaches customers: "[OPEN]", "What the live page will answer", "exercise every shop state before real catalogue data arrives". The audit's copy actions were not carried out.
- [ran] Navigation has no **Offers**; header has no **Call** (§10).
- [ran] Home lacks the offer notice and FAQs; hero says "Explore grooming" where §10 asks for **Book grooming**; practical strip has one phone and no hours state.
- [ran] Footer lacks address, phones and Instagram (§10, §15).
- [ran] Google rating is not a link to Maps (§13).
- [code] Reels and map do not load on tap; they are outbound links (§9).
- [code] `/gift-box` is linked, in the sitemap and given a page although §14 says omit it. The prompt listed the route, so resolve by showing it in demo mode only.

**Design (§7, §8, §8a)**
- [ran] Every product image is the same box shape with a recoloured circle and an internal label such as "PRODUCT P 1". It reads as a wireframe, not art direction.
- [code] Shop cards and checkout panels use the same outlines and hard shadows as brand pages; energy does not fall toward payment. Pink fills a whole service card.
- [ran] The search button glyph renders broken.

## P2: quality

- [ran] Only `/shop` has its own title; sampled other routes repeat the homepage title. [code] No canonicals or structured data; sitemap and metadata use `noddapaws.example`.
- [ran] Many tap targets are under 40px (13 or more per sampled route; some are inline text links, so check each).
- [code] Hero starts at opacity 0. In a hidden preview pane it was still invisible after 5s (probably a pane effect), but content should not depend on an animation starting.
- [code] Form errors are not tied to their fields.
- [code] Source files are minified onto a few very long lines (`globals.css`: 5 lines, longest 10,837 characters). Format with Prettier; this blocks review and editing.
- [code] `web/README.md` is the framework default. No bundle size or Core Web Vitals figures were recorded.
- [code] Tests: axe covers two pages; the width test covers only the homepage. No tests for stock limits, drafts, filters, staff edits or demo-off.

## Fix order

1. Format the source.
2. P0 items 1-7, each with a test that fails first.
3. Demo-off gating and the Noddy placeholder.
4. Fonts, then shop and checkout calm, then product art.
5. P1 content and flows, then P2.
6. Correct `PROGRESS.md`, `context.md`, `reports/FRONTEND_AUDIT.md` and `HANDOFFS.md` so "done" means verified.

## Not checked

Screen reader, 200% zoom, reduced motion, contrast measurement, performance, real devices, two-tab behaviour, offline behaviour, and most staff order actions in the browser.
