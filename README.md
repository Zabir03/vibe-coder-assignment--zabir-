# Roster — Influencer Discovery

A small app for searching creators across Instagram, YouTube and TikTok, viewing
their profiles, and curating a **shortlist** that persists across page refreshes.

Built on the provided starter (React 19 + TypeScript + Vite + Tailwind v4) and
reworked for correctness, design, state management, and code quality.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run lint     # eslint (clean)
```

---

## What I changed

### 1. Bugs fixed
- **Case-sensitive search.** `filterProfiles` matched usernames with
  `username.includes(query)` (case-sensitive) while names were case-insensitive.
  Searching "Cristiano" returned nothing. Both are now case-insensitive and trimmed.
- **Wrong engagement-rate maths.** The profile page multiplied
  `engagement_rate` by `10000`, so `0.01425` rendered as `142.50%`. The rate is a
  fraction; it now correctly shows `1.43%` via a single shared `formatEngagementRate`.
- **Mislabeled "Engagements" stat.** The card titled *Engagements* actually
  printed the engagement *rate*. It now shows the real `engagements` count, and the
  rate has its own card.
- **Stale-closure click counter.** `setClickCount(clickCount + 1)` captured a stale
  value. The counter was only debug noise, so it was removed and the click handler
  simplified (kept as a hook point for future analytics).
- **Broken dependency.** `react-beautiful-dnd` is unmaintained and does not support
  React 19 (it broke `npm install`'s peer resolution). Removed — it was unused.
- **Accessibility gaps.** Images had no `alt`, cards weren't keyboard-operable, the
  external link lacked `rel="noopener noreferrer"`. All addressed.
- **Non-responsive layout.** Hard-coded `width: 1126px` on `#root` and `w-[700px]`
  on cards broke mobile. Replaced with a fluid, responsive layout.

### 2. UI/UX redesign
- New design-token system (`src/index.css`) — a calm editorial "Roster" theme with a
  single structural accent (indigo) plus platform-true brand hues used sparingly.
  Full light/dark support via `prefers-color-scheme`.
- Sticky header with a live shortlist counter; responsive two-column results grid;
  hero section; segmented platform control; search with an inline icon.
- **Signature element:** a slide-in **Shortlist drawer** for reviewing, deep-linking
  into, and removing saved creators.
- Loading **skeletons** on the profile page (replacing the bare "Loading…" text),
  friendly **empty states**, an avatar **initials fallback** when images fail.
- Accessibility: keyboard-operable cards (`role="button"`, Enter/Space), visible
  focus rings, `aria-pressed` / `aria-label` on toggles, `aria-live` result count,
  Escape-to-close and scroll-lock on the drawer, `prefers-reduced-motion` respected.

### 3. React Context → Zustand
There was no surviving Context to port (the starter held only local `useState`), so
state management is now centralised in a single Zustand store
(`src/store/useShortlistStore.ts`) for the shortlist — the one piece of genuinely
shared, cross-route state. Components subscribe with **selectors** so they only
re-render on the slice they care about.

### 4. "Select profile & add to list"
Implemented end to end:
- **Add** from any card or the profile page (`AddToListButton`).
- **Duplicate prevention** in the store's `add()` (keyed by `platform + user_id`, so
  the same handle on two networks stays distinct).
- **Display** the list in the drawer, grouped newest-first with platform pills.
- **Remove** individually or **Clear all**.
- **Persistence** across refresh via Zustand's `persist` middleware (localStorage key
  `wobb-shortlist`). Verified by a small logic test of add/dedup/remove/clear.

### 5. Code quality
- Clearer folder structure: `store/`, reusable primitives in `components/ui/`
  (`Avatar`, `VerifiedBadge`, `PlatformPill`, `StatCard`, `EmptyState`), feature
  components at `components/` root, platform metadata in `utils/platform.ts`.
- Consolidated three near-duplicate follower formatters into one `formatCompact`.
- Stronger types: a dedicated `SelectedProfile`, a `Platform` type-guard for the
  `?platform=` query param (no more `"unknown"` strings leaking through).
- Removed dead code (`SearchBar.tsx`, unused helpers).

### 6. Performance
- `extractProfiles` / `filterProfiles` are `useMemo`'d (the starter recomputed them
  on every render).
- `ProfileCard` is `memo`'d; handlers are `useCallback`'d.
- The Add-to-list button subscribes only to *its own* membership boolean, so editing
  the list elsewhere doesn't re-render every card.
- Profile JSON is still code-split and lazy-loaded per profile via `import.meta.glob`.

---

## Libraries added
- **zustand 5** — lightweight state management + `persist` middleware for the shortlist.

(Tailwind, React Router and the Vite toolchain were already present. The unused,
React-19-incompatible `react-beautiful-dnd` was removed.)

## Assumptions
- The shortlist is per-device (localStorage); there's no backend or auth in scope.
- The same creator on different platforms is treated as two distinct shortlist
  entries (keyed by platform + id).
- Profile detail data only exists for a handful of usernames in the dataset; missing
  ones get a clear "couldn't load" empty state rather than an error.
- The "platform" passed via query string is validated against the known set and falls
  back to Instagram if tampered with.

## Trade-offs
- Used Zustand's `persist` rather than hand-rolling localStorage — less code, but it
  ties persistence to the store. Acceptable for this scope.
- Kept the drawer as the single place to view the list rather than a dedicated route,
  to keep navigation simple; a `/shortlist` page would scale better.
- Avatars rely on the dataset's image CDN; added an initials fallback rather than
  bundling placeholder assets.

## Possible further improvements
- Drag-to-reorder the shortlist (with an actively-maintained dnd library).
- A `/shortlist` route + CSV/export of the curated list.
- Debounced search and URL-synced filters for shareable result states.
- Component/integration tests (Vitest + Testing Library) and CI.
- Server-backed, multi-device shortlists with optimistic updates.
