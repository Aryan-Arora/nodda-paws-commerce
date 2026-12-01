# Nodda Paws front-end demo

Next.js (App Router), TypeScript, one CSS file. There is no backend: products, orders and stock
live in this browser.

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000.

## Settings (`.env.example`)

| Variable | Effect |
|---|---|
| `NEXT_PUBLIC_DEMO_MODE` | Default on: demo products, checkout, staff area, placeholders, noindex. `false` shows only verified facts and honest "not open yet" states. |
| `NEXT_PUBLIC_HEADLINE_STYLE` | `paytone` (default) or `fraunces`. The footer also has a demo switch. |
| `NEXT_PUBLIC_SITE_URL` | Set at launch to turn on canonical links and the sitemap. |

## Checks

| Command | What it does |
|---|---|
| `npm run lint` / `npm run typecheck` | Static checks |
| `npm test` | Unit tests for cart, orders, stock, validation, filters, offers, CSV |
| `npm run test:e2e` | Builds, then browser tests on desktop and phone sizes |
| `npm run test:e2e:demo-off` | Builds with demo mode off and checks nothing invented shows. Run `npm run build` afterwards |
| `node scripts/measure.mjs <url>` | Local script weight, LCP and layout shift for a running build |
| `npm run format` | Prettier |

## Where things are

- `src/lib/` rules with no UI: cart, orders and stock, validation, filters, offers.
- `src/lib/store/` browser storage. Replace this with real services when there is a backend.
- `src/components/`, `src/app/` screens.
- `ASSETS.md` the pictures still needed.
