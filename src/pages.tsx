"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { CONFIG, money, catName, subName } from "./data";
import { useStore } from "./store";
import { ProductCard, Stars, Empty, useTitle, imgFallback } from "./components";
import { resolveImage } from "./images";
import { Icon } from "./icons";

const byTag=(products:any[],tag:string)=>products.filter((p:any)=>p.tags?.includes(tag));

export function HomePage(){
  useTitle("Men's Fashion, Cash on Delivery");
  const {products,categories,reviews,addReview,setToast}=useStore();
  const [now,setNow]=useState(Date.now());
  useEffect(()=>{const id=setInterval(()=>setNow(Date.now()),1000);return ()=>clearInterval(id)},[]);
  const deal=products.find((p:any)=>p.tags?.includes("deal"))||products[0];
  const midnight=new Date(); midnight.setHours(24,0,0,0);
  const diff=Math.max(0,midnight.getTime()-now);
  const hh=String(Math.floor(diff/3600000)).padStart(2,"0"),mm=String(Math.floor(diff/60000)%60).padStart(2,"0"),ss=String(Math.floor(diff/1000)%60).padStart(2,"0");
  const approved=reviews.filter((r:any)=>r.approved);
  return <main>
    <section className="hero"><div className="wrap hero-grid">
      <div>
        <Link className="offer-chip" href="/offers"><Icon name="ticket" size={19}/> Aaj ka offer <b>{CONFIG.couponCode}</b> code se extra {CONFIG.couponPercent}% OFF →</Link>
        <p className="eyebrow">Men's Fashion · COD Available</p>
        <h1>Dikhna hai <span className="gold">royal</span>, kharcha <span className="gold">smart</span>.</h1>
        <p style={{color:"#D8CFB8",maxWidth:520}}>Panjabi, gift combo, shirt, T-shirt, watch aur perfume — sab ek hi dukaan par. Pehle product haath me, phir paisa. Cash on Delivery pure Bangladesh me.</p>
        <div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:20}}>
          <Link className="btn" href="/shop">Abhi Shopping Karein</Link>
          <Link className="btn btn-outline" href="/gift-combo">Gift Combo Dekhein</Link>
        </div>
        <div className="hero-stats">
          <div><b>{products.length}+</b><span>Products</span></div>
          <div><b>{categories.length}</b><span>Categories</span></div>
          <div><b>COD</b><span>Paisa product milne par</span></div>
          <div><b>7 Din</b><span>Easy return</span></div>
        </div>
        <div className="trust">
          <div><Icon name="cash" size={22}/> Cash on Delivery<span>Paisa product milne par</span></div>
          <div><Icon name="truck" size={22}/> 2–5 Din Delivery<span>Dhaka {money(CONFIG.deliveryDhaka)} · Bahar {money(CONFIG.deliveryOutside)}</span></div>
          <div><Icon name="return" size={22}/> 7 Din Easy Return<span>Size exchange bhi hoga</span></div>
          <div><Icon name="shield" size={22}/> Quality Checked<span>Har parcel check karke pack</span></div>
        </div>
      </div>
      <div className="hero-collage">
        <img src={resolveImage("/images/img-01.jpg")} alt="Panjabi" onError={imgFallback}/>
        <img src={resolveImage("/images/img-02.jpg")} alt="Gift Combo" onError={imgFallback}/>
        <img src={resolveImage("/images/img-03.jpg")} alt="Watch" onError={imgFallback}/>
        <div className="float-card"><Icon name="spark" size={16}/> Bestseller<br/><b>{money(deal?.price||1100)}</b> <span className="mrp">{money(deal?.compareAt||1350)}</span> · Save {money((deal?.compareAt||1350)-(deal?.price||1100))}</div>
      </div>
    </div></section>

    <section className="section"><div className="wrap">
      <div className="section-head"><div><p className="eyebrow">Category Chunein</p><h2>Jo chahiye, ek tap me <span className="gold">wahi</span></h2></div>
      <Link className="view-all" href="/categories">Saari Categories →</Link></div>
      <div className="cat-grid">
        {categories.map((c:any)=>{const count=products.filter((p:any)=>p.category===c.slug).length;
          return <Link key={c.slug} href={`/category/${c.slug}`} className="cat-card">
            <img src={resolveImage(c.image)} alt={c.name} loading="lazy" onError={imgFallback}/>
            <div><h3 style={{margin:0}}>{c.name}</h3><span className="count-pill">{count} products →</span></div></Link>})}
      </div>
    </div></section>

    <section className="section" style={{paddingTop:0}}><div className="wrap">
      <div className="deal"><p className="eyebrow">Aaj ki Deal</p>
        <div className="two-col" style={{alignItems:"center"}}>
          <div><h2>{deal?.name}</h2><p style={{color:"#D8CFB8"}}>{deal?.description}</p>
            <p><span className="price" style={{fontSize:"1.8rem"}}>{money(deal?.price||0)}</span><span className="mrp">{money(deal?.compareAt||0)}</span> <span className="save">Save {money((deal?.compareAt||0)-(deal?.price||0))}</span></p>
            <div className="countdown"><div><b>{hh}</b>Hours</div><div><b>{mm}</b>Min</div><div><b>{ss}</b>Sec</div></div>
            <div style={{display:"flex",gap:10,flexWrap:"wrap"}}><Link className="btn" href={`/product/${deal?.slug}`}>Abhi Order Karein</Link>
            <Link className="btn btn-outline" href="/offers">Saare Offers</Link></div></div>
          <img src={resolveImage(deal?.image)} alt={deal?.name} style={{borderRadius:20,aspectRatio:"4/3",objectFit:"cover",width:"100%"}} onError={imgFallback}/>
        </div></div>
    </div></section>

    <section className="section" style={{paddingTop:0}}><div className="wrap"><CouponBand/></div></section>

    <section className="section band"><div className="wrap">
      <div className="section-head"><div><p className="eyebrow">Best Deals</p><h2>Aaj ke <span className="gold">best deals</span></h2></div>
      <Link className="view-all" href="/offers">Saare Offers →</Link></div>
      <div className="grid">{[...products].sort((a:any,b:any)=>(b.compareAt-b.price)-(a.compareAt-a.price)).slice(0,8).map((p:any)=><ProductCard key={p.id} p={p}/>)}</div>
      <p style={{textAlign:"center",marginTop:26}}><Link className="btn btn-outline" href="/shop">Saare Products Dekhein</Link></p>
    </div></section>

    <section className="section" style={{paddingTop:0}}><div className="wrap">
      <div className="section-head"><div><p className="eyebrow">New Arrivals</p><h2>Naya <span className="gold">collection</span></h2></div>
      <Link className="view-all" href="/new-arrivals">Sab Naya →</Link></div>
      <div className="carousel">{byTag(products,"new").concat(products.slice(10,14)).slice(0,8).map((p:any)=><ProductCard key={p.id} p={p}/>)}</div>
      <div className="section-head" style={{marginTop:40}}><div><p className="eyebrow">Best Sellers</p><h2>Sabse zyada <span className="gold">bikne wale</span></h2></div>
      <Link className="view-all" href="/best-sellers">Saare Best Sellers →</Link></div>
      <div className="carousel">{byTag(products,"best-seller").slice(0,8).map((p:any)=><ProductCard key={p.id} p={p}/>)}</div>
    </div></section>

    <section className="section band"><div className="wrap">
      <div className="section-head"><div><p className="eyebrow">Kyun StyleSpire</p><h2>Bharosa, bina <span className="gold">risk</span> ke</h2></div></div>
      <div className="why-grid">
        <div className="why-card"><span className="ic"><Icon name="cash" size={30}/></span><h3>Pehle product, phir paisa</h3><p className="muted">Cash on Delivery pure Bangladesh me — parcel haath me aane par hi payment.</p></div>
        <div className="why-card"><span className="ic"><Icon name="shield" size={30}/></span><h3>Quality checked packing</h3><p className="muted">Har order photo jaisa check karke pack hota hai, galat nikle to exchange.</p></div>
        <div className="why-card"><span className="ic"><Icon name="truck" size={30}/></span><h3>Tez delivery</h3><p className="muted">Dhaka 1–2 din ({money(CONFIG.deliveryDhaka)}), bahar 2–5 din ({money(CONFIG.deliveryOutside)}). {money(CONFIG.freeDeliveryAbove)}+ par free.</p></div>
        <div className="why-card"><span className="ic"><Icon name="return" size={30}/></span><h3>7 din easy return</h3><p className="muted">Size galat ho jaye to 7 din me exchange, bina jhanjhat WhatsApp par.</p></div>
      </div>
    </div></section>

    <section className="section"><div className="wrap">
      <div className="section-head"><div><p className="eyebrow">Reviews</p><h2>Customers kya <span className="gold">kehte hain</span></h2></div></div>
      <div className="carousel">{approved.map((r:any)=>
        <div key={r.id} className="review-card"><Stars n={r.rating}/><p>“{r.text}”</p><b>{r.name}</b><span className="verified"><Icon name="check" size={13}/> Verified Buyer</span><div className="muted">{r.product}</div></div>)}
      </div>
      <ReviewForm/>
    </div></section>

    <section className="section" style={{paddingTop:0}}><div className="wrap">
      <NewsletterBlock/>
    </div></section>

    <section className="section" style={{paddingTop:0}}><div className="wrap">
      <div className="section-head"><div><p className="eyebrow">Order Karna Aasan</p><h2>Order karna <span className="gold">bahut aasan</span> hai</h2></div>
      <Link className="view-all" href="/track-order">Order Track Karein →</Link></div>
      <div className="steps">
        <div className="step"><b>01</b><h3>Product aur size chunein</h3><p className="muted">Pasandida product par Buy Now dabayein, size M/L/XL select karein.</p></div>
        <div className="step"><b>02</b><h3>Naam, mobile, address bharein</h3><p className="muted">Checkout par details dalein. Coupon {CONFIG.couponCode} se extra {CONFIG.couponPercent}% discount.</p></div>
        <div className="step"><b>03</b><h3>Delivery par cash dein</h3><p className="muted">Hum call karke order confirm karenge. Product haath me aane par hi paisa.</p></div>
      </div>
    </div></section>
  </main>;
}

