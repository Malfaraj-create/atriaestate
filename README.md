# Atria Estate

An AI-first real estate discovery platform.

**One entry point. Zero clutter. Infinite depth.**

Atria Estate lets people search for homes the way they actually think — by sentence, not by filter — and ranks every property with a transparent 0–100 Atria Match Score. Built with React, TypeScript, Vite, and Tailwind.

---

## What's inside

- **Conversational search** — Hero input that interprets natural language (`"2 bed in Bristol under £1,500 with a balcony"`) and routes to a ranked browse view.
- **Atria Match Score** — Local, deterministic 0–100 ranking with plain-English reasons (location, budget, bedrooms, type, lifestyle).
- **Defensive API layer** — Centralized Axios client with JWT injection, 401 handling, response-envelope unwrapping (`data`, `results`, `items`, `units`, `properties`), and field-level normalization that survives missing fields.
- **Auth** — React Context, token in `localStorage`, automatic restore on refresh, route guards for `/dashboard` and `/admin`, global 401 → logout via event dispatch.
- **Browse + filter + sort** — Sticky filter sidebar, mobile-collapsible filters, four sort options including "highest match."
- **Property details** — Gallery with lightbox, sticky inquiry sidebar on desktop, amenity grid, agent card.
- **Inquiries** — `POST /api/v1/leads` with success/error states, auto-fill from logged-in user.
- **Favorites** — Optimistic add/remove with rollback; redirect to login when logged out.
- **Dashboard** — Welcome, saved properties, inquiries placeholder, search preferences, recommended next steps.
- **Admin** — Stats overview + tables for Users, Properties, and Leads. Read-only.
- **Mock fallback** — Six realistic mock properties served if the API is unreachable; UI never blanks.
- **Premium design system** — Geist + Instrument Serif typography, black/white/red palette, editorial layouts, dark hero, calm prose, smooth reveals.

---

## File structure

```
src/
  api/
    axios.ts          # Central client, interceptors, error/envelope helpers
    auth.ts           # /api/v1/auth/login, /register
    properties.ts     # /api/v1/units, /api/v1/properties/:id + normalize
    units.ts          # Alias re-export
    favorites.ts      # /api/v1/favorites GET/POST/DELETE
    leads.ts          # /api/v1/leads POST
    admin.ts          # /api/v1/admin/*
    mockData.ts       # Realistic fallback listings
  components/
    common/           # Button, Input, Card, Badge, LoadingSpinner,
                      # EmptyState, ErrorMessage, Modal, SmartImage
    layout/           # Navbar, Footer, PageShell, DashboardLayout,
                      # AdminLayout, AuthLayout, Wordmark, ScrollToTop
    home/             # HeroSearch, SearchSuggestions, HowItWorks,
                      # FeaturedSection, AIValueSection, MatchScoreExplainer
    listings/         # ListingCard, FilterSidebar, SortDropdown,
                      # PropertyGallery, MatchScore, FavoriteButton
    forms/            # LoginForm, RegisterForm, InquiryForm, ContactForm
  context/AuthContext.tsx
  hooks/              # useAuth, useListings, useFavorites
  pages/              # Home, Browse, PropertyDetails, Login, Register,
                      # Dashboard, Contact, AdminDashboard, NotFound
  routes/             # ProtectedRoute, AdminRoute
  types/index.ts
  utils/              # formatCurrency, matchScore, filters
  App.tsx
  main.tsx
  index.css
  vite-env.d.ts
```

---

## Backend assumptions

The app talks to the spec'd endpoints below. Every consumer **normalizes** the response and accepts several common shapes — so small variance in field names or envelopes won't break the UI.

