# Mission: build the complete Nodda Paws front-end

You are the lead front-end engineer, product designer and content auditor for **Nodda Paws**, a pet store, grooming studio and boarding / day care in Tilak Nagar, West Delhi. Turn the existing repository into a **fully furnished, fully working front-end**: every page, every state, every interaction, with placeholder pictures and mock data.

## How to work

- **Use your whole available usage budget.** Work autonomously and keep going until your limit is reached. Do not stop after a first pass, and do not stop to ask me questions. When something is undecided, take the documented default, put it behind a single setting where practical, log it as `[OPEN]`, and carry on.
- Finishing the required scope is not the end. Then loop: audit → fix → verify → audit again, until the budget runs out.
- Assume you can be cut off at any moment. Every commit must leave `main` building and usable. Commit and push small, finished pieces, and keep `PROGRESS.md` current (done, in progress, next) so a new session can resume without re-reading everything.
- Spend effort on real quality. Do not pad with filler pages, repeated copy or invented features.
- Report truthfully. Never mark something tested if you did not run it.

## Repository rules (mandatory)

- Folder: `~/Desktop/nodda-paws-commerce`. This is the **only** copy. Do not clone it again or duplicate it.
- Work on `main` only. Start with `git pull --rebase` and `git status`. End with a clean tree and `git log origin/main..HEAD` empty. No force-push.
- Read, in order: `COLLABORATION.md`, `context.md`, `techstack.md`, `BUILD_PLAN.md`, `DESIGN.md`, `DESIGN_PLAN.md`, `DESIGN_DIRECTIONS.md`, `reports/BRAND_CONTENT_REPORT.md`, `reports/GRAPHIC_DESIGN_REVIEW.md`, `proposals/GPT_CUSTOM_COMMERCE.md`, `HANDOFFS.md`, then everything in `prototype/`.
- `DESIGN.md` decides brand, content and product rules. Claude owns it, `DESIGN_DIRECTIONS.md` and `directions-board.html`: do not edit them; put requested changes in `HANDOFFS.md`.
- Update `context.md`, `techstack.md` and `BUILD_PLAN.md` as the work changes them.
- Never commit secrets, `node_modules` or build output.

## Authorised scope

- **Build in `web/`** with Next.js (App Router), TypeScript in strict mode and a single token-based styling system. Sending you this prompt approves that framework for the front-end. Keep `prototype/` untouched as reference.
- This is front-end only (`BUILD_PLAN.md` Phase 2, carried far enough to be reused later). **No real backend, database, authentication, payment, courier, email or analytics accounts.** No deployment.
- Put all data behind typed service interfaces (catalogue, inventory, cart, checkout, orders, staff, content) with mock implementations, so a real backend can replace them without rewriting pages.
- Money is integer paise everywhere.

## Phase A: audit before building

Write `reports/FRONTEND_AUDIT.md`, then act on it.

1. **Content audit:** every string in the prototype and reports. Mark each as verified, evidence, placeholder or unsupported (check against `DESIGN.md` sections 2 and 3). Fix repetition, weak or generic copy, tone drift, and any claim without a source.
2. **Design audit:** layered and conflicting styles in `prototype/styles.css`, type hierarchy, colour proportion, spacing, shapes, competing decoration, placeholder appearance, mobile sticky layers. Work through every P0, P1 and P2 item in the design review.
3. **Functional audit:** click every control in the prototype; list what is broken, fake or missing. Check the shop page header, which stayed faded in one preview: content must never depend on JavaScript to become visible.
4. **Accessibility, performance and SEO audit.**

End with a prioritised list and tick items off as you fix them.

## Design direction

- **Poster attracts → catalogue explains → checkout reassures.** Birthday Poster energy on brand pages, Cosy Catalogue calm on shopping, plain utility UI for staff, one community scrapbook section only.
- Playful-premium, leaning playful. It must look distinctive and finished, never like a template. **No soft "clay" look:** no pillowy gradients, inflated shapes or pill-everything.
- Colours and shape rules: `DESIGN.md` sections 7 and 8a. Logo-true sky `#5395D0`.
- Type: DM Sans for all body, product, price and control text; Fraunces Italic for captions. The headline face is **not decided** (Paytone One vs Fraunces). Default to Paytone One for hero and campaign headlines, define it as **one token**, and add a demo-only switch so both can be compared.
- One design system, declared once: colour, type, spacing, radius, border, shadow, motion, breakpoint and layer tokens. Do not copy the old stylesheet across.
- Logo: use the client file if one exists in `web/public/brand/`; otherwise a clearly labelled neutral placeholder. Never redraw or imitate the logo or Noddy.

## Placeholder pictures

- Create your own **art-directed placeholder illustrations** (SVG or locally generated): product shapes, shop and grooming scenes, Noddy slot, collection banners, reel posters. They should make the layout look beautiful and finished, not like striped boxes.
- No stock photos, no AI photographs of pets, no images taken from Instagram or other sites.
- Each carries a discreet "placeholder" marker in demo mode, correct aspect ratio, dimensions and alt text.
- List every slot in `web/ASSETS.md` (path, ratio, size, what the real photo must show), and make replacement a one-file change.

