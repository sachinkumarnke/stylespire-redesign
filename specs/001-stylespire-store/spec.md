# Feature Specification: StyleSpire Collection Full-Stack Store

**Created**: 2026-12-20 · **Status**: Implemented, converging
**Input**: Claude master prompt + Next.js revision (see README)

## User Stories

1. **Shopper browses by category** — Navbar "Category" opens /categories
   with all categories; clicking Panjabi opens /category/panjabi with only
   Panjabi products; subcategory chips, filters and sort live in the URL.
2. **Shopper buys with COD** — Product page → size → cart → one-page
   checkout (BD phone validation, Dhaka ৳70 / Outside ৳130, SPIRE10 coupon,
   COD/bKash/Nagad) → order success with order number → track order timeline.
3. **Admin runs the store** — /admin login, dashboard KPIs, product/category
   CRUD, order status stepper, stock edit, coupons, reviews, settings, CSV.
4. **Owner pays nothing** — Netlify + Supabase + GitHub free tiers only;
   demo mode works before Supabase keys are added.

## Requirements

- FR-001 Real routes for every page incl. category/subcategory/product/admin
- FR-002 Search with Hinglish keywords (ghadi → watch) + suggestions
- FR-003 Cart/wishlist persisted; size popup; coupon validated server-side
- FR-004 Checkout recomputes totals server-side; stock decremented
- FR-005 Track order by order number + phone
- FR-006 Dark/light + EN/বাংলা/हिंदी toggles persisted
- FR-007 Responsive, no horizontal scroll, mobile bottom nav real routes
- FR-008 Admin CRUD + order timeline + CSV export + print invoice
- FR-009 SEO: per-page metadata, JSON-LD product, sitemap, robots

## Success Criteria

- SC-001 /categories → /category/panjabi shows only Panjabi, URL correct
- SC-002 Filters/sort survive refresh, share and Back
- SC-003 COD order with SPIRE10 totals correct, appears in admin + tracking
- SC-004 360px/390px every page usable, zero horizontal scroll
- SC-005 npm run build passes, no TS errors, live routes return 200
