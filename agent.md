# AGENT.md — Project Knowledge Base (A to Z)
**Project:** luxury-mls  
**Path:** `D:\Real Estate MLS\luxury-mls`  
**Purpose:** Single source of truth for the overall website — everything that exists, everything that is being updated/planned, and all integration points.  
**Generated from:** Full project analysis of all source files (excluding node_modules, .next, .git).

---

## 1. PROJECT OVERVIEW

| Field | Value |
|-------|-------|
| Project name | `luxury-mls` |
| Display brand | **Aurelian Estates** |
| Version | 1.0.0 (initial release) |
| Type | Private Next.js application |
| Nature | Luxury real estate MLS demo / brochure site (frontend-first) |
| Data source | In-memory mock data (8 listings), with option to swap to live MLS feed |
| Deployment target | Vercel / Node server (Next.js) |
| Git | No `.git` directory present (version control not initialized in this copy) |
| README | No `README.md` exists |

**One-line summary:** A Next.js 15 App Router luxury real estate website that lets users browse, search, and filter high-end property listings, view detailed property pages with photo galleries and maps, and submit viewing inquiries — backed by mock MLS data with a live-feed toggle.

---

## 2. TECH STACK (A to Z)

| Layer | Technology | Version | Role |
|-------|-----------|---------|------|
| Framework | Next.js | 15.1.3 | App Router, server components by default, API routes |
| UI Library | React | 19.0.0 | Components (`"use client"` where interactivity needed) |
| Language | TypeScript | 5.x | Strict mode, path alias `@/*` → `./src/*` |
| Styling | Tailwind CSS | 3.4.17 | Utility-first CSS, custom theme (colors, fonts) |
| CSS Post-processing | PostCSS | 8.4.49 | tailwindcss + autoprefixer plugins |
| Animations | framer-motion | 11.15.0 | Layout, reveal, stagger, counter animations |
| Icons | lucide-react | 0.468.0 | Icon set used throughout UI |
| Fonts | next/font/google | — | Playfair Display (serif), Plus Jakarta Sans (sans) |
| Package manager | pnpm | — | `pnpm-lock.yaml` |
| Image optimization | next/image | — | Unsplash source images, remote pattern allowed |
| Server-only modules | server-only | 0.0.1 | Marks `mlsClient` as server-side only |
| Testing | — | — | **None** (no test framework, no test files) |
| Database / ORM | — | — | **None** (no Prisma, Drizzle, Mongoose, etc.) |
| Authentication | — | — | **None** (public site, no login/session) |
| Middleware | — | — | **None** (`middleware.ts` does not exist) |

---

## 3. CONFIGURATION FILES (ROOT)

### `package.json`
```json
{
  "name": "luxury-mls",
  "version": "1.0.0",
  "private": true,
  "scripts": { "dev": "next dev", "build": "next build", "start": "next start" },
  "dependencies": {
    "framer-motion": "^11.15.0",
    "lucide-react": "^0.468.0",
    "next": "15.1.3",
    "server-only": "^0.0.1",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.17",
    "typescript": "^5"
  }
}
```
Available scripts: `dev` (next dev), `build` (next build), `start` (next start).

### `next.config.ts`
- Allows images from `https://images.unsplash.com` (remote pattern for property photos).
- No other custom config (no rewrites, redirects, headers, experimental flags).