export function CouponBand(){
  const {setToast}=useStore();
  const copy=async()=>{ try{await navigator.clipboard.writeText(CONFIG.couponCode)}catch{}
    setToast(`Coupon code ${CONFIG.couponCode} copy ho gaya — checkout par lagayein`); };
  return <div className="coupon-band">
    <div><p className="eyebrow">Extra Discount</p>
      <h2>{CONFIG.couponCode} code se extra <span className="gold">{CONFIG.couponPercent}% OFF</span></h2>
      <p style={{color:"#D8CFB8",margin:0}}>Cart ya checkout par code lagayein, discount turant total me dikhega.</p></div>
    <div className="coupon-ticket"><span className="coupon-code">{CONFIG.couponCode}</span>
      <button className="btn btn-sm" onClick={copy}><Icon name="copy" size={17}/> Code Copy Karein</button></div>
  </div>;
}

export function NewsletterBlock(){
  const {addSubscriber,setToast}=useStore();
  const [email,setEmail]=useState("");
  const subscribe=()=>{ if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setToast("Sahi email likhein");return}
    addSubscriber(email); setEmail(""); setToast("Shukriya! Offers aapko email par milenge");
    fetch("/api/newsletter",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email})}).catch(()=>{}); };
  return <div className="newsletter-block">
    <p className="eyebrow">Offers Sabse Pehle</p>
    <h2>Naye design aur discount, <span className="gold">seedha email par</span></h2>
    <p style={{color:"#D8CFB8",maxWidth:560}}>Spam nahi, sirf kaam ke offers. {CONFIG.couponCode} code se pehle order par extra {CONFIG.couponPercent}% discount bhi milega.</p>
    <form className="newsletter-form" onSubmit={e=>{e.preventDefault();subscribe()}}>
      <input type="email" placeholder="Aapka email" value={email} onChange={e=>setEmail(e.target.value)} aria-label="Email" autoComplete="email"/>
      <button className="btn">Join Karein</button>
    </form>
  </div>;
}

