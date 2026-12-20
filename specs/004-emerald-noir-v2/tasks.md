# Tasks: StyleSpire v2 — Emerald Noir

## Phase 1: Setup + Audit (Worker A)
- [x] T001 Read speckit constitution/specify/plan/tasks + ui-ux-pro-max,
      better-colors, motion-design, anthropic-theme-factory (heads)
- [x] T002 Backend audit real vs demo (Supabase veghmkznifahmdnvzvod
      schema/seed run, Netlify env, local demo fallback) → spec.md
- [x] T003 Write specs/004-emerald-noir-v2/{spec,plan,tasks}.md
- [x] T004 Constitution palette line → Emerald Noir (only that line)

## Phase 2: Design System (Worker A)
- [x] T005 globals.css Emerald Noir tokens dark+light, exact hexes,
      legacy aliases, fluid type, section clamp(48,8vw,96), clip,
      emerald focus, AA
- [x] T006 Aurora/glass/glow-border/spotlight/reveal (no-JS safe)
- [x] T007 Preloader S-draw + wordmark + clip exit, route-progress,
      skeleton shimmer, btn spinner + check-morph
- [x] T008 Marquee edge-fade/pause, nav-shrink, hero-3d/tilt/glare,
      cube 6-face spin + paused, coverflow, card-tilt, footer-word
- [x] T009 Chip/filter-chip/swatch/switch custom controls
- [x] T010 Admin calm control room + status badges + data-chip +
      empty-state + toast + heart/badge/coupon keyframes
- [x] T011 Sticky buy bar, bottom-nav sliding pill, reduced-motion,
      <768 lighter, print invoice
- [x] T012 icons.tsx 40+ SVG (24 grid, 1.75 stroke), ICON_NAMES export
- [x] T013 Verify: CSS braces balanced (node), token grep (no build —
      parallel workers editing)

## Phase 3: Pages/Components/Checkout (Worker B)
- [ ] T014 Consume class contract: aurora, reveal, tilt, cube,
      coverflow, controls, sticky buy, footer-word parallax
- [ ] T015 JS opt-ins: html.js-reveal + IntersectionObserver, --mx/--my
      spotlight/tilt, preloader done, route-progress, nav-shrink

## Phase 4: Admin/Backend (Worker C)
- [ ] T016 Admin markup on .admin-* + status badges + data-chip
      (connected vs demo truthful), mobile order cards
- [ ] T017 Confirm Supabase live paths; demo fallback untouched

## Phase 5: Integrate + Verify (integrator)
- [ ] T018 npm run build; route checks 360/390/768/1024/1440, dark+light
- [ ] T019 Acceptance checklist in spec.md; push; live URL verify
