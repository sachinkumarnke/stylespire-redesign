# Tasks: Claude Redesign Pass

## Phase 1: Setup
- [x] T001 Converge vs spec 001/002 + constitution + Claude prompt (spec.md)
- [x] T002 Write specs/003-claude-redesign/{spec,plan,tasks}.md

## Phase 2: Foundational
- [x] T003 src/icons.tsx SVG icon set (24px, 1.75 stroke, currentColor)
- [x] T004 globals.css tokens dark+light, fluid type, container 1240,
      nav heights, ease, overflow-x clip, focus ring, reduced-motion

## Phase 3: Chrome (nav/footer/bottom nav)
- [x] T005 Navbar nowrap, hamburger <1180px, gold badges, SVG icons,
      mega-menu + Category→/categories intact
- [x] T006 Footer SVG socials/contact icons, payment pills, wordmark
- [x] T007 Bottom nav + WhatsApp float SVG icons

## Phase 4: Cards + Home
- [x] T008 Product card one badge, SVG heart, rating only if real,
      price hierarchy, grid 2/3/4
- [x] T009 Home hero/trust/tiles 4/5/deals/countdown/SPIRE10 copy band/
      reviews/steps/newsletter, real stats only

## Phase 5: Listing + Product + Offers
- [x] T010 /categories uniform tiles; /category hero band, chips,
      few-products extras (related + also-like + WhatsApp CTA)
- [x] T011 /shop sticky toolbar; empty states SVG circle + CTA
- [x] T012 /product gallery/size/delivery/sticky buy no overlap
- [x] T013 /offers gold hero + coupon ticket copy-code

## Phase 6: Static + Checkout + Admin
- [x] T014 /about real facts, /contact cards + form polish
- [x] T015 /checkout progress/summary polish, empty-cart suggestions
- [x] T016 /admin/login centred premium, demo note non-production only,
      admin nav SVG icons

## Phase N: Verify
- [x] T017 Emoji grep clean in src; no demo password in rendered login;
      no SachinSpire; Netlify badge check in code
- [x] T018 npm run build pass; next start curl 10 routes 200; data:image
- [x] T019 Deviations + changed-files list for parent push

## Notes
Deviation: plain CSS instead of Tailwind (no new deps). Seed reviews kept
with verified pill per Claude prompt; identical fake product rating
removed. Demo admin login logic unchanged, only UI note gated.
