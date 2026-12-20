# Implementation Plan: StyleSpire Collection

**Stack**: Next.js 15 App Router + React 19 + TypeScript, Zustand persist,
plain CSS design system (ink/cream/gold), Netlify (@netlify/plugin-nextjs),
Supabase Postgres (free), GitHub repo sachinkumarnke/stylespire-redesign.

**Architecture**: src/app file routes; src/app/api route handlers returning
{ok,data,error}; demo-mode seed fallback when Supabase env missing;
service-role key server-only; middleware guards /admin (demo cookie allowed);
images embedded as data URIs (src/images.ts) until Supabase Storage URLs exist.

**Data**: supabase/schema.sql (15 tables, RLS, create_order transaction),
supabase/seed.sql (11 categories, 31 products, coupons, settings, reviews).
Project ref veghmkznifahmdnvzvod, region ap-southeast-1.

**Deploy**: push main → Netlify auto-build (npm run build, publish .next,
plugin-nextjs) → env vars NEXT_PUBLIC_SUPABASE_URL/ANON_KEY,
SUPABASE_SERVICE_ROLE_KEY, NEXT_PUBLIC_SITE_URL → redeploy → verify routes.
