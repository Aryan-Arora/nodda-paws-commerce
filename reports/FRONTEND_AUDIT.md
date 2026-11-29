# Nodda Paws front-end audit

**Audited:** 29 November 2026  
**Scope:** Static `prototype/`, source-of-truth documents and the required Next.js front-end mission.  
**Method:** Source inspection plus interaction/state review. The prototype is a reference and will remain unchanged.

## Executive finding

The static prototype proves the brand direction and a few interactions, but it is not a complete storefront. Its strongest idea is the progression **poster attracts → catalogue explains → checkout reassures**. The production-quality demo should preserve that progression while replacing layered CSS, striped placeholders and partial flows with one design system, art-directed local illustrations and typed mock services.

## Content audit

### Verified

- Brand: Nodda Paws.
- Tagline: “Curated By Paws, Approved By Tails.”
- Address: 19/18A, G Block, Tilak Nagar, New Delhi 110018.
- Phone numbers: 96507 67651 and 89294 69026.
- Instagram handle: @noddapaws.
- Public rating snapshot: 4.8/5 from 49 Google reviews, checked 12 November 2026; it must remain dated and linked.
- Public evidence exists for a shop, grooming, boarding and a day-care highlight, but operating details remain open.
- Past Seva Sarathi donation drive details may be told with their dates and without implying an ongoing programme.

### Evidence requiring confirmation

- WhatsApp availability and destination number.
- Exact boarding/day-care naming and current availability.
- Public-listing hours and holiday exceptions.
- In-house packing language, although it matches the owner-approved fulfilment model.

### Demo-only placeholders

- All product names, SKUs, prices, variants, stock levels, discounts and delivery charges.
- All product, grooming, store, collection and reel imagery.
- Checkout outcomes, order records, discount codes and staff operations.
- Enquiry submissions and service descriptions beyond verified high-level categories.

### Unsupported and prohibited

- Individual review quotations without reliable source and permission.
- Staff names, qualifications, awards, medical or safety promises.
- Invented live offers, urgency, delivery promises or return eligibility.
- Treating a demo payment or enquiry as a real booking/order.

### Copy actions

- Replace internal phrases such as “prototype product,” “asset required” and “details remain open” with a single global demo notice and customer-readable honest states.
- Keep one playful headline per section; operational copy stays plain.
- Remove repeated generic claims and ensure every homepage section adds new information.
- Keep the master message “Good things for pets. Good people to ask.” and the verified tagline as the sign-off.

## Design audit

- [x] Replace successive theme overrides with one token system declared once.
- [x] Lock type roles: Paytone One token for campaign headlines, DM Sans for body/UI, Fraunces Italic for captions; provide a demo-only comparison switch.
- [x] Use cream as the main surface, yellow as the primary brand action, sky blue as support and pink below roughly 5%.
- [x] Standardise borders, radii, hard shadows, spacing, breakpoints, layers and motion.
- [x] Replace striped placeholders with local art-directed SVG scenes and centralise asset replacement.
- [ ] Alternate high- and low-energy homepage sections instead of decorating every component.
- [x] Finalise all product-card states and keep the catalogue grid aligned.
- [x] Shorten the mobile hero and formalise sticky-header, toolbar, drawer and mobile-action-bar layers.
- [x] Use one rare hero motion; use only feedback/spatial transitions elsewhere, with reduced-motion fallbacks.

## Functional audit

### Existing prototype functionality

- Mobile menu, session loader, search dialog, category/filter interactions, quick add and session cart are present.
- Quantity and removal controls work in the prototype cart.
- Reduced motion and several keyboard/focus foundations exist.

### Broken, fake or incomplete

- Most navigation destinations are anchors or missing pages.
- Search is limited to the demo card set and not URL-synchronised.
- Sort is visual only.
- Product cards do not lead to product details and variant validation is incomplete.
- No collection, product, cart-page, checkout, order, content, service, policy or staff routes exist.
- Checkout is intentionally disabled.
- Reel actions use a placeholder alert rather than tap-to-load content.
- No map-on-tap, enquiry workflow, offer lifecycle, cross-tab cart or undo exists.
- No staff catalogue/inventory/order workflow exists.
- Offline, route-error and meaningful loading states are missing.
- The shop header has previously appeared faded; critical visibility must never depend on JavaScript.

## Accessibility audit

- Preserve semantic headings, skip link, focus visibility, native dialogs and 44px targets.
- Add full keyboard search, filter labelling, colour-swatch names, focus trap/return and Escape handling.
- Verify all palette combinations at WCAG AA and test 200% zoom.
- Respect reduced motion, safe-area insets and screen-reader status announcements.
- Ensure errors are associated with fields and never communicated by colour alone.

## Performance audit

- Prefer server components for content and direct imports for client islands.
- Use local SVG placeholders with explicit dimensions to prevent layout shift.
- Avoid a motion library; CSS transform/opacity is sufficient.
- Keep lists paginated/load-more and avoid hydrating static sections.
- Record build route output and bundle information; browser Core Web Vitals require a production-like environment and cannot be claimed from source inspection.

## SEO audit

- Add per-route titles/descriptions, canonical-ready metadata, sitemap and robots.
- Demo mode must noindex the complete site.
- Add verified LocalBusiness, BreadcrumbList and demo-gated Product structured data.
- Keep search, cart, checkout, order and staff routes out of indexing.
- Do not add Review or FAQ structured data without visible, verified content.

## Priorities

### P0 — foundation and complete buying flow

- [x] Strict TypeScript Next.js scaffold and one design system.
- [x] Typed mock catalogue/inventory/cart/checkout/order/content/staff interfaces.
- [x] Responsive shared shell, navigation, demo notice and placeholder art.
- [x] Shop, collection, product, search, cart, checkout and order-status flows.
- [x] Accessibility foundations and mobile sticky-layer system.

### P1 — complete site and operations demo

- [x] Homepage, services, brand, offer, gift-box, guide and policy routes.
- [x] Enquiry forms, map/reel disclosure interactions and honest demo states.
- [x] Staff product, inventory and order flows with same-browser storefront updates.
- [x] Unit, end-to-end and automated accessibility tests.

### P2 — polish and verification

- [x] Automated visual/layout QA at all required widths.
- [ ] Contrast, keyboard, zoom and reduced-motion passes.
- [ ] SEO/structured-data review and performance measurement.
- [x] Final audit, shared-context update and truthful handoff.