| Endpoint | Method | Notes |
| --- | --- | --- |
| `/api/v1/auth/login` | POST | `{ email, password }` → `{ token, user }` (also accepts `accessToken`/`access_token`) |
| `/api/v1/auth/register` | POST | `{ name, email, password }` → same envelope as login |
| `/api/v1/units` | GET | Array, or `{ data | results | items | units }` array |
| `/api/v1/properties/:id` | GET | Single object, or `{ data: object }` |
| `/api/v1/favorites` | GET | List of favorites for the current user |
| `/api/v1/favorites` | POST | Body sends `propertyId`, `property_id`, `unitId`, `unit_id` for compatibility |
| `/api/v1/favorites/:id` | DELETE | Removes favorite by its own id |
| `/api/v1/leads` | POST | `{ propertyId, name, email, phone, message }` |
| `/api/v1/admin/stats` | GET | `{ totalUsers, totalProperties, totalLeads, totalFavorites }` (also accepts `users`, `properties`, etc.) |
| `/api/v1/admin/users` | GET | List of users |
| `/api/v1/admin/properties` | GET | List of properties |
| `/api/v1/admin/leads` | GET | List of leads |

**Auth header**: `Authorization: Bearer <token>` (set automatically by the axios interceptor).

**Admin role**: detected via `user.role === 'admin'` on the user returned at login. Admin routes are guarded client-side; the backend should enforce server-side too.

**Mock fallback**: if `/api/v1/units` returns an error or empty, the app shows six realistic mock listings with a small banner so users see something instead of an empty page.

---

## Environment variables

Create a `.env` file (or set the variable in your host's dashboard):

```
VITE_API_BASE_URL=https://atriaestate-production.up.railway.app
```

A `.env.example` is included.

---

## Running locally

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run typecheck  # tsc -b --noEmit
npm run build      # tsc + vite build → dist/
npm run preview    # serve dist/ locally
npm start          # alias for preview on $PORT (used by Railway)
```

---

## Deployment

The app is a static SPA. Two options:

**Railway (recommended for matching the API host):**
1. Connect this repo.
2. Set `VITE_API_BASE_URL` in the project's environment variables.
3. Build command: `npm run build`
4. Start command: `npm start` (serves `dist/` on `$PORT`).
5. Railway's HTTP router handles SPA refreshes on nested routes via the SPA fallback. If you see 404s on refresh, add a fallback config (e.g., `serve -s dist`).

**Vercel / Netlify / Cloudflare Pages:**
- Build command: `npm run build`
- Output directory: `dist`
- Set `VITE_API_BASE_URL` in environment variables
- These platforms auto-handle SPA fallback.

---

## What's intentionally local (not backend-dependent)

A few things live in the front-end on purpose so the demo feels complete even without backend changes:

- **Atria Match Score** — computed locally from each property + query + filters. Deterministic, explainable, no model call.
- **Query interpretation** — extracts bedrooms, budget, location, type, and lifestyle hints client-side.
- **Search preferences card** — currently a placeholder. When a backend endpoint exists, swap the `<PrefRow>` values for real data.
- **Recent inquiries on dashboard** — placeholder empty state. When `GET /api/v1/leads?mine=true` (or similar) exists, plug it in.

---

## What needs backend support to fully light up

- **User-scoped inquiries on dashboard** — needs an endpoint returning a user's own leads.
- **Admin write actions** — currently read-only; if/when `PATCH` endpoints exist for leads/properties/users, the tables are ready to gain row actions.
- **Saved search preferences** — needs a place to persist on the server.
- **`/api/v1/auth/me`** — used opportunistically if present; otherwise the locally cached user is trusted.

---

## Notes on design

- **Typography**: Instrument Serif (italic display) paired with Geist (UI).
- **Palette**: `#09090b` ink, `#ffffff` paper, `#EF4444` accent.
- **Motion**: staggered `fade-up` reveals on hero and grids, smooth gallery transitions, no gratuitous micro-animations.
- **A11y**: semantic landmarks, labeled inputs, ARIA on toggles, focus-visible rings, alt text, keyboard support on the gallery lightbox and modals.

---

## License

Built for demonstration purposes.
