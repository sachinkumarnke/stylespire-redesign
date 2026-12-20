# StyleSpire Collection — Full-Stack E-commerce (Next.js)

Men's fashion Cash-on-Delivery store. **Next.js 15 App Router + React 19 + TypeScript**,
Zustand (cart/wishlist/theme/language localStorage me persist), plain CSS design system
(Tailwind ki jagah — reliability ke liye jaan-boojh kar; design tokens `src/app/globals.css` me hain),
Supabase (Postgres + Auth) backend, Netlify par free hosting.

## Emerald Noir v2 (branch `redesign/v2`)
- v2 redesign branch **`redesign/v2`** par hai — Netlify branch deploy / preview
  se dekhein, `main` par merge owner ke kehne par hi hoga.
- Design: Emerald Noir (emerald + noir), admin panel bhi isi theme me —
  collapsible sidebar, data-source chip, SVG sales chart, status badges.
- **Data-source chip sach bolta hai:** server env vars se computed hai
  (`/api/settings/public` → `dataSource`). Supabase env set ho to chip
  "Supabase connected" (emerald), na ho to "Local demo data: changes stay in
  this browser" (warning). Hard-coded label kahin nahi hai.

## Demo Mode (sirf local dev, bina Supabase ke)
Supabase keys na hon to website **demo mode** me chalti hai:
- Products/categories seed data se aate hain (`src/data.ts`, `src/seed.json`)
- Cart, wishlist, orders, account, admin edits browser ke localStorage me save hote hain
- API (`/api/*`) seed data deta hai, response me `{demo:true, dataSource:"demo"}` aata hai
- **Demo admin login SIRF local dev me:** `npm run dev` par `/admin/login` →
  `admin@stylespire.local` / `admin123`. **Production me demo login band hai**
  (code me `NODE_ENV!=="production"` guard hai) — production admin sirf
  Supabase Auth + `admins` table se khulta hai (neeche exact steps).