export function ReviewForm(){
  const {addReview,setToast}=useStore();
  const [name,setName]=useState("");const [text,setText]=useState("");const [rating,setRating]=useState(5);
  return <form className="panel" style={{marginTop:22}} onSubmit={e=>{e.preventDefault();
    if(!name.trim()||!text.trim()){setToast("Naam aur review likhein");return}
    addReview({id:"r"+Date.now(),name,rating,text,product:"StyleSpire Collection",approved:false});
    fetch("/api/reviews",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,rating,text})}).catch(()=>{});
    setName("");setText("");setToast("Shukriya! Review approval ke baad dikhega");}}>
    <h3>Apna review likhein</h3>
    <div className="form-grid">
      <div className="field"><label>Naam</label><input value={name} onChange={e=>setName(e.target.value)}/></div>
      <div className="field"><label>Rating</label><select value={rating} onChange={e=>setRating(+e.target.value)}>{[5,4,3,2,1].map(n=><option key={n} value={n}>{n} star</option>)}</select></div>
    </div>
    <div className="field"><label>Review</label><textarea rows={3} value={text} onChange={e=>setText(e.target.value)}/></div>
    <button className="btn">Review Bhejein</button>
  </form>;
}

export function CategoriesPage(){
  useTitle("Categories");
  const {categories,products}=useStore();
  return <main className="wrap section">
    <p className="breadcrumb"><Link href="/">Home</Link> &gt; Categories</p>
    <p className="eyebrow">Saari Categories</p><h1>Category <span className="gold">chunein</span></h1>
    <div className="cat-grid" style={{marginTop:24}}>
      {categories.map((c:any)=><Link key={c.slug} href={`/category/${c.slug}`} className="cat-card">
        <img src={resolveImage(c.image)} alt={c.name} loading="lazy" onError={imgFallback}/>
        <div><h3 style={{margin:0}}>{c.name}</h3>{c.subs.length>0&&<span className="cat-subs">{c.subs.map((s:any)=>s.name).join(" · ")}</span>}<span className="count-pill">{products.filter((p:any)=>p.category===c.slug).length} products →</span></div></Link>)}
    </div></main>;
}

function applyFilters(list:any[],sp:URLSearchParams){
  let out=[...list];
  const sizes=sp.get("size")?.split(",").filter(Boolean)||[];
  const colors=sp.get("color")?.split(",").filter(Boolean)||[];
  const min=+(sp.get("min")||0), max=+(sp.get("max")||0);
  if(sizes.length) out=out.filter(p=>p.sizes?.some((s:string)=>sizes.includes(s)));
  if(colors.length) out=out.filter(p=>p.colours?.some((c:string)=>colors.includes(c)));
  if(min) out=out.filter(p=>p.price>=min);
  if(max) out=out.filter(p=>p.price<=max);
  if(sp.get("inStock")==="1") out=out.filter(p=>p.stock>0);
  const sort=sp.get("sort")||"default";
  if(sort==="price_asc") out.sort((a,b)=>a.price-b.price);
  if(sort==="price_desc") out.sort((a,b)=>b.price-a.price);
  if(sort==="newest") out.sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));
  if(sort==="bestselling") out.sort((a,b)=>(b.sold||0)-(a.sold||0));
  if(sort==="discount") out.sort((a,b)=>((b.compareAt-b.price)/b.compareAt)-((a.compareAt-a.price)/a.compareAt));
  return out;
}

