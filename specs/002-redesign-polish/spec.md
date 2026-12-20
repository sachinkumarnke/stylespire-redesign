# Feature Specification: Redesign Polish (Spec Kit Converge Round)

**Feature Branch**: `002-redesign-polish`
**Created**: 2026-12-20
**Status**: Implemented
**Input**: User order (Hinglish): "us skill ka use kar ke is website more
redesign karo uski skill and" — use the GitHub Spec Kit skill to redesign
this website more. Workflow: speckit-converge → specify → plan → tasks →
implement → verify. No `.specify/extensions.yml`, so no extension hooks.

## Converge Findings (current site vs spec 001 + constitution)

Functionally converged (routes, cart, checkout, admin, API all pass), but
design gaps remain against the "premium" intent of spec 001:

1. Hero: headline + collage exist, but no offer chip, no trust stats row,
   collage images flat (no frame/rotation/depth), float-card plain.
2. Announcement marquee is one flat gold strip; no separation from header.
3. Section rhythm flat: every section same padding/heading, no eyebrow rule,
   no "view all" link aligned with headings, no alternating surface bands.
4. Product cards: price/save/rating hierarchy weak, badges small, hover
   lift exists but image zoom + shadow subtle; low-stock note plain text.
5. Category tiles: gradient label only, no product-count pill, no hover zoom.
6. Reviews strip: plain cards, no verified-buyer mark, no quote styling.
7. Newsletter only inside footer; no dedicated offer block on home.
8. Footer plain columns; no big brand wordmark, no payment/trust row.
9. Mobile bottom nav + sticky buy bar functional but visually plain;
   active state is colour only.
10. Dark mode is default look; light mode hero/footer contrast unpolished.
11. Focus-visible exists; reduced-motion exists (constitution OK) — keep.
12. Performance: data-URI images heavy (known, storage URLs later) — do not
    add weight; no new dependencies (constitution III).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Premium first impression (Priority: P1)
Visitor lands on home and immediately sees a royal ink/cream/gold hero with
offer chip (SPIRE10), trust stats, framed product collage and clear CTAs.
**Acceptance**: hero shows offer + stats + 2 CTAs above the fold on mobile
and desktop; collage has framed depth; no horizontal scroll 360–1440px.

### User Story 2 - Easier scanning & buying (Priority: P1)
Shopper scans categories, best deals, best sellers with clear section
headings, view-all links, stronger price hierarchy and badges on cards.
**Acceptance**: every home section has eyebrow + heading + view-all link;
card shows % OFF, rating, price, MRP, save amount distinctly; tap targets
≥44px; all links real routes (constitution II).

### User Story 3 - Trust before order (Priority: P2)
Shopper sees why-us strip, verified reviews, newsletter offer block and a
rich footer with payment/COD trust row before ordering.
**Acceptance**: why-us + reviews + newsletter + footer trust row visible on
home; newsletter validation unchanged; footer links all real routes.

### Edge Cases
- Light theme: hero/footer stay dark ink for brand contrast, text readable.
- Reduced motion: marquee/hover animations disabled.
- 360px: hero stats wrap 2×2, collage stacks, bottom nav labels fit.
- Sold-out / low-stock cards keep clear notes after restyle.

## Requirements *(mandatory)*

### Functional Requirements
- FR-001 Hero MUST show SPIRE10 offer chip, trust stats (products, rating,
  COD, return), framed collage with price float-card, 2 CTA routes.
- FR-002 Home sections MUST use eyebrow+heading+view-all rhythm with
  alternating surface bands; categories show count pills + hover zoom.
- FR-003 Product cards MUST strengthen price hierarchy (price > MRP > save),
  badge contrast, hover lift/zoom; behaviour (size popup, wishlist) same.
- FR-004 Home MUST add why-us strip, verified review cards, newsletter
  offer block (same validation/API as footer).
- FR-005 Footer MUST add big brand wordmark + COD/bKash/Nagad trust row.
- FR-006 Bottom nav active state MUST be pill-highlighted; sticky buy bar
  MUST show price + save; WhatsApp float stays above bottom nav.
- FR-007 Announcement bar, header, dark/light polish; focus-visible gold
  ring kept; prefers-reduced-motion respected.
- FR-008 No behaviour change: routes, cart, checkout, admin, API, data URIs
  via src/images.ts resolver; no new dependencies; free-only.

### Key Entities
- Existing only: Product, Category, Review, CONFIG (no schema change).

## Success Criteria *(mandatory)*

### Measurable Outcomes
- SC-001 Home visibly different: offer chip, stats, framed collage, banded
  sections, why-us, newsletter block, rich footer — checkable in markup/CSS.
- SC-002 `npm run build` passes, no TS errors.
- SC-003 Routes /, /categories, /category/panjabi, /shop, /checkout,
  /admin/login return 200; home HTML contains data:image.
- SC-004 No horizontal scroll (overflow-x hidden + fluid grids), 44px
  targets, 16px inputs preserved (constitution I).

## Assumptions
- Reviews data exists in seed/store (approved reviews) — reuse, no fake
  new testimonials invented; stats derived from real catalog counts.
- Images remain embedded data URIs; OG image caveat unchanged.
