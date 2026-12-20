# Implementation Plan: Redesign Polish

**Branch**: `002-redesign-polish` | **Date**: 2026-12-20
**Spec**: specs/002-redesign-polish/spec.md

## Summary
Visible premium polish of the existing Next.js store using Spec Kit
workflow, CSS-first: rewrite/extend `src/app/globals.css` design system
(hero, bands, cards, tiles, reviews, newsletter, footer, bottom nav,
sticky buy, light theme), restructure home sections in `src/pages.tsx`
(offer chip, stats, section heads, why-us, newsletter block), small
markup tweaks in `src/components.tsx` (card save pill, footer wordmark +
trust row, bottom-nav active pill). Zero behaviour/API/schema change.

## Technical Context
**Language/Version**: TypeScript, Next.js 15 App Router, React 19
**Dependencies**: existing only (next, react, react-dom, zustand)
**Storage**: unchanged (seed/demo + Supabase); images data URIs
**Testing**: npm run build; next start + curl route checks
**Constraints**: constitution I–V; 360–1440 no h-scroll; 44px; 16px inputs;
free-only; ink/cream/gold; Playfair+Inter; Hinglish; brand name fixed

## Constitution Check
- I Mobile-first: fluid grids, wrap stats, overflow-x hidden — PASS
- II Real pages/no dead controls: all new links existing routes — PASS
- III Free-only: no deps, no paid assets — PASS
- IV Server trust: no API/order logic touched — PASS
- V Honest reporting: build + curl evidence in report — PASS

## Project Structure
### Documentation (this feature)
specs/002-redesign-polish/{spec,plan,tasks}.md
### Source Code (repository root)
src/app/globals.css   (design system polish)
src/pages.tsx         (home hero/sections/why-us/newsletter markup)
src/components.tsx    (card, footer, bottom nav markup polish)

## Complexity Tracking
No constitution violations; no new files in src/, no new dependencies.