export function ListingPage({title,base,crumb,catSlug}:{title:string;base:any[];crumb:any;catSlug?:string}){
  useTitle(title);
  const sp=useSearchParams(); const router=useRouter();
  const {categories,products}=useStore();
  const [sheet,setSheet]=useState(false);
  const list=useMemo(()=>applyFilters(base,new URLSearchParams(sp.toString())),[base,sp]);
  const cat=categories.find((c:any)=>c.slug===catSlug);
  const setParam=(key:string,value:string)=>{
    const next=new URLSearchParams(sp.toString());
    if(value) next.set(key,value); else next.delete(key);
    router.push(`?${next.toString()}`,{scroll:false});
  };
  const toggleList=(key:string,value:string)=>{
    const cur=(sp.get(key)||"").split(",").filter(Boolean);
    const next=cur.includes(value)?cur.filter(x=>x!==value):[...cur,value];
    setParam(key,next.join(","));
  };
  const allSizes=["M","L","XL","XXL"];
  const allColors=[...new Set(base.flatMap((p:any)=>p.colours||[]))] as string[];
  const filterUI=<div>
    <h3>Filters</h3>
    <h4>Size</h4>{allSizes.map(s=><label key={s}><input type="checkbox" checked={(sp.get("size")||"").split(",").includes(s)} onChange={()=>toggleList("size",s)}/>{s}</label>)}
    <h4>Colour</h4>{allColors.map(c=><label key={c}><input type="checkbox" checked={(sp.get("color")||"").split(",").includes(c)} onChange={()=>toggleList("color",c)}/>{c}</label>)}
    <h4>Price</h4>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
      <input type="number" inputMode="numeric" placeholder="Min" defaultValue={sp.get("min")||""} onBlur={e=>setParam("min",e.target.value)}/>
      <input type="number" inputMode="numeric" placeholder="Max" defaultValue={sp.get("max")||""} onBlur={e=>setParam("max",e.target.value)}/>
    </div>
    <h4>Availability</h4>
    <label><input type="checkbox" checked={sp.get("inStock")==="1"} onChange={e=>setParam("inStock",e.target.checked?"1":"")}/>Sirf stock me hai</label>
    <button className="btn btn-outline btn-block" style={{marginTop:16}} onClick={()=>router.push("?",{scroll:false})}>Filters Reset</button>
  </div>;
  return <main className="wrap section" style={{paddingTop:10}}>
    <p className="breadcrumb">{crumb}</p>
    {cat?<div className="cat-hero"><img src={resolveImage(cat.image)} alt="" onError={imgFallback}/>
      <div className="cat-hero-in"><p className="eyebrow">Category</p><h1>{title}</h1>
      <p>{cat.name} collection — premium quality, Cash on Delivery, 7 din easy return.</p>
      <span className="count-pill">{base.length} products</span></div></div>
    :<h1>{title}</h1>}
    {cat?.subs?.length>0&&<div className="chips">
      <Link className={`chip ${!sp.get("sub")&&typeof window!=="undefined"&&!window.location.pathname.split("/")[3]?"active":""}`} href={`/category/${cat.slug}`}>Sab {cat.name}</Link>
      {cat.subs.map((s:any)=><Link key={s.slug} className="chip" href={`/category/${cat.slug}/${s.slug}`}>{s.name}</Link>)}
    </div>}
    <div className="listing">
      <aside className="filters">{filterUI}</aside>
      <div>
        <div className="toolbar">
          <button className="btn btn-outline btn-sm" onClick={()=>setSheet(true)}><Icon name="settings" size={17}/> Filters</button>
          <span className="muted">{list.length} products</span>
          <select aria-label="Sort" value={sp.get("sort")||"default"} onChange={e=>setParam("sort",e.target.value)}>
            <option value="default">Sort: Default</option><option value="newest">Newest</option>
            <option value="price_asc">Price: Kam → Zyada</option><option value="price_desc">Price: Zyada → Kam</option>
            <option value="bestselling">Best Selling</option><option value="discount">Sabse Zyada Bachat</option>
          </select>
        </div>
        {list.length===0?<Empty text="Kuch nahi mila — filter badal kar try karein" cta="Saare Products" href="/shop"/>
        :<div className="grid">{list.map((p:any)=><ProductCard key={p.id} p={p}/>)}</div>}
        {cat&&base.length<=4&&<FewProductsExtras cat={cat} exclude={base}/>}
      </div>
    </div>
    {sheet&&<><div className="overlay" onClick={()=>setSheet(false)}/><div className="sheet">{filterUI}
      <button className="btn btn-block" style={{marginTop:14}} onClick={()=>setSheet(false)}>{list.length} Products Dekhein</button></div></>}
  </main>;
}

export function FewProductsExtras({cat,exclude}:{cat:any;exclude:any[]}){
  const {categories,products}=useStore();
  const ids=new Set(exclude.map((p:any)=>p.id));
  const also=[...products].filter((p:any)=>!ids.has(p.id))
    .sort((a:any,b:any)=>(b.compareAt-b.price)-(a.compareAt-a.price)).slice(0,4);
  const related=categories.filter((c:any)=>c.slug!==cat.slug).slice(0,4);
  return <div className="few-extras">
    <div className="wa-cta"><div><h3>{cat.name} me aur design chahiye?</h3>
      <p className="muted" style={{margin:0}}>WhatsApp par message karein — naye design aur size ki jaankari turant milegi.</p></div>
      <a className="btn" target="_blank" rel="noreferrer" href={`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Assalamu alaikum! "+cat.name+" ke aur design dikhayein.")}`}><Icon name="whatsapp" size={19}/> WhatsApp Karein</a></div>
    <h2 style={{marginTop:36}}>Related <span className="gold">Categories</span></h2>
    <div className="cat-grid" style={{marginTop:16}}>
      {related.map((c:any)=><Link key={c.slug} href={`/category/${c.slug}`} className="cat-card">
        <img src={resolveImage(c.image)} alt={c.name} loading="lazy" onError={imgFallback}/>
        <div><h3 style={{margin:0}}>{c.name}</h3><span className="count-pill">{products.filter((p:any)=>p.category===c.slug).length} products →</span></div></Link>)}
    </div>
    <h2 style={{marginTop:36}}>You may also <span className="gold">like</span></h2>
    <div className="grid" style={{marginTop:16}}>{also.map((p:any)=><ProductCard key={p.id} p={p}/>)}</div>
  </div>;
}