### `tailwind.config.ts`
- `content`: `./src/**/*.{ts,tsx}`
- Custom colors: `obsidian` (#0B0F17), `alabaster` (#FAF9F6), `gold` (#C5A059), `slate` (#64748B)
- Font families: `serif` (Playfair Display via CSS var `--font-display`), `sans` (Plus Jakarta Sans via CSS var `--font-sans`)
- No plugins.

### `tsconfig.json`
- `strict`: true, `noEmit`: true, `jsx`: preserve, `moduleResolution`: bundler
- Path alias: `@/*` → `./src/*`
- Includes `.next/types/**/*.ts`, excludes `node_modules`.

### `postcss.config.mjs`
- Plugins: `tailwindcss`, `autoprefixer`.

### `.env.local.example` (no `.env.local` committed)
| Variable | Example | Purpose |
|----------|---------|---------|
| `MLS_PROVIDER` | `mock` | `"mock"` uses local data; `"live"` swaps to real MLS feed |
| `MLS_API_URL` | `https://api.simplyrets.com/properties` | MLS feed endpoint (SimplyRETS / RESO / Bridge) |
| `MLS_API_USER` | `simplyrets` | Basic auth username |
| `MLS_API_KEY` | `simplyrets` | Basic auth password |

> No `DATABASE_URL`, `NEXTAUTH_SECRET`, or other secrets are configured.

---

## 4. FILE / FOLDER TREE (excluding node_modules, .next)

```
luxury-mls/
├── agent.md                                  <-- this file
├── package.json
├── pnpm-lock.yaml
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── .env.local.example
├── next-env.d.ts
├── tsconfig.tsbuildinfo
└── src/
    ├── app/
    │   ├── layout.tsx                        ← root layout + metadata + fonts + Navbar + Footer
    │   ├── globals.css                       ← Tailwind directives + base styles
    │   ├── page.tsx                          ← HOME page (hero, stats, featured, lifestyle, compliance)
    │   ├── listings/
    │   │   ├── page.tsx                      ← /listings (search + filters + grid)
    │   │   └── [id]/
    │   │       └── page.tsx                  ← /listings/[id] (detail, gallery, map, inquiry)
    │   └── api/
    │       └── mls/
    │           └── listings/
    │               └── route.ts              ← GET /api/mls/listings (filtered JSON)
    ├── components/
    │   ├── Navbar.tsx                        ← client nav (scroll blur, mobile menu)
    │   ├── Footer.tsx                        ← site footer (links, contact, IDX disclaimer)
    │   ├── HeroSection.tsx                   ← client hero (search form, reveal text)
    │   ├── PropertyCard.tsx                  ← client property card (+ usd() formatter)
    │   ├── ListingsGrid.tsx                  ← client listings grid (framer-motion popLayout)
    │   ├── SearchFilterBar.tsx               ← client filter bar (useTransition)
    │   ├── PropertyGallery.tsx               ← client gallery + lightbox (keyboard nav)
    │   ├── InquiryForm.tsx                   ← client viewing-request form (placeholder)
    │   └── MotionPrimitives.tsx              ← FadeUp, StaggerContainer, StaggerItem, GoldRevealText, AnimatedCounter
    ├── data/
    │   └── mockListings.ts                   ← 8 hardcoded luxury listings
    ├── lib/
    │   └── mlsClient.ts                      ← server MLS abstraction (mock + live toggle)
    └── types/
        └── property.ts                       ← MLSProperty, ListingFilters, PropertyType, ListingStatus, ListingAgent
```

---

## 5. PAGES & ROUTES (App Router)

All routes under `src/app/`. Server components by default; client components marked `"use client"`.

### 5.1 Root Layout — `src/app/layout.tsx`
- Wraps every page with `<html lang="en">`, `<body>`.
- Loads Google fonts: Playfair Display (`--font-display`), Plus Jakarta Sans (`--font-sans`).
- Metadata: title `"Aurelian Estates | Luxury MLS Listings"`, description `"Ultra-luxury residences across the US and Canada, synced live with the MLS."`
- Structure: `Navbar` → `<main>{children}</main>` → `Footer`.

### 5.2 Home — `src/app/page.tsx` (`/`)
**Server Component.**
Sections:
1. `HeroSection` — hero search.
2. `#market` — animated counters: `$2.4B+` active MLS volume, `1250+` exclusive listings, `100%` live IDX sync.
3. Signature estates — top 3 listings sorted by price-desc, each in `PropertyCard`.
4. `#lifestyle` — infinity-pool background image, CTA to `/listings?type=Luxury%20Villa`.
5. `#compliance` — three cards: Live IDX sync, RESO-standard data, Compliant attribution.

### 5.3 Listings Index — `src/app/listings/page.tsx` (`/listings`)
**Server Component.** Reads `searchParams` (Promise), builds `ListingFilters`, calls `getListings(filters)`.
- Renders `SearchFilterBar` inside `<Suspense fallback={null}>`.
- Renders `ListingsGrid`.
- Metadata: title `"Estates | Aurelian Estates"`.

### 5.4 Listing Detail — `src/app/listings/[id]/page.tsx` (`/listings/[id]`)
**Server Component.** Dynamic route. Calls `getListingById(id)`, returns `notFound()` if missing.
- `generateMetadata` sets dynamic title `"${p.title} | Aurelian Estates"`.
- UI: back link, `PropertyGallery`, status badge, price (`usd()`), specs grid (beds, baths, sqft, lot, year built), description, amenities list, OpenStreetMap embed iframe (neighborhood), IDX disclaimer text, `InquiryForm` in sticky aside, agent contact line.

### 5.5 API Route — `src/app/api/mls/listings/route.ts` (`GET /api/mls/listings`)
**Server-only API route.** Accepts query params: `q`, `type`, `minPrice`, `maxPrice`, `beds`, `baths`, `sort`.
- Delegates to `getListings(filters)`.
- Returns `NextResponse.json({ count, data })`.
- No POST/PUT/DELETE routes. No auth routes. No webhooks.

---

## 6. COMPONENTS (A to Z)

All under `src/components/`.

### 6.1 `Navbar.tsx` — `"use client"`
- Fixed header, scroll blur effect (`bg-obsidian/85 backdrop-blur-xl` when scrolled).
- Mobile menu via `framer-motion` `AnimatePresence` + `motion`.
- Links: Estates (`/listings`), Market (`/#market`), Lifestyle (`/#lifestyle`), IDX (`/#compliance`).
- CTA: "Private Consultation" → `/listings`.
- Brand: "Aurelian Estates" (gold accent on "Estates").

### 6.2 `Footer.tsx` — Server
- Brand name, description paragraph.
- Explore links: All estates, Luxury villas, Penthouses and condos.
- Contact: `concierge@aurelian-demo.com`, `+1 (800) 555-0100`.
- IDX disclaimer at bottom.

### 6.3 `HeroSection.tsx` — `"use client"`
- Background image (Unsplash), scale-in animation.
- `GoldRevealText` headline: "Residences of rare distinction." (line 2 in gold).
- Search form: location input, property type select, max price select, search button.
- On submit: `router.push(`/listings?...`)` with query params.

### 6.4 `PropertyCard.tsx` — `"use client"`
- Exports `usd(n)` currency formatter.
- Photo carousel with left/right arrow buttons, status badge, dots indicator.
- Price, beds/baths/sqft, link to `/listings/${id}`.
- `motion.article` with layout animation (mount/exit).

### 6.5 `ListingsGrid.tsx` — `"use client"`
- Grid (`sm:2 cols`, `lg:3 cols`).
- `AnimatePresence mode="popLayout"` for filter transitions.
- Empty state: "No estates match these filters".

### 6.6 `SearchFilterBar.tsx` — `"use client"`
- Uses `usePathname`, `useSearchParams`, `useTransition` (Next.js 15).
- Type pills (All, Luxury Villa, Single Family, Condo, Townhouse).
- Location input (Enter/blur triggers filter).
- Max price, beds (2–6+), baths (2–5+), sort dropdowns.
- Live count text: "{count} estate(s) available" (fades to 50% while pending).

### 6.7 `PropertyGallery.tsx` — `"use client"`
- Tile grid: main photo (col-span-4 row-span-2 on desktop) + 4 smaller tiles, "All photos" badge on 5th.
- Lightbox modal (`bg-obsidian/95 backdrop-blur-md`), prev/next arrows, Escape key, keyboard arrows, click-outside to close.
- Counter: "X / Y".

### 6.8 `InquiryForm.tsx` — `"use client"`
- Fields: name, email, phone (optional), date, time slot (5 options), message.
- Submit handler: `// Replace with a POST to your CRM / lead endpoint.` → sets `sent = true`.
- Success state: `CheckCircle2` animation, confirmation text with agent name, property title, date, slot, first name.

### 6.9 `MotionPrimitives.tsx` — `"use client"`
- `FadeUp` — fade + slide up on scroll (intersection observer, `once: true`).
- `StaggerContainer` / `StaggerItem` — staggered reveal children.
- `GoldRevealText` — line-by-line headline reveal, one line can be gold.
- `AnimatedCounter` — counts 0 → target on scroll view, respects `prefers-reduced-motion`.

---

## 7. DATA LAYER

### 7.1 `src/types/property.ts`
```ts
export type PropertyType = "Luxury Villa" | "Single Family" | "Condo" | "Townhouse";
export type ListingStatus = "Active" | "Pending" | "New Listing" | "Exclusive";

export interface ListingAgent { name, brokerage, phone, email }

export interface MLSProperty {
  id, title, price, address, city, state, postalCode, country ("US"|"CA"),
  bedrooms, bathrooms, sqft, lotSize, yearBuilt,
  propertyType, status, photos[], description, features[],
  listingAgent: ListingAgent, listedDate, latitude, longitude
}

export interface ListingFilters {
  q?, type?, minPrice?, maxPrice?, beds?, baths?,
  sort?: "newest" | "price-asc" | "price-desc" | "sqft-desc"
}
```

### 7.2 `src/data/mockListings.ts`
- 8 hardcoded luxury listings (IDs: bh-001, mb-002, au-003, ny-004, wv-005, au-006, mi-007, wv-008).
- Locations: Beverly Hills CA, Miami Beach FL, Austin TX, Manhattan NY, West Vancouver BC, Miami FL.
- Price range: $850,000 – $8,900,000.
- Property types: Luxury Villa, Single Family, Condo, Townhouse.
- Statuses: Active, Pending, New Listing, Exclusive.
- `listedDate` values range from 2026-09-30 to 2026-11-28 (data authored late 2026).
- Each listing has agent (name, brokerage, phone, generated email), photos (Unsplash URLs), features, coordinates.

### 7.3 `src/lib/mlsClient.ts` — Server-only (`import "server-only"`)
- `isLive()` → checks `process.env.MLS_PROVIDER === "live"`.
- `fetchLiveListings()` — fetches `MLS_API_URL` with Basic auth (`MLS_API_USER`:`MLS_API_KEY`), revalidate 300s. **TODO:** map RESO field names to `MLSProperty` (line 19).
- `loadAll()` — tries live if enabled, falls back to `mockListings`.
- `getListings(filters)` — applies text search (city/state/postalCode/address/title), type, price range, beds, baths, sort.
- `getListingById(id)` — returns single property or null.

---

## 8. API ENDPOINTS

| Endpoint | Method | File | Params | Response |
|----------|--------|------|--------|----------|
| `/api/mls/listings` | GET | `src/app/api/mls/listings/route.ts` | `q`, `type`, `minPrice`, `maxPrice`, `beds`, `baths`, `sort` | `{ count: number, data: MLSProperty[] }` |

- No POST/PUT/DELETE.
- No authentication middleware on API.
- No webhook endpoints.

---

## 9. STYLING & DESIGN SYSTEM

### Colors (Tailwind custom)
| Name | Hex | Usage |
|------|-----|-------|
| obsidian | `#0B0F17` | Backgrounds, text, navbar blur |
| alabaster | `#FAF9F6` | Page backgrounds, form inputs |
| gold | `#C5A059` | Accents, badges, focus rings, selection |
| slate | `#64748B` | Muted text |

### Fonts
- `serif` — Playfair Display (headings, titles, counter labels).
- `sans` — Plus Jakarta Sans (body, UI text).

### globals.css (`src/app/globals.css`)
- `@tailwind base/components/utilities`
- `html { scroll-behavior: smooth; }`
- `body { background: #FAF9F6; color: #0B0F17; }`
- `:focus-visible { outline: 2px solid #C5A059; outline-offset: 3px; }`
- `::selection { background: #C5A059; color: #0B0F17; }`
- Reduced motion: `animation-duration: .01ms`, `transition-duration: .01ms` for `prefers-reduced-motion: reduce`.

---

## 10. KEY FEATURES

| Feature | Implementation | Files |
|---------|---------------|-------|
| Browse listings | Server component + `getListings` | `src/app/listings/page.tsx`, `src/lib/mlsClient.ts` |
| Search & filters | Query-string filters, `useTransition` | `src/app/listings/page.tsx`, `src/components/SearchFilterBar.tsx` |
| Property detail | Dynamic `[id]` route, specs, gallery, map | `src/app/listings/[id]/page.tsx` |
| Photo gallery | Tile grid + lightbox modal | `src/components/PropertyGallery.tsx` |
| Hero search | Client form → redirect to `/listings` | `src/components/HeroSection.tsx` |
| Inquiry / viewing request | Client form, success state (no backend) | `src/components/InquiryForm.tsx` |
| Animated counters | framer-motion `useInView` | `src/components/MotionPrimitives.tsx` |
| Stagger/reveal animations | framer-motion variants | `src/components/MotionPrimitives.tsx`, `ListingsGrid.tsx` |
| IDX compliance | Compliance section + per-listing disclaimer | `src/app/page.tsx`, `src/app/listings/[id]/page.tsx`, `src/components/Footer.tsx` |
| Live MLS feed option | `MLS_PROVIDER=live` toggle | `src/lib/mlsClient.ts`, `.env.local.example` |

---

## 11. WHAT IS MISSING / NOT IMPLEMENTED

| Area | Status | Notes |
|------|--------|-------|
| Database | None | No Prisma/Drizzle/Mongoose. Data is in-memory mock. |
| Authentication | None | No NextAuth/Clerk/custom auth. Site is fully public. |
| Middleware | None | No `middleware.ts` (no auth guards, redirects, rewrites). |
| API routes (mutations) | None | Only `GET /api/mls/listings`. No POST/PUT/DELETE. |
| Inquiry form backend | Placeholder | `InquiryForm.tsx` line 17: "Replace with a POST to your CRM / lead endpoint." |
| Live MLS mapping | TODO | `mlsClient.ts` line 19: map RESO payload to `MLSProperty`. |
| Tests | None | No test framework, no test files. |
| README | None | No `README.md` at root. |
| `.env.local` | Not committed | Only `.env.local.example` exists. |
| Git | Not initialized | No `.git` directory in this copy. |

---

## 12. UPDATES / CHANGES IN PROGRESS (A to Z)

These are the known in-flight / planned updates based on code comments and architecture:

1. **Live MLS feed integration** (`src/lib/mlsClient.ts:12-21`) — `fetchLiveListings()` is stubbed; `TODO` at line 19 to map RESO/SimplyRETS/Bridge payload to `MLSProperty`. Setting `MLS_PROVIDER=live` + `MLS_API_*` vars will activate it once mapped.
2. **Inquiry form backend integration** (`src/components/InquiryForm.tsx:17`) — Currently a front-end-only placeholder. Needs a POST to a CRM/lead endpoint.
3. **Database layer** — No ORM/DB exists yet; if persistence (saved searches, user accounts, agent dashboard) is added, Prisma/Drizzle + `DATABASE_URL` would be needed.
4. **Authentication** — Not present; if private consultation booking or agent portals are added, NextAuth/Clerk + `middleware.ts` would be required.
5. **Additional API routes** — Currently only GET listings. Future: inquiry submission API, favorite/saved properties, agent contact API.
6. **Tests** — No test suite exists; adding Vitest/Jest + React Testing Library or Playwright is a likely future update.
7. **README documentation** — No `README.md`; adding project docs, setup instructions, and env var guide is pending.
8. **Git initialization** — No `.git`; initializing version control and committing `agent.md` + source is pending.

---

## 13. ENVIRONMENT VARIABLES SUMMARY

| Variable | Required? | Default / Example | Purpose |
|----------|-----------|-------------------|---------|
| `MLS_PROVIDER` | No | `mock` | `mock` = local data; `live` = real MLS feed |
| `MLS_API_URL` | Only if live | `https://api.simplyrets.com/properties` | MLS feed endpoint |
| `MLS_API_USER` | Only if live | `simplyrets` | Basic auth username |
| `MLS_API_KEY` | Only if live | `simplyrets` | Basic auth password |

> Copy `.env.local.example` to `.env.local` and fill in real values to enable live MLS.

---

## 14. RUNNING THE PROJECT

```bash
# Install dependencies
pnpm install

# Copy env example (optional, for live MLS)
cp .env.local.example .env.local
# Edit .env.local if switching to MLS_PROVIDER=live

# Development server
pnpm dev        # http://localhost:3000

# Production build
pnpm build

# Start production server
pnpm start
```

---

## 15. QUICK REFERENCE — MOST IMPORTANT FILES

| File | Why it matters |
|------|---------------|
| `src/lib/mlsClient.ts` | Data source switch (mock ↔ live). **TODO:** RESO mapping. |
| `src/data/mockListings.ts` | 8 demo listings — the entire current dataset. |
| `src/types/property.ts` | `MLSProperty` + `ListingFilters` types — single source of truth for data shape. |
| `src/app/api/mls/listings/route.ts` | Only API endpoint. Filtered JSON output. |
| `src/components/InquiryForm.tsx` | Lead form — placeholder, needs CRM POST. |
| `src/app/layout.tsx` | Root layout, metadata, fonts, Navbar + Footer. |
| `tailwind.config.ts` | Design tokens (obsidian, alabaster, gold, slate; serif/sans fonts). |

---

## 16. END OF AGENT.md

This file is the single consolidated knowledge base for the `luxury-mls` project. Update it whenever new pages, components, API routes, env vars, or integrations are added.
