# Nodda Paws asset replacement manifest

Current pictures are drawings from `src/components/PlaceholderArt.tsx`, chosen by `scene`. They
appear only in demo mode, marked "placeholder". With demo mode off the slot renders nothing, so
real photographs must be added before launch. Each slot is one component use to replace.

| Scene / slot | Where | Ratio | Minimum real size | Real asset requirement |
|---|---|---:|---:|---|
| `noddy` | Home hero, About | 1:1, 4:3 | 1600×1600 | Approved Noddy portrait; never redraw Noddy or the logo |
| product (by category) | Cards, product page, bag | 4:5 | 1200×1500 | Consistent packshot, front view |
| product `detail` view | Product page | 4:5 | 1200×1500 | Detail, scale or approved on-pet view |
| `grooming` | Home, Grooming | 4:3 | 1600×1200 | Real grooming moment, permission confirmed |
| `boarding` | Boarding | 4:3 | 1600×1200 | Real space where pets stay, if offered |
| `daycare` | Day care | 4:3 | 1600×1200 | Real daytime care, if offered |
| `community` | Home, Gift box | 4:3, 4:5 | 1600×1200 | Donation drive photograph; gift box when real |
| Logo | Header (`LOGO` circle) | 1:1 | 512×512 | Original client file, unchanged |
| Reels | `siteConfig.reels` | 9:16 | n/a | Public reel links and captions; they load only on tap |

## Delivery rules

- Provide original files or high-quality exports with usage permission.
- Keep product lighting, crop and background consistent.
- Supply useful alt-text facts with each asset.
- Do not use stock or AI-generated pets to represent Nodda Paws.
- Instagram media remains tap-to-load and is not re-hosted without supplied originals and permission.