export function ShopPage(){ const {products}=useStore();
  return <ListingPage title="Saare Products" base={products} crumb={<><Link href="/">Home</Link> &gt; Shop</>}/>; }
export function CategoryPage({slug}:{slug:string}){ const {products,categories}=useStore();
  const cat=categories.find((c:any)=>c.slug===slug);
  if(!cat) return <main className="wrap section"><Empty icon="compass" text="Ye category nahi mili" cta="Categories Dekhein" href="/categories"/></main>;
  return <ListingPage title={cat.name} catSlug={slug} base={products.filter((p:any)=>p.category===slug)}
    crumb={<><Link href="/">Home</Link> &gt; <Link href="/categories">Categories</Link> &gt; {cat.name}</>}/>; }
export function SubCategoryPage({slug,subSlug}:{slug:string;subSlug:string}){ const {products,categories}=useStore();
  const cat=categories.find((c:any)=>c.slug===slug); const sub=cat?.subs.find((s:any)=>s.slug===subSlug);
  if(!cat||!sub) return <main className="wrap section"><Empty icon="compass" text="Ye category nahi mili" cta="Categories Dekhein" href="/categories"/></main>;
  return <ListingPage title={sub.name} catSlug={slug} base={products.filter((p:any)=>p.category===slug&&p.sub===subSlug)}
    crumb={<><Link href="/">Home</Link> &gt; <Link href="/categories">Categories</Link> &gt; <Link href={`/category/${slug}`}>{cat.name}</Link> &gt; {sub.name}</>}/>; }
export function CollectionPage({kind}:{kind:string}){ const {products}=useStore();
  const map:any={"new-arrivals":["New Arrivals",byTag(products,"new")],"best-sellers":["Best Sellers",byTag(products,"best-seller")],
    "offers":["Offers %",products.filter((p:any)=>p.compareAt>p.price)],"gift-combo":["Gift Combo",products.filter((p:any)=>p.category==="gift-combo")]};
  const [title,base]=map[kind]||["Shop",products];
  if(kind==="offers") return <><section className="offers-hero"><div className="wrap">
      <p className="eyebrow">Offers</p>
      <h1>Aaj ke <span className="gold">sabse bade offers</span></h1>
      <p style={{color:"#D8CFB8",maxWidth:560}}>Har product par discount, upar se {CONFIG.couponCode} code se extra {CONFIG.couponPercent}% OFF. Cash on Delivery, paisa product milne par.</p>
      <CouponBand/></div></section>
    <ListingPage title={title} base={base} crumb={<><Link href="/">Home</Link> &gt; {title}</>}/></>;
  return <ListingPage title={title} base={base} crumb={<><Link href="/">Home</Link> &gt; {title}</>}/>; }

export function SearchPage(){
  useTitle("Search");
  const sp=useSearchParams(); const router=useRouter(); const {products}=useStore();
  const q=(sp.get("q")||"").toLowerCase();
  const [input,setInput]=useState(sp.get("q")||"");
  const results=q?products.filter((p:any)=>(p.name+" "+catName(p.category)+" "+(p.category==="watch"?"ghadi watch":"")+" "+(p.category==="panjabi"?"kurta panjabi":"")).toLowerCase().includes(q)):products;
  return <main className="wrap section" style={{paddingTop:10}}>
    <p className="breadcrumb"><Link href="/">Home</Link> &gt; Search</p>
    <h1>Search <span className="gold">karein</span></h1>
    <form onSubmit={e=>{e.preventDefault();router.push(`/search?q=${encodeURIComponent(input)}`)}} style={{display:"flex",gap:10,margin:"18px 0"}}>
      <input placeholder="Kurta, shirt, ghadi, gift combo…" value={input} onChange={e=>setInput(e.target.value)} enterKeyHint="search" aria-label="Search"/>
      <button className="btn">Search</button></form>
    <p className="muted">{q?`"${sp.get("q")}" ke liye ${results.length} results`:"Saare products"}</p>
    {results.length===0?<Empty text="Kuch nahi mila — dusra naam try karein" cta="Shop Dekhein" href="/shop"/>
    :<div className="grid">{results.map((p:any)=><ProductCard key={p.id} p={p}/>)}</div>}
  </main>;
}

