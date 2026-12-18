# Architecture

## System view

```
Visitor / admin browser
   │  static files (HTML, JS, CSS)
   ▼
GitHub Pages  ◄── GitHub Actions builds `main` on every merge
   │  HTTPS calls from the browser (only when configured)
   ▼
Supabase (Postgres + Auth + Storage), access enforced by row-level security
```

- **Front end:** React 18, Vite 5, TypeScript, Tailwind 3, shadcn/ui (Radix), React Router 6,
  TanStack Query, react-hook-form with zod. Single-page app; the admin area is lazy-loaded.
- **Hosting:** GitHub Pages, path `/<repo>/`. `404.html` is a copy of the app so deep links work.
- **Data and auth:** Supabase, optional at build time. Without `VITE_SUPABASE_URL` and
  `VITE_SUPABASE_ANON_KEY` the public pages still work and forms show a "not saved" notice.
- **Content:** static content in `src/content/site.ts`; changing content in the database.

## Code map

| Path | What |
|------|------|
| `src/pages/` | One file per route; `admin/` holds the admin area |
| `src/components/layout`, `site`, `forms` | Shell, shared site pieces, forms |
| `src/components/ui/` | shadcn/ui primitives |
| `src/lib/` | Supabase client and data helpers (`board`, `minutes`, `forms`) |
| `supabase/migrations/` | Schema, access rules, storage buckets |
| `replica/design/` | Design tokens and component rules |

## Data model

| Table | Purpose | Visitor | Admin |
|-------|---------|---------|-------|
| `admins` | Who is an admin (`is_admin()` checks it) | none | read |
| `board_members` | Name, role, bio, photo path, order, published | published rows | full |
| `meeting_minutes` | Title, date, notes, private file path | none | full |
| `contact_messages` | Contact form | insert only | read |
| `volunteer_signups` | Volunteer form | insert only | read |

Storage: `board-photos` (public read), `meeting-minutes` (private, signed links).

## Decisions

See [`adr/`](adr/). New decisions get the next number and are never rewritten, only superseded.
