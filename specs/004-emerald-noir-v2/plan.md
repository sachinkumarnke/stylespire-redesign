# Implementation Plan: StyleSpire v2 — Emerald Noir

**Branch**: `004-emerald-noir-v2` | **Date**: 2026-12-20
**Spec**: specs/004-emerald-noir-v2/spec.md

## Summary
Three parallel workers, disjoint file ownership:
- **Worker A (this plan's author)** — design system + specs + audit:
  `src/app/globals.css`, `src/icons.tsx`, `specs/004-emerald-noir-v2/*`,
  constitution palette line only.
- **Worker B** — pages/components/checkout markup consuming A's class
  contract (aurora, reveal, tilt, cube, coverflow, controls…).
- **Worker C** — admin/backend consuming `.admin-*`, `.status-badge`,
  `.data-chip`; Supabase already real (project `veghmkznifahmdnvzvod`,
  schema/seed run, env in Netlify), demo fallback local.

## Technical Context
TypeScript, Next.js App Router, React; existing deps only; plain CSS
(no Tailwind — reliability + constitution III free-only). Images stay
data URIs via `src/images.ts`. Worker A verifies by node brace-balance
+ token grep only; integrator runs `npm run build` + live checks after
all workers land (parallel edits make mid-flight builds meaningless).

## Constitution Check
- I Mobile-first: overflow-x clip, fluid type/grids, 44px, safe-area,
  <768 lighter motion — PASS
- II Real pages/no dead controls: A adds no links/controls — PASS
- III Free-only: no deps/assets/fonts added; demo fallback kept — PASS
- IV Server trust: no API/order logic touched by A — PASS
- V Honest: backend audit in spec; data-chip connected vs demo — PASS

## Design Decisions
- Legacy var aliases (`--gold`→champagne etc.) so B/C markup never
  breaks mid-redesign; new code uses semantic Emerald Noir tokens.
- Reveal hidden only under `html.js-reveal` (JS opts in) — no-JS and
  failed-JS visitors always see content.
- Coral strictly sale/urgency; champagne accent only; emerald is the
  single primary (better-colors: one primary + one accent + semantic).
- Premium motion band (motion-design): 150/280/600ms, ease-out
  entrances, spring only for pops (heart/badge/switch/pill).
- Light theme: same hues darkened for AA (emerald3 text, deep
  champagne, deeper coral) instead of inverting blindly.

## Class Contract (A → B/C)
Tokens: `--bg --bg2 --surface --surface2 --line --border --text
--text2 --muted --emerald --emerald2 --emerald3 --on-emerald
--champagne --champagne2 --coral --coral2 --indigo --success --danger
--warning --wa --grad-brand --grad-sale --grad-aurora --grad-card
--glow-emerald --r-xs/sm/md/lg/pill --container --gutter --nav-h
--nav-h-sm --bottom-nav-h --space-section --ease --spring
--t-fast/med/slow --shadow-sm/md`.
New classes: `.aurora-bg(.absolute) .glass .glow-border .spotlight
(--mx/--my) .reveal/.in (--reveal-delay) .preloader(.done)/.s-mark/
.wordmark .route-progress(.loading/.done) .skeleton(.line)
.btn(.is-loading/.is-success) .spinner .check-morph .btn-champagne
.btn-coral .marquee/.marquee-track .nav-shrink .hero-3d .tilt-card/
.glare/.lift .card-tilt .cube-wrap(.paused)/.cube(.paused)/.cube-face
.coverflow/.is-center .footer-word (--footer-parallax) .chip
.filter-chip .swatch (--sw) .switch/.track .admin-sidebar .admin-topbar
.admin-card .admin-kpi/.delta(.up/.down) .admin-chart(.bar/.alt/
.line-path) .admin-table/.admin-table-wrap .admin-cards
.admin-order-card .status-badge .status-pending/confirmed/shipped/
delivered/cancelled .data-chip(.connected/.demo) .empty-state .toast
(.out) .sticky-buy-bar .heart.pop .badge.bump .coupon-punch
.text2 .emerald-text .invoice (print)`.
All pre-004 classes retained and re-skinned.

## Risks
- Parallel edits: B/C may reference classes before A lands — contract
  above is frozen once A reports; additions are additive only.
- `color-mix`/`backdrop-filter`/`:has()` — modern browsers fine;
  graceful degradation (solid surface) elsewhere.
