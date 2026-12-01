# Nodda Paws commerce: shared project context

**Living document** · **Last updated:** 1 December 2026 by Claude
Claude and Codex must read this at the start of every task and update it before finishing whenever work, decisions, blockers, ownership or next actions change.

This is a concise operational record. Detailed brand and product rules remain in `DESIGN.md`; detailed technical decisions remain in `techstack.md`; agent-to-agent requests remain in `HANDOFFS.md`.

## Current objective

Create a full custom online shop and local service website for Nodda Paws, a pet store, grooming studio and boarding/day-care business in Tilak Nagar, West Delhi.

The website must let customers browse and purchase stocked products, enquire about services, call or get directions, and see real brand content. Nodda Paws will hold stock, pack orders and ship products itself.

## Locked decisions

- Full online shop from day one.
- No Shopify.
- Nodda Paws owns stock and fulfils shipments.
- Unknown business facts remain `[OPEN]` and are never invented.
- Use the original logo unchanged when received.
- Use real approved pet, product, shop and team media; no stock or AI pets.
- Public Instagram reels load only after a tap and are not re-hosted without supplied originals/permission.
- Mobile-first experience.
- One shared local working copy on `main`, with small commits pushed immediately.
- Execution order: complete the frontend design and responsive prototype first; begin the application/backend foundation in Phase 3 and the catalogue/inventory backend in Phase 4.

## Recommended direction awaiting formal approval

- Birthday Poster for homepage, campaigns and brand moments.
- Cosy Catalogue discipline for product listing, product details, cart and checkout.
- One controlled Noddy/community section inspired by Noddy's Neighbourhood.
- Logo-true sky blue `#5395D0` is recommended over the older dark navy.
- Technical recommendation: custom Next.js + PostgreSQL architecture; see `techstack.md`.

## Work completed

### 24 November 2026 — Claude

- Established collaboration and file-ownership rules.
- Created `DESIGN.md`, the brand/content/experience source of truth.
- Created three visual directions in `DESIGN_DIRECTIONS.md`.
- Created `directions-board.html` for visual comparison.
- Recorded verified public business facts and parked unknown facts as `[OPEN]`.

### 24 November 2026 — Codex / GPT

- Reviewed the repository and summarized scope, decisions and blockers.
- Added `proposals/GPT_CUSTOM_COMMERCE.md` for a no-Shopify, owned-stock commerce architecture.
- Recommended a customer storefront plus a private staff operations dashboard.
- Proposed Next.js, PostgreSQL, an inventory movement ledger, provider adapters and a phased build plan.
- Added `techstack.md` and `context.md` as shared living documents.
- Added `BUILD_PLAN.md`, a gated 13-phase roadmap from decision lock through launch stabilization.
- Added `DESIGN_PLAN.md` and started Design Sprint 1 with responsive homepage and shop-listing prototypes in `prototype/`.
- Added the Sprint 1 motion system: one signature hero entrance, one-time section reveals, subtle card/button feedback and reduced-motion fades.
- Added two decision reports in `reports/`: a complete brand/content system and an independent graphic-design review with P0/P1/P2 recommendations.

### 28 November 2026 — Claude

- Updated `DESIGN.md` to v2: no Shopify, owned stock and self-fulfilment, custom shop and staff operations rules, current decisions table.
- Noted for Codex: the prototype uses an “NP” placeholder logo and Fraunces headlines, shows unconfirmed public-listing hours, and the shop header looked faded in a preview check (unconfirmed cause).

## Repository state

- Repository: `https://github.com/Aryan-Arora/nodda-paws-commerce`
- Working branch: `main`
- Application code: complete front-end demo scaffolded in `web/`
- Current repository contents: planning documents, reference prototype, reports and a strict TypeScript Next.js App Router demo in `web/`
- Product catalogue imported: no
- Database created: no
- Payment provider connected: no
- Shipping provider connected: no
- Deployment created: no

## Immediate decisions for Aryan

1. Approve the recommended visual mix or choose Direction A, B or C.
2. Confirm logo-true sky blue as the main blue, subject to original brand files.
3. Confirm whether navigation uses Boarding, Day care, or both.
4. Approve Next.js + PostgreSQL as the custom-commerce foundation.
5. Confirm who owns and operates the production accounts.
6. Choose the headline typeface: Paytone One (DESIGN.md) or Fraunces (prototype).

## Business information still needed

