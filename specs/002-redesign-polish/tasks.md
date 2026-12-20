# Tasks: Redesign Polish

## Format: `[ID] [P?] [Story] Description`
## Path Conventions: single project, src/ at repository root

## Phase 1: Setup
- [x] T001 Converge analysis vs spec 001 + constitution (gaps in spec.md)
- [x] T002 Write specs/002-redesign-polish/{spec,plan,tasks}.md (speckit)

## Phase 2: Foundational
- [x] T003 globals.css tokens: shadows, bands, section-head, chips, pills,
      focus ring, reduced-motion, light-theme polish

## Phase 3: User Story 1 - Premium first impression (P1) 🎯 MVP
- [x] T004 [US1] Hero: offer chip, trust stats, framed collage, float-card
      (src/pages.tsx + globals.css)
- [x] T005 [US1] Announcement bar + header polish (globals.css)

## Phase 4: User Story 2 - Scanning & buying (P1)
- [x] T006 [US2] Section-head rhythm + alternating bands + view-all links
      (src/pages.tsx)
- [x] T007 [US2] Category tiles count pill + hover zoom (globals.css)
- [x] T008 [US2] Product card price hierarchy, badges, save pill, hover
      (src/components.tsx + globals.css)

## Phase 5: User Story 3 - Trust before order (P2)
- [x] T009 [US3] Why-us strip + verified review cards (src/pages.tsx)
- [x] T010 [US3] Newsletter offer block on home, same validation/API
      (src/pages.tsx)
- [x] T011 [US3] Footer big wordmark + payment trust row (src/components.tsx)
- [x] T012 [US3] Bottom-nav active pill + sticky-buy price/save polish
      (src/components.tsx, src/pages.tsx, globals.css)

## Phase N: Polish & Cross-Cutting
- [x] T013 npm run build passes, no TS errors
- [x] T014 next start + curl /, /categories, /category/panjabi, /shop,
      /checkout, /admin/login = 200; data:image present on home
- [x] T015 Deviations noted; changed-files list for parent push

## Dependencies & Execution Order
Setup → Foundational CSS → US1 → US2 → US3 → verify. CSS before markup
classes are used; build/curl last.

## Notes
Deviations: none from constitution. Stats derived from catalog (product
count, avg rating) — no invented sales numbers. Newsletter block reuses
footer subscribe logic/API. Images stay data URIs (performance caveat
unchanged until Supabase Storage URLs).
