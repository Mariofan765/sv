# Copilot Instructions for Wedding Invitation Site

## Project Overview

Wedding invitation single-page site for Алексей & Анна (wedding: July 31, 2027, 16:00). Built with React 19 + Vite 8, plain CSS (no CSS framework), no TypeScript, no test suite. All user-facing content is in Russian.

The project is a pixel-faithful reimplementation of an original site (https://svadba-alekseya-i-anny.honey-betta-6285.chatgpt.site/). Design tokens were extracted from the live original — see `COPY-PLAN.md` for the authoritative design spec and `wedding-page-analysis.md` for content/layout analysis of the source site.

## Build, Test, and Lint Commands

```bash
npm run dev          # Dev server with HMR (http://localhost:5173)
npm run build        # Production build to dist/
npm run preview      # Preview production build locally
npm run lint         # ESLint across the project
npx eslint src/components/RSVP.jsx   # Lint a single file
```

There is no test framework configured. Validate changes visually via `npm run dev` (browser tools can inspect http://localhost:5173).

### Docker Deployment

```bash
docker compose up -d --build    # Build and start containers
docker compose ps               # Check container status
docker compose logs -f web      # View application logs
docker compose down             # Stop and remove containers
docker compose build --no-cache # Rebuild with fresh dependencies
```

## Architecture

### Single-Page, Component-per-Section

`src/App.jsx` renders all sections in a fixed order inside `<main className="paper-main">`: Navbar → HeroCard → Intro → Timeline → Details → DressCode → Gift → RSVP → Contact → Footer. Each section is one component in `src/components/`, with its own co-located `<ComponentName>.css`.

### Data Flow

- The wedding date (`2027-07-31T16:00:00`) lives as a hardcoded string inside the countdown `useEffect` in `App.jsx`; it computes `{days, hours, minutes, seconds}` via `setInterval` and passes `countdown` down to `Details`.
- All other components are self-contained with no props; there is no routing or state library.

### RSVP Persistence (backend)

- The production image serves both the static site and a small Node API from `server/server.mjs` (plain `node:http`, no framework): `POST /api/rsvp` validates input and inserts into the `rsvp` table; any other path falls through to static files with an SPA fallback.
- The `web` container connects to the separate `db` container (`postgres:16-alpine`) over the compose network via env vars (`PGHOST=db`, etc.). RSVP data survives restarts because it lives in the named volume `pgdata`; only `docker compose down -v` destroys it.
- The table schema is created idempotently at server startup (`CREATE TABLE IF NOT EXISTS rsvp`). If you change form fields, update both `RSVP.jsx` and the INSERT/query in `server/server.mjs`.

### Admin Panel (/admin)

- The admin page is a standalone vanilla-JS file at `public/admin` (no extension), served as HTML at the clean URL `/admin`. The Node server treats any extensionless public file as `text/html`; in dev mode `vite.config.js` has a proxy rule that serves `public/admin` for `/admin`.
- Auth: `POST /api/admin/login` with `{password}` sets an HttpOnly session cookie; password comes from `ADMIN_PASSWORD` env (default `wedding2027`). Admin API routes (`/api/admin/rsvp`, `/api/admin/rsvp/:id`) return 401 without a valid session. Sessions are in-memory — restarting the web container logs everyone out.
- `vite.config.js` proxies `/api` to `http://localhost:3000` so the dev server can talk to the dockerized backend; run the Node server locally with `ADMIN_DISABLED=1 node server/server.mjs PGHOST=localhost` if you want password-free local development.

### Styling System (important)

- Design tokens are CSS custom properties in `src/index.css` (`--paper`, `--ivory`, `--gold`, `--gold-bright`, `--ember`, `--sage`, `--sage-dark`, `--ink`, `--muted`, `--line`). Use these variables rather than hardcoding colors.
- The visual concept is a "paper sheet on dark green" layout: body has a fixed radial-gradient background; the main column looks like paper with layered box-shadows, gold double borders and corner flourishes (four mirrored inline-SVG data URIs in `.paper-main::after`). Typography: Cormorant Garamond for serif text (`--font-serif`), Uncial Antiqua for gothic display accents on monograms/h1 (`--font-display`), Arial/sans uppercase for eyebrow labels and buttons. Both webfonts load from Google Fonts via `index.html`.
- Medieval details added by request: gold frames on hero card / RSVP form / photo & venue cards, sepia filter on photos, "wax seal" styling for the wedding calendar day and radio choices, ember-glow hover states. Keep new sections consistent with these patterns.
- `src/medieval-styles.css` belongs to an abandoned earlier "medieval" theme (Cinzel font). It is NOT imported anywhere — do not use or extend it; active styles live in `index.css`/`App.css`.


### Deployment

Dockerfile is a multi-stage build: Node builder produces the Vite bundle, then Nginx serves it. `nginx.conf` handles SPA fallback (`try_files ... /index.html`), long-lived caching of hashed assets, and gzip. The production domain is svadba-anny-i-alekseya.ru (incl. punycode variants).

## Key Conventions

### Content & Copy

- All UI text is Russian; keep new copy in Russian and match the tone of existing sections.
- Static images live in `public/photos/` (referenced as `/photos/N.jpg`) and SVGs in `public/`; component-local graphics go in `src/assets/`.

### Component Patterns

- Each section component imports its own CSS file at the top (`import './Component.css'`).
- RSVP form uses custom validation in `RSVP.jsx`: ФИО must be ≥3 words (regex `NAME_RE`), phone is normalized to `+7 XXX XXX-XX-XX` and must start with 9. It posts JSON to `/api/rsvp`; the server re-validates and returns 422 on invalid input. Use refs (not `e.currentTarget`) after any `await`.
- Section headers follow an "eyebrow label + h2 (+ lead paragraph)" pattern used across Timeline, Details, DressCode, etc.

### Reference Documents in Repo Root

- `COPY-PLAN.md` — design tokens and layout spec extracted from the original site; consult before restyling anything.
- `wedding-page-analysis.md` — full content inventory of the source site (timeline events, schedule, dress-code palette, RSVP fields).
- `wedding-README.md` — Russian-language overview with couple contacts and venue details.

### Key Facts

- Wedding: July 31, 2027 (Saturday), 16:00, ресторан «Тулинов Дом», Рамонь, Советская улица, 1.
- Contacts section shows a single card by request: Алла, организатор +7 960 123 71 05.