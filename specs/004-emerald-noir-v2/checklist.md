# v2 Acceptance Checklist (owner, Dec 20 2026)
Rule: Section 1/2/3 me ek bhi FAIL = merge nahi, pehle fix. Har section PASS/FAIL/unverified final report me.

## 1 Backend
- [ ] Admin edit -> incognito storefront change dikhe
- [ ] Test COD order -> /admin/orders + stock kam + /track-order timeline
- [ ] Admin shipped status -> customer timeline update
- [ ] Data-source chip sach bole (Supabase connected / Local demo)
- [ ] SPIRE10 = 10% off, galat coupon clear error
- [ ] Server total proof (client price tamper se total nahi badle)

## 2 Live data safe
- [ ] Gift combo price ৳1,100 barkarar
- [ ] Test order cancel -> stock restore
- [ ] Koi "TEST - delete me" data bacha nahi

## 3 Security
- [ ] Logout /admin -> login redirect
- [ ] Demo login production me band, koi hint/credentials nahi
- [ ] Asli Supabase admin owner khud banayega (README steps)
- [ ] service_role key client bundle/GitHub me nahi

## 4 Design
- [ ] Emerald/champagne/coral palette, dark+light readable
- [ ] Brand name StyleSpire Collection har jagah
- [ ] SVG icons, emoji nahi
- [ ] Powered by Netlify badge nahi

## 5 Phone 360/390
- [ ] Koi page side-scroll nahi
- [ ] Navbar 1024/1280 par 1 line
- [ ] Bottom nav sirf mobile, checkout/admin par hidden
- [ ] Sticky add-to-cart kaam kare, WhatsApp overlap nahi
- [ ] Stray 1px line gayab

## 6 Pages/links
- [ ] Category -> /categories, category page sirf usi ke products, chhoti category blank nahi
- [ ] Card -> product, Back kaam kare
- [ ] Footer/nav links 404 nahi
- [ ] Categories last row orphan fix, text overlap nahi
- [ ] Custom filters, duplicate Filters button nahi

## 7 Motion/3D/loading
- [ ] Preloader <1s, session me ek baar
- [ ] Route progress bar
- [ ] Hero 3D mouse tilt, Deal 3D box pause button
- [ ] Phone smooth, reduced-motion respect

## 8 Sach (honesty)
- [ ] Fake 4.8 rating nahi
- [ ] Reviews real ya hidden
- [ ] Best sellers me 9 repeats nahi
- [ ] Stats real

## 9 Admin
- [ ] Login naya, demo creds nahi
- [ ] Chart real data / honest empty message
- [ ] CRUD kaam kare
- [ ] Phone par tables card view
- [ ] CSV export

## 10 Final
- [ ] Preview link (redesign/v2 branch)
- [ ] Main merge nahi, owner approval ke baad hi
- [ ] FAIL list + dependency report

## Phase A live proof (main, 2026-12-20) — FAILs found, fixed in v2 code
- Admin edit incognito: FAIL (localStorage only, API me product nahi)
- Order SS-20261220-9279 total 519 PASS; stock 10->10 FAIL; shipped timeline PASS
- Chip: FAIL ("Demo mode" label); coupon SPIRE10 -50 PASS, galat coupon error PASS
- Cleanup: order cancelled, DB 31 products no TEST, gift combo 1100 stock 18 PASS
- Supabase create_order stock-decrement function updated live: Success

## Performance fix (Lighthouse Performance 24)
- Images: data-URI map (src/images.ts 723KB) -> Supabase Storage public URLs product-images/img-01..14.jpg; FALLBACK storage img-01; no base64 in src (grep 0).
- Hero front image eager+fetchPriority high; all other imgs loading=lazy decoding=async; preconnect+dns-prefetch supabase domain; fonts display swap (already).
- Build PASS; First Load JS home ~138kB (before ~675kB), shared 103kB.
- Home HTML 88,503 bytes (before ~2.3MB), data:image count 0; /shop 30,815; /category/panjabi 31,325; /admin/login 16,223 — sab 200.
- API products image = storage URL, no embedded data.
- Note: storage bucket upload parent parallel kar raha hai; upload complete hue bina storage URL 400 dega — deploy se pehle 14 images verify karna.

## Performance fix route change (storage upload blocked)
- Supabase Storage bucket product-images PUBLIC ready, lekin browser file upload policy-denied (0 files, storage URL 400) — images storage par point NAHI karte (broken hota).
- Route change: base64 data server-only src/images-data.ts (640px q68, ~551KB JPEG) me, cached server API /api/images/img-01..14.jpg (image/jpeg, Cache-Control public max-age=31536000 immutable, ETag) se serve; client src/images.ts tiny resolver /images/img-XX.jpg -> /api/images/img-XX.jpg.
- Storage preconnect/dns-prefetch hataya; OG image site /api/images/img-02.jpg absolute.
- Storage migration baad me jab upload route available ho.
