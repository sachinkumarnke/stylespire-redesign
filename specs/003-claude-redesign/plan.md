# Implementation Plan: Claude Redesign Pass

**Branch**: `003-claude-redesign` | **Date**: 2026-12-20
**Spec**: specs/003-claude-redesign/spec.md

## Summary
Apply Claude's all-pages redesign prompt inside existing code: new
`src/icons.tsx` SVG icon set; `src/app/globals.css` token layer + 003
override section (navbar breakpoint, tiles 4/5, sticky toolbar, offers
hero, coupon ticket, empty-state circle, micro-interactions); markup
edits in components.tsx (icons, card badge/rating, footer socials),
pages.tsx (home trust/stats, category extras, offers/about/contact),
checkout.tsx (empty suggestions, progress, icon cleanup), admin.tsx
(icons, login premium, demo note gated to non-production).

## Technical Context
TypeScript, Next.js 15 App Router, React 19; existing deps only
(next, react, react-dom, zustand); plain CSS — DEVIATION from Claude's
Tailwind suggestion (reliability, constitution III free-only, no new
deps). Images stay data URIs via src/images.ts. Testing: npm run build,
next start + curl routes, emoji/demo-password grep.

## Constitution Check
- I Mobile-first: clip overflow, fluid grids, 44px, safe-area — PASS
- II Real pages/no dead controls: all new links existing routes — PASS
- III Free-only: no deps/assets — PASS
- IV Server trust: no API/order logic touched — PASS
- V Honest: fake identical rating removed; real stats only — PASS

## Project Structure
specs/003-claude-redesign/{spec,plan,tasks}.md
src/icons.tsx (new), src/components.tsx, src/pages.tsx,
src/checkout.tsx, src/admin.tsx, src/app/globals.css,
src/app/offers/page.tsx (hero via CollectionPage kind=offers)