## Local Chalana
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
```

## Free Setup — 10 Minutes (Supabase + Netlify)
- **Project ref:** `veghmkznifahmdnvzvod` · **URL:** https://veghmkznifahmdnvzvod.supabase.co
  · **Region:** ap-southeast-1 (Singapore). Project pehle se bana hai; naye
  project ke liye supabase.com par free project banayein (card nahi lagta).
- Keys code/chat me kabhi nahi — sirf Netlify Environment Variables me dalti hain.
  Service-role key sirf server (Route Handlers) par padhi jati hai, client
  bundle me kabhi nahi jati.
1. Supabase dashboard → **SQL Editor** → `supabase/schema.sql` poora paste karke Run.
   (Dobara run karna safe hai — `create or replace` / `if not exists` hai.
   **v2 update:** `create_order` function ab stock bhi decrement karta hai,
   isliye live project par schema.sql ka function wala hissa ek baar dobara
   Run karna zaroori hai, warna order par stock kam nahi hoga.)
2. Phir `supabase/seed.sql` paste karke Run (categories, 31 products, coupon, reviews).
3. **Storage** me `product-images` naam ka **public** bucket banayein (product
   photos ke liye; photo upload karke uska public URL admin product form me
   paste karein — optional, bina iske bhi site chalti hai).
4. **Asli admin banayein (owner khud, password chat me kabhi nahi):**
   - Supabase dashboard → **Authentication → Users → Add user** → apna email +
     strong password khud dalen (Auto Confirm on rakhein).
   - Phir **SQL Editor** me ye exact SQL chalayein (email apna wala):
     ```sql
     insert into admins (email) values ('owner@example.com') on conflict (email) do nothing;
     ```
   - `admins` table schema: `id uuid, email text unique, created_at`.
   - Iske bina admin login "email admins table me nahi hai" error dega — ye
     jaan-boojh kar hai, taaki koi bhi signup karke admin na ban jaye.
5. **Project Settings → API** se copy karein: Project URL, `anon` key,
   `service_role` key (service_role kabhi kisi ko na dein, code me na likhein).
6. Netlify → Site settings → **Environment variables** me neeche wale env vars
   dalen, phir **Deploys → Trigger deploy** (redeploy zaroori hai, env vars
   build/runtime par tabhi milte hain). Local ke liye wahi vars `.env.local` me.
7. Site kholkar `/admin/login` par step 4 wala email/password dalen — dashboard
   par emerald chip **"Supabase connected"** dikhna chahiye. Chip par "Local
   demo data" dikhe to env vars set/redeploy nahi hue.
8. Keepalive: `netlify/functions/keepalive.ts` har 3 din Supabase ko ping karta
   hai taaki free project pause na ho (env na ho to no-op).

### Admin login flow (production)
`/admin/login` → `POST /api/admin/login` (server) → Supabase Auth REST
`auth/v1/token?grant_type=password` (anon key) se password verify → email
`admins` table me check → access token **httpOnly cookie** `ss_admin_token`
me set. Har `/api/admin/*` route token ko `auth/v1/user` + `admins` table se
dobara verify karta hai. Token ~1 ghante me expire hota hai, phir dobara
login karein. Demo login production me code-level par band hai.

## Env Vars (Netlify + local `.env.local`)
```
NEXT_PUBLIC_SUPABASE_URL=https://veghmkznifahmdnvzvod.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=   # anon public key
SUPABASE_SERVICE_ROLE_KEY=       # sirf server (Route Handlers), kabhi client ko nahi
NEXT_PUBLIC_SITE_URL=https://stylespire-redesign.netlify.app
RESEND_API_KEY=                  # optional, email bhejne ke liye
```
Env vars set hote hi API asal Supabase data use karne lagta hai, demo mode band.
`NEXT_PUBLIC_SUPABASE_ANON_KEY` admin login ke liye bhi zaroori hai (server
route use Supabase Auth REST me use karta hai). Teeno Supabase vars na hon to
chip "Local demo data" dikhayegi aur production admin login band rahega.

## GitHub + Netlify Deploy (Free)
1. Code GitHub repo me push karein (`node_modules`, `.next` push nahi hote — `.gitignore` ready hai).
2. Netlify → **Add new site → Import from GitHub** → repo chunein.
3. Build settings `netlify.toml` se apne aap aati hain:
   command `npm run build`, publish `.next`, plugin `@netlify/plugin-nextjs`, Node 20.
   SPA redirect ya `/api` redirect **nahi** chahiye — Next.js plugin sab sambhalta hai,
   API Route Handlers Netlify Functions ban jate hain.
4. **Site settings → Environment variables** me upar wale env vars dalein, phir redeploy.
5. Keepalive: `netlify/functions/keepalive.ts` har 3 din Supabase ko ping karta hai
   taaki free project pause na ho (env na ho to no-op).

## Roz ke Kaam Kaise Badlein
- **Currency / phone / WhatsApp / coupon / delivery fees:** `src/data.ts` ke `CONFIG` me.
  Default currency ৳ (BDT). ₹ karna ho to `currencySymbol:"₹"`, `currencyCode:"INR"`.
- **Products:** Admin panel `/admin/products` se (Supabase mode me seedha DB me
  save hota hai aur storefront revalidate ho jata hai — incognito me bhi naya
  price/stock dikhta hai). Variant stock size × colour matrix se.
- **Coupon:** Admin `/admin/coupons` (DB `coupons` table).
- **Announcement / delivery charge:** Admin `/admin/settings` (DB `settings` table).
- **Orders:** Admin `/admin/orders` — status badalne par `order_events`
  timeline bhi likhti hai, customer ko track page par dikhta hai. Order aane
  par stock apne aap kam hota hai (`create_order` transaction).
- **Photos:** Supabase Storage `product-images` bucket me upload karke public
  URL product form me paste karein, ya path `/images/naam.jpg` dein.

## Routes
Store: `/` `/shop` `/categories` `/category/[slug]` `/category/[slug]/[subSlug]`
`/product/[slug]` `/new-arrivals` `/best-sellers` `/offers` `/gift-combo` `/cart`
`/checkout` `/order-success/[orderNo]` `/track-order` `/account` `/account/orders`
`/wishlist` `/search` `/about` `/contact` `/size-guide` `/faq` `/policy/*`
Admin: `/admin/login` `/admin` `/admin/products` `/admin/categories` `/admin/orders`
`/admin/stock` `/admin/coupons` `/admin/customers` `/admin/reviews` `/admin/settings`
API: `/api/products` `/api/products/[slug]` `/api/categories` `/api/search/suggest`
`/api/coupons/validate` `/api/orders` `/api/orders/track` `/api/reviews` `/api/contact`
`/api/newsletter` `/api/settings/public` `/api/wishlist`
`/api/admin/*` (login, stats, products, categories, orders, stock, coupons,
customers, reviews, settings, export CSV — sab admin-auth verified)
Sab API response `{ok, data, error, dataSource}` format me, demo mode me
`{demo:true}` extra. Supabase mode me DB fail ho to honest error aata hai,
seed/demo data chup-chaap nahi dikhaya jata.

## Troubleshooting
- **Build fail / module not found:** `npm install` dobara, Node 20 use karein.
- **Netlify par page 404:** plugin laga hai ya nahi check karein (`netlify.toml`),
  publish `.next` hona chahiye, purana `index.html` repo root me na ho.
- **Supabase data nahi aa raha:** env vars ke naam exact check karein, redeploy karein,
  schema+seed run hua ya nahi dekhein. Keys na hon to site demo mode me chalti rahegi.
- **Admin login nahi khul raha:** production me demo login band hai. Check
  karein: (1) Authentication → Users me user bana hai, (2) `admins` table me
  wahi email hai (exact SQL upar step 4 me), (3) Netlify env vars teeno set +
  redeploy hua hai. Login error message khud batata hai kaunsi cheez missing hai.
- **Order par stock kam nahi ho raha:** `supabase/schema.sql` ka
  `create_order` function live project par dobara Run karein (v2 me stock
  decrement juda hai).

## Product images (embedded data URIs)
GitHub push tool sirf text files leta hai, isliye 14 product photos
(max-width 640px, JPEG quality 68, kul ~541KB) `src/images.ts` me base64
data URIs ke roop me embedded hain. `resolveImage()` helper
`/images/img-XX.jpg` path ko data URI me badal deta hai; http/https URL aur
data URI as-is pass ho jate hain. `public/images/*.jpg` sirf local rakhe hain,
GitHub par push NAHI karne (`.gitignore` me hain). `supabase/seed.sql` me
image paths `/images/img-XX.jpg` hi hain — API/storefront unhe data URI me
resolve kar deta hai. Baad me asal setup me photos Supabase Storage
(`product-images` bucket) me upload karke DB me unke public URLs daal dein,
phir `src/images.ts` hata sakte hain. Note: OpenGraph image abhi
`/images/img-02.jpg` path hai (crawler ko asal URL chahiye) — Storage URL
milte hi `src/app/layout.tsx` me wo daal dein.

## Redesign passes (Spec Kit)
- `specs/002-redesign-polish/` — pehla premium polish pass.
- `specs/003-claude-redesign/` — Claude ke all-pages redesign prompt par
  dusra pass: SVG icons (`src/icons.tsx`, emoji icons bilkul nahi),
  design tokens, navbar 1180px se neeche hamburger, category tiles 4/5,
  offers gold hero + coupon ticket, fake identical rating hataya,
  admin login par demo credentials production UI me nahi dikhte.
  Deviation: Tailwind ki jagah plain CSS (koi naya dependency nahi).
  "Powered by Netlify" badge hamare code me nahi hai — dikhe to wo
  Netlify-injected hai, Netlify site settings se band hoga.