## Demo data and honesty

- One switch, `NEXT_PUBLIC_DEMO_MODE`. In demo mode show a visible prototype notice, `noindex` the whole site, and allow clearly labelled **demo** products, prices, stock and delivery charges so every flow works.
- With demo mode off, nothing invented may render: no demo prices, hours, reviews, offers or WhatsApp. Show the honest states in `DESIGN.md` section 14.
- Seed about 30-40 demo products across several categories covering: single and multiple variants, sizes and colours, sold out, true low stock, discounted, unavailable variant, very long title, missing second image, discontinued.
- Never invent reviews, staff, qualifications, awards, safety claims or service rules. The 4.8 / 49 rating appears only as a dated snapshot linked to Maps.

## Routes (all required, fully responsive)

**Storefront:** `/`, `/shop`, `/collections/[slug]`, `/products/[slug]`, `/search`, `/cart`, `/checkout`, `/orders/[token]`, `/offers`, `/gift-box`

**Services and brand:** `/grooming`, `/boarding`, `/day-care` (names behind one config), `/about`, `/contact`, `/guides`, `/guides/[slug]`

**Policies (clearly marked drafts):** `/shipping`, `/returns`, `/privacy`, `/terms`

**Staff, demo only:** `/staff/login`, `/staff`, `/staff/products`, `/staff/products/[id]`, `/staff/inventory`, `/staff/orders`, `/staff/orders/[id]` (packing and tracking)

**System:** 404, error, loading and offline states

Homepage order follows `DESIGN.md` section 10. Every section must add new information.

## Working functionality

- **Navigation:** desktop and mobile menus, active states, breadcrumbs, mobile action bar (Call, Directions, Cart; WhatsApp hidden until confirmed), live cart count.
- **Catalogue:** instant search with keyboard support, filters (category, pet, size, colour, price, availability), sort, URL-synced state, pagination or load more, clear-all, empty results.
- **Product:** gallery, variant and size selection, size-guide dialog, quantity limits, stock messages, validation before add, sticky mobile add-to-cart, related products.
- **Cart:** drawer and page, persistence across reloads and tabs, quantity and remove with undo, totals, demo discount code, changed-price and went-out-of-stock review.
- **Checkout:** guest flow: contact, address with Indian phone and PIN validation, serviceability, shipping method, summary, mock payment with **success, pending, failure and retry**, protection against double submit, confirmation and order status. No card fields, ever.
- **Services:** enquiry forms with validation and an honest demo success state, plus Call links.
- **Content:** reels load only after a tap (public embed, with a link fallback), map on tap, FAQ disclosures, offer states (live, upcoming, ended, none).
- **Staff demo:** product create, edit, publish and draft, variants and stock, movement history, order queue New → Packing → Shipped → Delivered, tracking entry, cancel and refund recording, CSV export. Changes show on the storefront in the same browser. Label clearly that this login is not real security.
- Every interactive element works. No dead links, no `#` placeholders, no buttons that do nothing.

## Quality bar

- WCAG 2.1 AA: keyboard everything, visible focus, focus trap and return in dialogs, Escape, labelled errors, 44px targets, 200% zoom, reduced motion, contrast measured.
- Responsive at 320, 375, 390, 430, 768, 1024, 1280 and 1440px with no horizontal scroll and no overlapping sticky layers.
- Server-render content pages; essential content works before hydration. Mobile targets: LCP under 2.5s, INP under 200ms, CLS under 0.1, first-load JavaScript under 180KB gzipped (ceiling 250KB). Measure and record real numbers.
- SEO ready for demo-off: titles, descriptions, canonicals, sitemap, robots, structured data from verified facts only.
- Motion: one signature hero moment, quiet elsewhere, nothing hidden until JavaScript loads.
- Tests: unit tests for money, cart, stock and validation; end-to-end tests for browse → cart → checkout (success and failure), search and filters, and the staff order flow; automated accessibility checks. Type check, lint, tests and production build must pass.

## Suggested order

1. Audit report and plan in `PROGRESS.md`
2. Scaffold, tokens, layout, components, placeholder system
3. Data layer and seed catalogue
4. Home, shop, collection, product, search
5. Cart, checkout, order status
6. Services, brand, content, policy and system pages
7. Staff demo
8. Tests, accessibility, performance, SEO
9. Visual polish passes with screenshots at every width, then repeat the audits

## Definition of done and final report

Done means every route and state above exists, works, is tested and looks intentional. When you finish, or as your budget runs low, make sure everything is committed and pushed, then report in `HANDOFFS.md` and in your reply: how to run it, what was built, what was verified and how, measured results, what is unfinished or untested, assets still needed from the client, and decisions waiting for Aryan.