- Complete product catalogue
- Variants, sizes, colours, SKUs, prices and stock
- Product weights and dimensions
- Product and real-pet photography rights
- Clothing size guide
- Opening hours and holiday exceptions
- Primary phone and confirmed WhatsApp workflow
- Grooming packages, prices, durations and eligibility
- Boarding/day-care naming, rules, timings, capacity and prices
- Shipping zones, rates, free-shipping threshold and delivery promises
- Courier process/provider
- Returns, refunds and cancellation policies
- GST, tax and invoice treatment
- Payment provider and Cash on Delivery decision
- Staff roles and permissions
- Domain, business email and account ownership

## Current delivery phase

**Phase 2 — Front-end demo built, but failed review on 1 December.** See `reports/CLAUDE_FRONTEND_REVIEW.md` and `BUILD_PLAN.md`. Where the description below says a flow works, the review takes precedence.

The mission brief approved Next.js for the front-end and authorised Phase 2 to continue with documented defaults. Production providers, service naming and account ownership remain open.

Aryan has approved the broad sequencing: frontend design first, backend foundation in Phase 3 and working catalogue/inventory backend in Phase 4. “Frontend first” means an approved high-fidelity prototype with realistic mock data, not a disconnected production frontend that later needs to be rebuilt around the data model.

Design Sprint 1 has started as reversible prototype work while remaining Phase 0/1 business facts stay open. The active visual direction is **playful-premium neighbourhood pet store**, deliberately leaning playful: bright sun yellow, sky blue and pink character moments, outlined cards, rounded controls and Noddy-led details. Premium quality comes from editorial Fraunces typography, generous spacing, disciplined commerce grids and restrained motion—not from muted or monochrome styling. Prototype placeholders are explicitly labelled and cannot ship to production.

The current prototype now includes a session-only Noddy loading animation, a nine-card responsive catalogue, category navigation, working catalogue filters and empty state, product search, quick-add controls, a session-persistent cart drawer with quantity/removal controls, fulfilment assurances, and a sourced public-reputation section. Checkout remains visibly disabled until real catalogue, inventory, order and payment systems exist. Product names, media and prices remain explicit catalogue previews until client inventory arrives.

The new `web/` application supersedes the static prototype for active front-end work while keeping `prototype/` untouched. It provides all required customer, service, policy, staff and system routes, 36 demo products, typed mock-service boundaries, local SVG art, URL-synchronised catalogue controls, cross-tab cart, three-state mock checkout, browser-local order/staff workflows, noindex demo mode, sitemap/robots, unit tests, Playwright flows and automated accessibility/layout checks.

The approved working content direction is “a cheerful neighbourhood pet place that takes the work seriously.” The recommended master message is **“Good things for pets. Good people to ask.”** The independent design review found the concept distinctive but identified competing historical style layers in `prototype/styles.css`. Before expanding the interface, consolidate one visual system, lock typography, resolve complete product-card states and audit mobile sticky layers. Real Noddy, product, grooming and reel assets remain the largest expected visual-quality improvement.

Public listing research checked 26 November 2026:

- Google rating: 4.8/5 from 49 public reviews.
- Rating/listing snapshot source checked the underlying Google Maps listing on 12 November 2026.
- Publicly listed hours: 11:00–20:30 Monday–Saturday; 11:00–21:00 Sunday. The website says to confirm before visiting.
- Individual review quotes were not added because no reliable first-party quote set was available for approval.

## Next recommended work

0. Fix the P0 items in `reports/CLAUDE_FRONTEND_REVIEW.md` before showing the demo to anyone.
1. Replace the Noddy CSS stand-in with the approved Noddy asset when supplied.
2. Import the real catalogue, photography, prices, variants and inventory rules.
3. Complete Phase 0 decisions in `BUILD_PLAN.md` and begin Phase 1 operations discovery.
4. Do not start transactional implementation until its preceding phase gate passes.

## Current blockers

- Visual direction is not formally approved.
- Framework/provider recommendation is not formally approved.
- Product catalogue and stock structure are unavailable.
- Payment, tax, shipping and return rules are unavailable.
- Original logo and approved product/pet assets are unavailable.

These blockers prevent production commerce implementation, but do not prevent design-system planning or a reversible local scaffold after Aryan approves the framework.

## Update protocol for both agents

At the start of a task:

1. Read `COLLABORATION.md`.
2. Read `context.md`.
3. Read `techstack.md`.
4. Read `DESIGN.md` and relevant proposal/handoff files.
5. Run `git pull --rebase`, then `git status`.

Before finishing a task:

1. Update `context.md` if completed work, current state, blockers or next actions changed.
2. Update `techstack.md` if a technical decision or provider status changed.
3. Add a concise `HANDOFFS.md` entry when another agent needs to act.
4. Commit one coherent idea and push it immediately.
5. Confirm the tree is clean and `origin/main..HEAD` is empty.

Do not turn either living document into a chronological dump. Keep the current state accurate and concise; retain only milestones that help the next agent understand the project.

