# StyleSpire Collection Constitution

## Core Principles

### I. Mobile-First, No Horizontal Scroll
Every page works at 360/390/414/768/1024/1280/1440px with no horizontal
scroll, 44px minimum tap targets, 16px inputs, safe-area insets respected.

### II. Real Pages, No Dead Controls
Every navbar/bottom-nav/footer link opens a real route (Home, Categories,
Category, Sub-category, Product, Shop, Offers, About, Contact, Track Order,
Account, Wishlist, Cart, Checkout, Admin). No href="#" placeholders.

### III. Free-Only Stack
Next.js on Netlify free, Supabase free, GitHub public repo. No paid plan,
trial, or card anywhere. Demo mode must keep the site working when Supabase
env vars are absent.

### IV. Server Trusts Nothing From the Client
Order totals, coupon discount, delivery fee and stock are recomputed on the
server from the database/seed. Service-role key never reaches the browser.

### V. Honest Reporting
Never claim a page, deploy, order, or sale works without verifying it at the
destination (live URL, database, or build output).

## Additional Constraints

Brand name is StyleSpire Collection everywhere. Hinglish copy, tagline
"Dikhna hai royal, kharcha smart". Currency configurable, default ৳ BDT.
Coupon SPIRE10 = 10% off. Emerald Noir design (spec 004): emerald primary
(#14B88A) on deep green-black (#060D0B), champagne accent (#E8D5A8), coral
sale (#FF7A59), Playfair headings.

## Development Workflow

Spec-driven development with GitHub Spec Kit: constitution → specify →
plan → tasks → implement → converge. Skills live in `.claude/skills/`
(/speckit-constitution, /speckit-specify, /speckit-plan, /speckit-tasks,
/speckit-implement, /speckit-converge). Verify with `npm run build` and
live-route checks before every push to main.

## Governance

This constitution supersedes ad-hoc changes. Amendments are documented here
with a version bump. Every change must keep principles I–V intact.

**Version**: 1.0.0 | **Ratified**: 2026-12-20 | **Last Amended**: 2026-12-20
