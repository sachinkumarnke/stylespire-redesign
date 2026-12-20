# Feature Specification: Claude Redesign Pass (All Pages)

**Feature Branch**: `003-claude-redesign`
**Created**: 2026-12-20
**Status**: Implemented
**Input**: User order: "apna website ka all page full image de kar use prompt
lo or redesign kar" — all 10 page screenshots/descriptions given to Claude
(attachment blocked, Claude fetched live URLs); Claude returned a redesign
prompt. This spec applies it via Spec Kit (converge → specify → plan →
tasks → implement → verify). No `.specify/extensions.yml`, no hooks.

## Converge Findings (vs spec 001/002 + constitution + Claude prompt)
1. Emoji icons everywhere (nav, bottom nav, footer, trust, WhatsApp, cart,
   wishlist, account, search, admin) — not premium, inconsistent rendering.
2. Navbar opens at 1024px and can wrap to 2 lines; needs nowrap + collapse
   to hamburger below ~1180px.
3. Every product shows identical fake rating 4.8 (126) from seed — dishonest
   (constitution V). Rating must show only with real per-product data.
4. Category tiles 4/3 not uniform 4/5; few-product category (Panjabi = 2)
   page ends abruptly — no related categories / suggestions / WhatsApp CTA.
5. /offers is a plain listing; no distinct gold hero or coupon ticket copy.
6. Admin login shows demo credentials in production UI — must remove.
7. Design tokens partial; no container/nav-height/ease tokens, type scale
   not fluid, overflow-x hidden instead of clip.
8. Empty states use emoji; checkout empty cart has no suggestions;
   shop toolbar not sticky; about/contact plain.

## Requirements
- FR-001 Tokens in globals.css (dark+light): bg #0B0B0D, surface #17171C,
  cream #F5EEDC, gold #C9A24B/#E3C374, success/danger, radii, shadows,
  spacing, container 1240, nav heights, ease; fluid type; section padding
  clamp; alternating bands; focus-visible gold ring; reduced-motion;
  overflow-x clip.
- FR-002 Zero emoji icons in src; inline SVG icons (24px, 1.75 stroke,
  currentColor) via src/icons.tsx. Language names (বাংলা/हिंदी) are text.
- FR-003 Navbar never wraps: nowrap links, hamburger below 1180px, sticky
  blur, active gold underline, monogram + COLLECTION tracking, gold badges;
  Category click → /categories, mega-menu keeps working.
- FR-004 Product card: 4/5 image, one badge, SVG heart, category eyebrow,
  2-line title, price hierarchy + Save pill, rating only if real data,
  Add/Buy always visible; grid 2/3/4.
- FR-005 Home: hero 2-col, offer chip, real trust stats only, gold-frame
  collage, SVG trust row, uniform 4/5 category tiles + count pill + hover
  zoom, deals, boxed countdown, SPIRE10 band copy-code + toast, seed
  reviews with verified pill, how-to-order, newsletter, footer wordmark +
  payment pills + SVG socials. No fake sales/testimonials/stats.
- FR-006 /categories uniform tiles; /category hero band + breadcrumb +
  chips; few-products page adds related categories + You may also like +
  WhatsApp CTA; empty states SVG circle + CTA.
- FR-007 /shop sticky toolbar; /product gallery, size pills, delivery box,
  sticky mobile buy bar without overlap; /offers gold hero + coupon ticket;
  /about real facts only; /contact cards + form polish; /checkout progress
  + summary polish + empty-cart suggestions; /admin/login centred premium,
  no visible demo credentials in production UI (demo logic unchanged).
- FR-008 No "Powered by Netlify" badge in our code (Netlify-injected badge
  noted, cannot remove from code). Brand StyleSpire Collection everywhere.
- FR-009 CSS-first micro-interactions: hover lift, heart pop, badge bump,
  drawer transitions, skeleton; reduced-motion safe.
- FR-010 No behaviour change: routes/logic/API/cart/checkout/admin logic,
  no new deps, plain CSS (deviation: Claude suggested Tailwind).

## Success Criteria
- SC-001 npm run build passes, no TS errors.
- SC-002 /, /categories, /category/panjabi, /shop,
  /product/shirt-gift-combo-set-black, /offers, /about, /contact,
  /checkout, /admin/login = 200; data:image present.
- SC-003 grep: no emoji icons in src; no demo password in rendered
  /admin/login; no SachinSpire.
- SC-004 No horizontal scroll (overflow-x clip + fluid grids), 44px
  targets, 16px inputs (constitution I).