export function ProductPage({slug}:{slug:string}){
  const {products,addToCart,wishlist,toggleWish,reviews}=useStore();
  const router=useRouter();
  const p=products.find((x:any)=>x.slug===slug);
  const [size,setSize]=useState(""); const [colour,setColour]=useState(""); const [qty,setQty]=useState(1);
  const [tab,setTab]=useState("desc"); const [err,setErr]=useState(""); const [img,setImg]=useState(0);
  useTitle(p?p.name:"Product");
  useEffect(()=>{ if(p){ setColour(p.colours?.[0]||"");
    const ld=document.createElement("script"); ld.type="application/ld+json"; ld.id="product-jsonld";
    ld.textContent=JSON.stringify({"@context":"https://schema.org","@type":"Product",name:p.name,image:p.image,description:p.description,
      offers:{"@type":"Offer",priceCurrency:CONFIG.currencyCode,price:p.price,availability:p.stock>0?"https://schema.org/InStock":"https://schema.org/OutOfStock"}});
    document.head.appendChild(ld); return ()=>{document.getElementById("product-jsonld")?.remove()}; } },[slug]);
  if(!p) return <main className="wrap section"><Empty icon="compass" text="Ye product nahi mila" cta="Shop Dekhein" href="/shop"/></main>;
  const off=p.compareAt>p.price?Math.round((1-p.price/p.compareAt)*100):0;
  const needSize=p.sizes?.length>0;
  const validate=()=>{ if(needSize&&!size){setErr("Pehle size chunein");return false} setErr("");return true };
  const related=products.filter((x:any)=>x.category===p.category&&x.id!==p.id).slice(0,4);
  const gallery=[p.image,...products.filter((x:any)=>x.category===p.category&&x.id!==p.id).slice(0,2).map((x:any)=>x.image)];
  return <main className="wrap section" style={{paddingTop:10,paddingBottom:110}}>
    <p className="breadcrumb"><Link href="/">Home</Link> &gt; <Link href={`/category/${p.category}`}>{catName(p.category)}</Link>
      {p.sub&&<> &gt; <Link href={`/category/${p.category}/${p.sub}`}>{subName(p.category,p.sub)}</Link></>} &gt; {p.name}</p>
    <div className="product-grid">
      <div><div className="gallery-main"><img src={resolveImage(gallery[img])} alt={p.name} onError={imgFallback}/></div>
        <div className="thumbs">{gallery.map((g:string,i:number)=><button key={i} className={img===i?"active":""} onClick={()=>setImg(i)} aria-label={`Photo ${i+1}`}><img src={resolveImage(g)} alt="" onError={imgFallback}/></button>)}</div></div>
      <div>
        <span className="card-cat">{catName(p.category)}{p.sub?` · ${subName(p.category,p.sub)}`:""}</span>
        <h1 style={{fontSize:"clamp(1.7rem,4vw,2.6rem)"}}>{p.name}</h1>
        {p.realRating&&<><Stars n={p.rating}/> <span className="muted">({p.reviewsCount} reviews) · </span></>}<span className="muted">SKU {p.sku}</span>
        <p style={{margin:"14px 0"}}><span className="price" style={{fontSize:"1.9rem"}}>{money(p.price)}</span>
          {p.compareAt>p.price&&<><span className="mrp">{money(p.compareAt)}</span> <span className="off-badge" style={{position:"static"}}>{off}% OFF</span>
          <span className="save"> Save {money(p.compareAt-p.price)}</span></>}</p>
        {p.stock>0?(p.stock<=5?<p className="low">Sirf {p.stock} bache — jaldi order karein</p>:<p className="save">Stock me hai</p>):<p className="low">Sold out</p>}
        {needSize&&<><label>Size chunein <Link href="/size-guide" style={{color:"var(--gold2)",fontWeight:400}}>(Size guide)</Link></label>
          <div className="size-row">{p.sizes.map((s:string)=><button key={s} className={`size-btn ${size===s?"active":""}`} onClick={()=>{setSize(s);setErr("")}}>{s}</button>)}</div></>}
        {err&&<p className="err">{err}</p>}
        {p.colours?.length>0&&<><label style={{marginTop:16}}>Colour: {colour}</label>
          <div className="size-row">{p.colours.map((c:string)=><button key={c} className={`size-btn ${colour===c?"active":""}`} onClick={()=>setColour(c)}>{c}</button>)}</div></>}
        <label style={{marginTop:16}}>Quantity</label>
        <div className="qty"><button aria-label="Kam" onClick={()=>setQty(Math.max(1,qty-1))}>−</button><b style={{minWidth:34,textAlign:"center"}}>{qty}</b>
          <button aria-label="Zyada" onClick={()=>setQty(Math.min(10,qty+1))}>+</button></div>
        <div style={{display:"grid",gap:10,marginTop:20}}>
          <button className="btn btn-block" disabled={p.stock===0} onClick={()=>{if(validate())addToCart(p,size,colour,qty)}}>Add to Cart — {money(p.price*qty)}</button>
          <button className="btn btn-outline btn-block" disabled={p.stock===0} onClick={()=>{if(validate()){addToCart(p,size,colour,qty);router.push("/checkout")}}}>Buy Now (COD)</button>
          <button className="btn btn-outline btn-block" onClick={()=>toggleWish(p.id)}><Icon name="heart" size={19}/> {wishlist.includes(p.id)?"Wishlist me hai":"Wishlist me dalein"}</button>
        </div>
        <div className="info-box">
          <span className="info-line"><Icon name="truck" size={19}/> Delivery: Dhaka ke andar {money(CONFIG.deliveryDhaka)} (1–2 din) · Dhaka ke bahar {money(CONFIG.deliveryOutside)} (2–5 din)</span>
          <span className="info-line"><Icon name="cash" size={19}/> Cash on Delivery · bKash · Nagad</span>
          <span className="info-line"><Icon name="return" size={19}/> 7 din easy return / size exchange</span>
          <span className="info-line"><Icon name="phone" size={19}/> Hotline: <a href={`tel:${CONFIG.phone}`}>{CONFIG.phone}</a></span>
        </div>
      </div>
    </div>
    <div className="tabs">
      {[["desc","Description"],["features","Features"],["reviews","Reviews"],["delivery","Delivery & Return"]].map(([k,label])=>
        <button key={k} className={tab===k?"active":""} onClick={()=>setTab(k)}>{label}</button>)}
    </div>
    {tab==="desc"&&<p style={{maxWidth:760}}>{p.description}</p>}
    {tab==="features"&&<ul>{p.features.map((f:string)=><li key={f}>{f}</li>)}</ul>}
    {tab==="delivery"&&<p style={{maxWidth:760}}>Dhaka ke andar delivery charge {money(CONFIG.deliveryDhaka)}, bahar {money(CONFIG.deliveryOutside)}. {money(CONFIG.freeDeliveryAbove)} se upar order par delivery free. Product milne par cash dein, ya bKash/Nagad se pehle payment karein. 7 din ke andar size exchange / return (product unused ho).</p>}
    {tab==="reviews"&&<div>{reviews.filter((r:any)=>r.approved).slice(0,4).map((r:any)=>
      <div key={r.id} className="review-card" style={{marginBottom:12}}><Stars n={r.rating}/><p>“{r.text}”</p><b>{r.name}</b></div>)}<ReviewForm/></div>}
    {related.length>0&&<><h2 style={{marginTop:40}}>Ye bhi <span className="gold">pasand aayega</span></h2>
      <div className="grid" style={{marginTop:18}}>{related.map((x:any)=><ProductCard key={x.id} p={x}/>)}</div></>}
    <div className="sticky-buy">
      <div style={{flex:1}}><span className="price">{money(p.price)}</span>{p.compareAt>p.price&&<><span className="mrp">{money(p.compareAt)}</span><div className="save" style={{fontSize:".8rem"}}>Save {money(p.compareAt-p.price)} · COD</div></>}</div>
      <button className="btn btn-sm" disabled={p.stock===0} onClick={()=>{if(validate())addToCart(p,size,colour,qty);else window.scrollTo({top:0,behavior:"smooth"})}}>Add to Cart</button>
      <button className="btn btn-outline btn-sm" disabled={p.stock===0} onClick={()=>{if(validate()){addToCart(p,size,colour,qty);router.push("/checkout")}else window.scrollTo({top:0,behavior:"smooth"})}}>Buy Now</button>
    </div>
  </main>;
}

