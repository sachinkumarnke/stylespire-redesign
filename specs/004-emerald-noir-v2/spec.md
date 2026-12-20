# Feature Specification: StyleSpire v2 — Emerald Noir

**Feature Branch**: `004-emerald-noir-v2`
**Created**: 2026-12-20
**Status**: In progress (parallel workers A/B/C)
**Input**: Master prompt — full v2 redesign "Emerald Noir": emerald primary,
champagne accent, coral sale; aurora/glass/3D motion; calm admin control
room; real Supabase backend already live, demo fallback local.
No `.specify/extensions.yml`, no hooks.

## Design Direction
Deep green-black noir (`#060D0B`) lit by emerald (`#14B88A`/`#3DDBAE`),
champagne (`#E8D5A8`) as the quiet luxury accent (ratings, logo sub-line,
pay pills), coral (`#FF7A59`) reserved for sale/urgency only, indigo
(`#5B6CFF`) as aurora/chart secondary. Playfair headings, Inter body,
fluid type, section padding `clamp(48px,8vw,96px)`, container 1240.
Replaces the 001–003 black/gold system; legacy CSS var aliases
(`--gold`→champagne, `--ink`→bg, `--cream`→text, `--border`, `--red`,
`--green`) keep existing markup working during parallel page edits.

## Backend Audit — Real vs Demo (2026-12-20, worker A read-only)
- **Real**: Supabase project `veghmkznifahmdnvzvod` — `supabase/schema.sql`
  + `supabase/seed.sql` already run; env vars set in Netlify
  (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
  `SUPABASE_SERVICE_ROLE_KEY` — names in `.env.example`, values never in
  repo/client). `src/server.ts` gates on URL + service-role key
  (`supabaseConfigured()`); service key is server-only (constitution IV).
- **Demo fallback**: when env is absent (local dev), `src/api.ts` returns
  `{ok:false,error:"api_unavailable",demo:true}` and callers fall back to
  local seed (`src/seed.json` / `src/data.ts`) so the site still works
  (constitution III). Server responses carry `demo:true` when applicable.
- **Honesty UI**: admin surfaces must show `.data-chip.connected`
  (emerald) vs `.data-chip.demo` (warning) so demo data is never mistaken
  for live orders/sales (constitution V). No fake stats/ratings/sales.

## Requirements
- FR-001 Tokens in `globals.css` dark+light, exact master-prompt values:
  bg `#060D0B`, bg2 `#0A1512`, surface `#0F1D19`, surface2 `#152822`,
  line `rgba(232,213,168,.10)`, text `#F4EFE3`, text2 `#C9D1CA`,
  muted `#8A9A92`, emerald `#14B88A`, emerald2 `#3DDBAE`,
  emerald3 `#0B8A66`, on-emerald `#04120D`, champagne `#E8D5A8`,
  champagne2 `#F3E6C4`, coral `#FF7A59`, coral2 `#FF9477`,
  indigo `#5B6CFF`, success/danger/warning/wa, grad-brand/grad-sale/
  grad-aurora/grad-card, glow-emerald, radii 8/12/18/28/pill, shadows,
  spacing scale, container 1240, gutter, nav 72/60, bottom-nav 64,
  ease + spring, durations 150/280/600. Light theme mirrors with AA-safe
  darker emerald/champagne/coral. Emerald focus ring, overflow-x clip.
- FR-002 CSS systems (class contract for workers B/C): `.aurora-bg`
  (35s drift + SVG-noise overlay, `.absolute` variant), `.glass`,
  `.glow-border`, `.spotlight` (`--mx/--my`), `.reveal/.reveal.in`
  (fade-up 16px, no-JS safe — hidden only under `html.js-reveal`),
  `.preloader` (S stroke-draw, wordmark, clip-path exit), `.route-progress`
  (2px grad-brand), `.skeleton` shimmer (+`.line`), `.btn` spinner +
  `.check-morph` (`.is-loading`/`.is-success`), `.marquee` edge-fade +
  pause-on-hover, `.nav-shrink`, `.hero-3d` (perspective 1200) +
  `.tilt-card` preserve-3d + `.glare` + `.lift`, `.cube-wrap/.cube/
  .cube-face` 6-face spin + `.paused`, `.coverflow` scroll-snap side
  rotateY + `.is-center`, `.card-tilt`, `.footer-word` gradient
  12–20% + `--footer-parallax` stacked shadow, `.chip/.filter-chip/
  .swatch/.switch` custom controls, `.admin-*` calm control room
  (sidebar/topbar/card/kpi/chart/table/mobile cards), `.status-badge`
  pending/confirmed/shipped/delivered/cancelled colours, `.data-chip`
  connected/demo, `.empty-state`, `.toast` slide in/out,
  heart-pop/badge-bump/coupon-punch keyframes, `.sticky-buy-bar`
  (+ legacy `.sticky-buy`), bottom-nav sliding pill, reduced-motion
  kills transforms/animations, <768px lighter (no spotlight/glare,
  smaller cube, flat coverflow), print invoice styles.
- FR-003 All pre-004 class names keep working (cards, hero, listing,
  product, cart/checkout, footer, admin, coupon, deal, newsletter…),
  re-skinned Emerald Noir: emerald primary CTA/price/active states,
  champagne accent, coral sale badges/countdown.
- FR-004 Icons: 40+ inline SVGs in `src/icons.tsx`, 24 grid, 1.75
  stroke, currentColor, no emoji. Existing names unchanged; additions
  include sparkle, cube, refresh, x, chevU/L/R, arrowRight/Left, edit,
  plus/minus, eye/eyeOff, download/upload, logout, layers, percent,
  message, mapPin, bag, filter, calendar, wallet, send, external,
  checkCircle, gift, flame, globe, lock. `ICON_NAMES` exported.
- FR-005 Pages/components/checkout (worker B) and admin/backend
  (worker C) consume the contract above; no behaviour/API/route change
  from worker A. Free-only, no new deps (constitution III).
- FR-006 Accessibility: AA contrast (text/text2 on bg/surface; muted
  for secondary ≥4.5:1 on bg), 44px targets, 16px inputs, visible
  emerald focus, reduced-motion, safe-area insets, 360–1440 no
  horizontal scroll (constitution I).

## Acceptance Checklist
- [ ] CSS braces balanced (node check); token grep finds exact hexes.
- [ ] Dark + light themes render; legacy classes unbroken on all routes.
- [ ] Aurora/glass/spotlight/reveal/preloader/route-progress visible,
      no-JS content never hidden, reduced-motion static.
- [ ] Hero tilt + cube + coverflow work desktop; <768 lighter, no jank.
- [ ] Admin calm: sidebar/KPI/chart/table→mobile cards, status colours,
      data-chip shows connected vs demo truthfully.
- [ ] Icons render (no emoji), heart/badge/coupon micro-animations fire.
- [ ] Print invoice clean (chrome hidden, black on white).
- [ ] `npm run build` + live-route checks by integrator after workers
      B/C land (worker A does not build during parallel edits).
