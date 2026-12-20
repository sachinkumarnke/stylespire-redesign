# StyleSpire Collection — Full-Stack E-commerce (Next.js)

Men's fashion Cash-on-Delivery store. **Next.js 15 App Router + React 19 + TypeScript**,
Zustand (cart/wishlist/theme/language localStorage me persist), plain CSS design system
(Tailwind ki jagah — reliability ke liye jaan-boojh kar; design tokens `src/app/globals.css` me hain),
Supabase (Postgres + Auth) backend, Netlify par free hosting.

## Demo Mode (abhi, bina Supabase ke)
Supabase keys na hon to website **demo mode** me poori chalti hai:
- Products/categories seed data se aate hain (`src/data.ts`, `src/seed.json`)
- Cart, wishlist, orders, account, admin edits browser ke localStorage me save hote hain
- API (`/api/*`) seed data deta hai aur order/contact/newsletter/review accept karke
  order number banata hai, response me `{demo:true}` flag aata hai
- **Demo admin login:** `/admin/login` → `admin@stylespire.local` / `admin123`
  (Supabase jodne ke baad asal admin use karein, demo login band karne ke liye
  `src/admin.tsx` me demo check hatayein)

## Local Chalana
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
```

## Supabase Setup (Free) — Project Ban Chuka Hai ✅
- **Project ref:** `veghmkznifahmdnvzvod`
- **Project URL:** https://veghmkznifahmdnvzvod.supabase.co
- **Region:** ap-southeast-1 (Singapore)
- Keys code/chat me kabhi nahi — sirf Netlify Environment Variables me dalti hain.
1. https://supabase.com/dashboard/project/veghmkznifahmdnvzvod kholein (project pehle se bana hai).
2. Supabase dashboard → **SQL Editor** → `supabase/schema.sql` poora paste karke Run.
3. Phir `supabase/seed.sql` paste karke Run (categories, 31 products, coupon, reviews).
4. **Storage** me `product-images` naam ka public bucket banayein (photos ke liye, optional).
5. **Authentication → Users** me apna admin user banayein (email + strong password),
   aur `admins` table me wahi email insert karein:
   `insert into admins(email) values ('aapka@email.com');`
6. **Project Settings → API** se ye teen cheezein copy karein:
   Project URL, `anon` key, `service_role` key (service_role kabhi kisi ko na dein,
   code me kabhi na likhein — sirf Netlify env vars me dalti hai).

## Env Vars (Netlify + local `.env.local`)
```
NEXT_PUBLIC_SUPABASE_URL=https://veghmkznifahmdnvzvod.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=   # anon public key
SUPABASE_SERVICE_ROLE_KEY=       # sirf server (Route Handlers), kabhi client ko nahi
NEXT_PUBLIC_SITE_URL=https://stylespire-redesign.netlify.app
RESEND_API_KEY=                  # optional, email bhejne ke liye
```
Env vars set hote hi API asal Supabase data use karne lagta hai, demo mode band.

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
- **Products:** Admin panel `/admin/products` se, ya seed `src/data.ts` + `supabase/seed.sql`.
- **Coupon:** Admin `/admin/coupons` ya `src/data.ts` COUPONS + Supabase `coupons` table.
- **Announcement / delivery charge:** Admin `/admin/settings`.
- **Photos:** `public/images/` me rakhein, product me path `/images/naam.jpg` dein.

## Routes
Store: `/` `/shop` `/categories` `/category/[slug]` `/category/[slug]/[subSlug]`
`/product/[slug]` `/new-arrivals` `/best-sellers` `/offers` `/gift-combo` `/cart`
`/checkout` `/order-success/[orderNo]` `/track-order` `/account` `/account/orders`
`/wishlist` `/search` `/about` `/contact` `/size-guide` `/faq` `/policy/*`
Admin: `/admin/login` `/admin` `/admin/products` `/admin/categories` `/admin/orders`
`/admin/stock` `/admin/coupons` `/admin/customers` `/admin/reviews` `/admin/settings`
API: `/api/products` `/api/products/[slug]` `/api/categories` `/api/search/suggest`
`/api/coupons/validate` `/api/orders` `/api/orders/track` `/api/reviews` `/api/contact`
`/api/newsletter` `/api/settings/public` `/api/wishlist` `/api/admin/*` (stats, export CSV…)
Sab API response `{ok, data, error}` format me, demo mode me `{demo:true}` extra.

## Troubleshooting
- **Build fail / module not found:** `npm install` dobara, Node 20 use karein.
- **Netlify par page 404:** plugin laga hai ya nahi check karein (`netlify.toml`),
  publish `.next` hona chahiye, purana `index.html` repo root me na ho.
- **Supabase data nahi aa raha:** env vars ke naam exact check karein, redeploy karein,
  schema+seed run hua ya nahi dekhein. Keys na hon to site demo mode me chalti rahegi.
- **Admin login nahi khul raha:** demo login upar diya hai; middleware demo cookie
  (`ss_demo_admin`) allow karta hai, Supabase session bhi.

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
