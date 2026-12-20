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
