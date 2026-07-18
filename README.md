# Wanderlust Explorer 🧭

A multi-page **Next.js (App Router) + TypeScript + Tailwind** app for discovering,
searching, and saving curated travel experiences — built for the Wanderlust Labs
MVP brief. Search and filters live in the URL, so a view like
`/experiences?search=sailing&category=Adventure&destination=Croatia` is fully
shareable and pre-fills the inputs on load.

## Features

- **5 pages, client-side navigation** (no full reloads between routes):
  - `/` — Home with a hero and CTA into the explorer
  - `/experiences` — Explorer: 100 experience cards with search + filters
  - `/experiences/[id]` — Detail: full info for one experience, looked up by id
  - `/favorites` — Favorites: only the experiences you've hearted
  - `/profile` — Profile: mock user + a saved-favorites summary
- **URL-driven search & filters** using `useSearchParams` + `usePathname`. Filters
  are reflected in the URL and stack independently:
  - **Search** — case-insensitive regex match against the title (`/term/i`)
  - **Category** — one of Adventure · Culture · Food · Wellness · Nature
  - **Destination** — matches city *or* country
- **Favorites** — a heart toggle on every card. Favorites are held in a single
  `useState` at the top of the tree (`FavoritesProvider`) and passed down as props.
- **"No results found"** empty state when filters match nothing.
- **Responsive** layout (mobile + desktop) and an active-link Navbar on every page
  (via `usePathname`).

## Tech & architecture

| Concern | Approach |
| --- | --- |
| Data | 100 experiences generated into `src/data/experiences.ts` |
| Types | `Experience` interface in `src/types/experience.ts`, used throughout |
| Filtering logic | Pure helpers in `src/lib/filters.ts` |
| URL state | Custom hook `src/hooks/useFilters.ts` (reads/writes query params) |
| Favorites state | `src/context/FavoritesContext.tsx` — `useState` + context, no external lib |
| Components | `Navbar`, `SearchBar`, `FilterBar`, `ExperienceCard`, `ExperienceGrid`, `HeartButton` |
| Effects | `useEffect` syncs the document title on the Explorer and Detail pages, and debounces the search input |

> No external state-management library is used — all state is React's built-in
> `useState` / `useContext`, passed via props or custom hooks. Favorites are kept
> in component state only (persistence across refresh is intentionally out of scope).

## Getting started

```bash
npm install
npm run dev
# open http://localhost:3000
```

Build for production:

```bash
npm run build && npm run start
```

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx                 # FavoritesProvider + Navbar shell
│  ├─ page.tsx                   # Home (hero + CTA)
│  ├─ experiences/page.tsx       # Explorer (Suspense + client)
│  ├─ experiences/[id]/page.tsx  # Detail (server lookup by id)
│  ├─ favorites/page.tsx         # Favorites list
│  └─ profile/page.tsx           # Mock profile + favorites summary
├─ components/                   # Navbar, SearchBar, FilterBar, cards, grid…
├─ context/FavoritesContext.tsx  # top-level favorites useState
├─ hooks/useFilters.ts           # URL-driven filter logic
├─ lib/filters.ts                # regex/category/destination matchers
├─ data/experiences.ts           # 100 generated experiences
└─ types/experience.ts           # Experience interface + Category union
```

## Design References

Before building, I looked at a few clean discovery UIs with cards, a prominent
search bar, and a top filter bar to guide the layout, spacing, and card design:

1. **Airbnb — Experiences** ([airbnb.com/experiences](https://www.airbnb.com/s/experiences)) —
   card grid with image, category, rating, and price; a heart-to-save affordance
   on each card. This drove the card layout and the favorite toggle placement.
2. **GetYourGuide** ([getyourguide.com](https://www.getyourguide.com/)) —
   activity discovery with a top search + category chips and destination filtering.
   Inspired the URL-shareable, stackable filter bar.
3. **Booking.com — Attractions** ([booking.com/attractions](https://www.booking.com/attractions/index.html)) —
   clear result-count feedback, prominent price, and a calm, content-first layout.
   Informed the results header and the detail-page booking summary.

The visual direction is a warm emerald/teal accent on a soft slate canvas —
content-first, generous whitespace, rounded cards with a subtle hover lift.

---

Built with an AI coding assistant, as suggested in the brief (dataset generation
and scaffolding), then reviewed and shaped by hand.