export function SimplePage({title,children}:{title:string;children:any}){
  useTitle(title);
  return <main className="wrap section" style={{maxWidth:860}}>
    <p className="breadcrumb"><Link href="/">Home</Link> &gt; {title}</p>
    <h1>{title}</h1><div style={{marginTop:18}}>{children}</div></main>;
}
export function AboutPage(){ return <SimplePage title="Hamare Baare Me">
  <p>StyleSpire Collection Dhaka, Mirpur se chalne wali men's fashion dukaan hai. Hum panjabi, gift combo, shirt, T-shirt, tracksuit, jersey, watch aur perfume Cash on Delivery par pure Bangladesh me bhejte hain.</p>
  <p>Hamara waada simple hai: photo jaisa product, quality check karke packing, aur paisa product haath me milne ke baad. {CONFIG.tagline}.</p>
  <div className="why-grid" style={{gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",margin:"22px 0"}}>
    <div className="why-card"><span className="ic"><Icon name="cash" size={28}/></span><h3>Cash on Delivery</h3><p className="muted">Paisa product haath me milne ke baad, pure Bangladesh me.</p></div>
    <div className="why-card"><span className="ic"><Icon name="shield" size={28}/></span><h3>Quality Checked</h3><p className="muted">Har parcel photo se mila kar, check karke pack hota hai.</p></div>
    <div className="why-card"><span className="ic"><Icon name="return" size={28}/></span><h3>7 Din Return</h3><p className="muted">Size galat ho jaye to 7 din me exchange, bina jhanjhat.</p></div>
  </div>
  <p className="foot-contact" style={{color:"inherit"}}>
    <span><Icon name="pin" size={17}/>{CONFIG.address}</span>
    <span><Icon name="phone" size={17}/>{CONFIG.phone}</span>
    <span><Icon name="mail" size={17}/>{CONFIG.email}</span></p>
  <Link className="btn" href="/shop">Shopping Shuru Karein</Link></SimplePage>; }
export function ContactPage(){
  const {addMessage,setToast}=useStore();
  const [form,setForm]=useState({name:"",phone:"",message:""});
  return <SimplePage title="Contact Karein">
    <div className="two-col">
      <div className="panel"><h3>Direct baat karein</h3>
        <p className="foot-contact" style={{color:"inherit"}}>
          <span><Icon name="phone" size={17}/>Hotline: <a href={`tel:${CONFIG.phone}`}>{CONFIG.phone}</a></span>
          <span><Icon name="whatsapp" size={17}/>WhatsApp: <a href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" rel="noreferrer">{CONFIG.phone}</a></span>
          <span><Icon name="mail" size={17}/>{CONFIG.email}</span>
          <span><Icon name="pin" size={17}/>{CONFIG.address}</span>
          <span><Icon name="clock" size={17}/>Subah 9 – Raat 10, har din</span></p>
        <p className="social-row light">
          <a href={CONFIG.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Icon name="facebook" size={20}/></a>
          <a href={CONFIG.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Icon name="instagram" size={20}/></a>
          <a href={CONFIG.socials.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><Icon name="youtube" size={20}/></a>
          <a href={CONFIG.socials.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok"><Icon name="tiktok" size={20}/></a>
          <a href={CONFIG.socials.telegram} target="_blank" rel="noreferrer" aria-label="Telegram"><Icon name="telegram" size={20}/></a></p></div>
      <form className="panel" onSubmit={e=>{e.preventDefault();
        if(!form.name.trim()||!/^01\d{9}$/.test(form.phone)||!form.message.trim()){setToast("Naam, sahi mobile (01XXXXXXXXX) aur message likhein");return}
        addMessage({...form,at:new Date().toISOString()});
        fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)}).catch(()=>{});
        setForm({name:"",phone:"",message:""});setToast("Message mil gaya! Hum jald reply karenge");}}>
        <h3>Message bhejein</h3>
        <div className="field"><label>Naam</label><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} autoComplete="name"/></div>
        <div className="field"><label>Mobile</label><input type="tel" inputMode="numeric" placeholder="01XXXXXXXXX" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} autoComplete="tel"/></div>
        <div className="field"><label>Message</label><textarea rows={4} value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/></div>
        <button className="btn btn-block">Bhejein</button></form>
    </div></SimplePage>; }
export function SizeGuidePage(){ return <SimplePage title="Size Guide">
  <div className="table-wrap"><table><thead><tr><th>Size</th><th>Chest (inch)</th><th>Length (inch)</th><th>Waist (inch)</th></tr></thead>
  <tbody>{[["M",38,27,32],["L",40,28,34],["XL",42,29,36],["XXL",44,30,38]].map(r=><tr key={r[0]}>{r.map((c,i)=><td key={i}>{c}</td>)}</tr>)}</tbody></table></div>
  <p style={{marginTop:16}}>Confusion ho to ek size bada lein, ya WhatsApp par apna height-weight bhejein — hum sahi size bata denge. Size galat ho jaye to 7 din me exchange free hai.</p></SimplePage>; }
export function FaqPage(){ const faqs=[
  ["Order kaise karun?","Product chunein, size select karein, checkout par naam-mobile-address bharein. Hum call karke confirm karenge."],
  ["Payment kaise hoga?","Cash on Delivery — product milne par cash dein. bKash/Nagad se pehle payment bhi kar sakte hain."],
  ["Delivery charge kitna hai?","Dhaka ke andar ৳70, bahar ৳130. ৳999 se upar order par delivery free."],
  ["Kitne din me milega?","Dhaka 1–2 din, Dhaka ke bahar 2–5 din."],
  ["Size galat ho gaya to?","7 din ke andar size exchange ho jayega, product unused hona chahiye."],
  ["Coupon kaise use karun?","Cart/checkout me SPIRE10 likhein, 10% discount mil jayega."]];
  return <SimplePage title="Aksar Puche Jane Wale Sawal">{faqs.map(([q,a])=>
    <details key={q} className="panel" style={{marginBottom:12}}><summary style={{fontWeight:800,cursor:"pointer"}}>{q}</summary><p className="muted">{a}</p></details>)}</SimplePage>; }
export function PolicyPage({kind}:{kind:string}){
  const map:any={
    delivery:["Delivery Policy",`Dhaka ke andar delivery charge ${money(CONFIG.deliveryDhaka)} (1–2 din), Dhaka ke bahar ${money(CONFIG.deliveryOutside)} (2–5 din). ${money(CONFIG.freeDeliveryAbove)} se upar ke order par delivery bilkul free. Order confirm karne ke liye hum call karte hain, isliye sahi mobile number dein. Courier par parcel dene ke baad tracking jaankari SMS/WhatsApp par milti hai.`],
    return:["Return / Exchange Policy","Product milne ke 7 din ke andar size exchange ya return ho sakta hai, agar product unused ho aur tag/packing salamat ho. Galat ya damaged product mile to delivery charge hum denge. Exchange ke liye WhatsApp par order number aur photo bhejein."],
    privacy:["Privacy Policy","Hum aapka naam, mobile aur address sirf order delivery ke liye use karte hain. Aapki jaankari kisi teesri party ko bechi nahi jati. Offers ke email sirf unhi ko jate hain jinhone newsletter join kiya ho."],
    terms:["Terms & Conditions","Order confirm hone ke baad hum call karke verify karte hain. Cash on Delivery me product milne par payment karna hota hai. Price aur offer bina notice badal sakte hain, lekin confirm order ki price wahi rahegi jo order ke time thi."]};
  const [title,body]=map[kind]||map.delivery;
  return <SimplePage title={title}><p style={{maxWidth:760}}>{body}</p>
    <p>Sawal ho to <Link href="/contact" style={{color:"var(--gold2)"}}>contact karein</Link> ya WhatsApp {CONFIG.phone}.</p></SimplePage>; }
export function NotFoundPage(){ useTitle("Page Nahi Mila");
  return <main className="wrap section"><Empty icon="compass" text="404 — Ye page nahi mila. Shayad link purana hai." cta="Home Par Jayein" href="/"/></main>; }
