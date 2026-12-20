"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { CONFIG, money, catName, subName } from "./data";
import { useStore } from "./store";
import { ProductCard, Stars, Empty, useTitle, imgFallback, tiltHandlers, Swatches, SWATCH } from "./components";
import { resolveImage } from "./images";
import { Icon } from "./icons";

const byTag=(products:any[],tag:string)=>products.filter((p:any)=>p.tags?.includes(tag));

const baseName=(n:string)=>n.split(" - ")[0].trim();
/* Group colour variants (same base name) so best-sellers are distinct products. */
export function groupVariants(list:any[]){
  const map=new Map<string,any[]>();
  list.forEach((p:any)=>{const k=baseName(p.name).toLowerCase(); map.set(k,[...(map.get(k)||[]),p]);});
  return [...map.values()].map(v=>({p:v[0],variants:v}));
}
export function CountUp({to,suffix=""}:{to:number;suffix?:string}){
  const [n,setN]=useState(to); const ref=useRef<HTMLSpanElement>(null);
  useEffect(()=>{
    const el=ref.current; if(!el) return;
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){setN(to);return;}
    let raf=0; const io=new IntersectionObserver(es=>{ if(!es[0].isIntersecting) return; io.disconnect(); setN(0);
      const t0=performance.now();
      const tick=(t:number)=>{const k=Math.max(0,Math.min(1,(t-t0)/900)); setN(Math.round(to*(1-Math.pow(1-k,3)))); if(k<1) raf=requestAnimationFrame(tick);};
      raf=requestAnimationFrame(tick);
    },{threshold:.4});
    io.observe(el); return ()=>{io.disconnect(); if(raf) cancelAnimationFrame(raf);};
  },[to]);
  return <span ref={ref} style={{fontVariantNumeric:"tabular-nums"}}>{n}{suffix}</span>;
}
function Hero3D({deal}:{deal:any}){
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{ // touch devices: gentle idle sway
    const el=ref.current; if(!el) return;
    if(window.matchMedia("(pointer:fine)").matches||window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf=0; const t0=performance.now();
    const tick=(t:number)=>{const k=(t-t0)/1000;
      el.style.setProperty("--ry",`${(Math.sin(k*.7)*6).toFixed(2)}deg`);
      el.style.setProperty("--rx",`${(Math.cos(k*.55)*4).toFixed(2)}deg`);
      raf=requestAnimationFrame(tick);};
    raf=requestAnimationFrame(tick); return ()=>cancelAnimationFrame(raf);
  },[]);
  return <div className="hero-3d" ref={ref} data-spotlight {...tiltHandlers(10)} aria-label="StyleSpire Collection ke best products">
    <div className="hero-layer hero-layer-back"><img decoding="async" loading="lazy" src={resolveImage("/images/img-02.jpg")} alt="Gift Combo" onError={imgFallback}/></div>
    <div className="hero-layer hero-layer-mid"><img decoding="async" loading="lazy" src={resolveImage("/images/img-03.jpg")} alt="Watch" onError={imgFallback}/></div>
    <div className="hero-layer hero-layer-front">
      <img src={resolveImage(deal?.image||"/images/img-01.jpg")} alt={deal?.name||"Panjabi"} loading="eager" fetchPriority="high" decoding="async" onError={imgFallback}/>
      {deal&&<Link href={`/product/${deal.slug}`} className="float-card glass glow-border">
        <span className="eyebrow" style={{margin:0}}><Icon name="spark" size={14}/> Bestseller</span>
        <b>{deal.name}</b>
        <span style={{fontVariantNumeric:"tabular-nums"}}><b className="price">{money(deal.price)}</b>
        {deal.compareAt>deal.price&&<><span className="mrp">{money(deal.compareAt)}</span> <span className="save">Save {money(deal.compareAt-deal.price)}</span></>}</span>
      </Link>}
    </div>
  </div>;
}
function DealCube({items}:{items:any[]}){
  const [deg,setDeg]=useState(-18); const [paused,setPaused]=useState(false);
  const drag=useRef<{x:number;deg:number;vel:number;last:number}|null>(null);
  const vel=useRef(0);
  useEffect(()=>{ // slow auto-spin + inertia, paused on hover/focus/drag/reduced-motion
    if(paused||window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf=0,last=performance.now();
    const tick=(t:number)=>{const dt=Math.min(50,t-last);last=t;
      if(!drag.current){ vel.current*=Math.pow(.96,dt/16); setDeg(d=>d+dt*.012+vel.current*dt/16); }
      raf=requestAnimationFrame(tick);};
    raf=requestAnimationFrame(tick); return ()=>cancelAnimationFrame(raf);
  },[paused]);
  const faces=items.slice(0,4);
  if(!faces.length) return null;
  return <div className="cube-wrap" role="group" aria-label="Aaj ki deal ke products — drag karke ghumayein, arrow key bhi chalegi"
      tabIndex={0}
      onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}
      onFocus={()=>setPaused(true)} onBlur={()=>setPaused(false)}
      onKeyDown={e=>{if(e.key==="ArrowRight"){setDeg(d=>d+90);e.preventDefault();}if(e.key==="ArrowLeft"){setDeg(d=>d-90);e.preventDefault();}}}
      onPointerDown={e=>{drag.current={x:e.clientX,deg,vel:0,last:performance.now()};(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);}}
      onPointerMove={e=>{const d=drag.current; if(!d) return; const now=performance.now();
        const next=d.deg+(e.clientX-d.x)*.45; d.vel=(next-deg)/Math.max(1,now-d.last)*16; d.last=now; setDeg(next);}}
      onPointerUp={()=>{vel.current=drag.current?.vel||0;drag.current=null;}}
      onPointerCancel={()=>{drag.current=null;}}
      style={{touchAction:"pan-y",cursor:"grab"}}>
    <div className="cube" style={{transform:`rotateX(-8deg) rotateY(${deg}deg)`}}>
      {faces.map((p:any,i:number)=><div key={p.id} className="cube-face" style={{transform:`rotateY(${i*90}deg) translateZ(var(--cube-z,150px))`}}>
        <img decoding="async" src={resolveImage(p.image)} alt={p.name} loading="lazy" draggable={false} onError={imgFallback}/>
        <Link href={`/product/${p.slug}`} className="cube-label glass"><b>{p.name}</b><span className="price">{money(p.price)}</span></Link>
      </div>)}
    </div>
    <div className="cube-controls">
      <button className="icon-btn" aria-label="Deal cube peeche ghumayein" onClick={()=>setDeg(d=>d-90)}>‹</button>
      <span className="muted" style={{fontSize:".82rem"}}>Drag karke ghumayein</span>
      <button className="icon-btn" aria-label="Deal cube aage ghumayein" onClick={()=>setDeg(d=>d+90)}>›</button>
    </div>
  </div>;
}


export function HomePage(){
  useTitle("Men's Fashion, Cash on Delivery");
  const {products,categories,reviews}=useStore();
  const [now,setNow]=useState(Date.now());
  const [dealCat,setDealCat]=useState("all");
  useEffect(()=>{const id=setInterval(()=>setNow(Date.now()),1000);return ()=>clearInterval(id)},[]);
  const deal=products.find((p:any)=>p.tags?.includes("deal"))||products[0];
  const midnight=new Date(); midnight.setHours(24,0,0,0);
  const diff=Math.max(0,midnight.getTime()-now);
  const expired=diff<=1000;
  const hh=String(Math.floor(diff/3600000)).padStart(2,"0"),mm=String(Math.floor(diff/60000)%60).padStart(2,"0"),ss=String(Math.floor(diff/1000)%60).padStart(2,"0");
  const approved=reviews.filter((r:any)=>r.approved);
  const cubeItems=[deal,...products.filter((p:any)=>p.id!==deal?.id&&p.image!==deal?.image)
    .filter((p:any,i:number,a:any[])=>a.findIndex(x=>x.category===p.category)===i)].filter(Boolean).slice(0,4);
  const dealPool=[...products].sort((a:any,b:any)=>(b.compareAt-b.price)-(a.compareAt-a.price));
  const dealCats=["all",...categories.map((c:any)=>c.slug).filter((slug:string)=>dealPool.some((p:any)=>p.category===slug))].slice(0,8);
  const bestDeals=(dealCat==="all"?dealPool:dealPool.filter((p:any)=>p.category===dealCat)).slice(0,8);
  const bestGrouped=groupVariants([...byTag(products,"best-seller")].sort((a:any,b:any)=>(b.sold||0)-(a.sold||0))).slice(0,4);
  const trust:[string,string,string][]=[
    ["cash","Cash on Delivery","Paisa product milne par"],
    ["truck","2–5 Din Delivery",`Dhaka ${money(CONFIG.deliveryDhaka)} · Bahar ${money(CONFIG.deliveryOutside)}`],
    ["return","7 Din Easy Return","Size exchange bhi hoga"],
    ["shield","Quality Checked","Har parcel check karke pack"]];
  return <main>
    <section className="hero spotlight" data-spotlight><div className="wrap hero-grid">
      <div className="reveal">
        <Link className="offer-chip" href="/offers"><Icon name="ticket" size={19}/> Aaj ka offer <b>{CONFIG.couponCode}</b> code se extra {CONFIG.couponPercent}% OFF →</Link>
        <p className="eyebrow">Men's Fashion · COD Available</p>
        <h1>Dikhna hai <span className="gold">royal</span>, kharcha <span className="emerald-text" style={{fontStyle:"italic"}}>smart</span>.</h1>
        <p className="text2" style={{maxWidth:520}}>Panjabi, gift combo, shirt, T-shirt, watch aur perfume — sab ek hi dukaan par. Pehle product haath me, phir paisa. Cash on Delivery pure Bangladesh me.</p>
        <div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:20}}>
          <Link className="btn" href="/shop">Abhi Shopping Karein</Link>
          <Link className="btn btn-outline" href="/gift-combo">Gift Combo Dekhein</Link>
        </div>
        <div className="hero-stats">
          <div><b><CountUp to={products.length} suffix="+"/></b><span>Products</span></div>
          <div><b><CountUp to={categories.length}/></b><span>Categories</span></div>
          <div><b>7 Din</b><span>Easy return</span></div>
          <div><b>COD</b><span>Paisa product milne par</span></div>
        </div>
      </div>
      <Hero3D deal={deal}/>
    </div>
    <div className="wrap"><div className="trust">
      {trust.map(([icon,title,sub])=><div key={title} className="glass reveal" data-spotlight>
        <Icon name={icon} size={22}/> {title}<span>{sub}</span></div>)}
    </div></div></section>

    <section className="section"><div className="wrap">
      <div className="section-head reveal"><div><p className="eyebrow">Category Chunein</p><h2>Jo chahiye, ek tap me <span className="gold">wahi</span></h2></div>
      <Link className="view-all" href="/categories">Saari Categories →</Link></div>
      <div className="coverflow" role="list" aria-label="Categories">
        {categories.map((c:any)=>{const count=products.filter((p:any)=>p.category===c.slug).length;
          return <Link key={c.slug} href={`/category/${c.slug}`} className="cat-card tilt-card spotlight reveal" role="listitem" data-spotlight {...tiltHandlers(6)}>
            <img decoding="async" src={resolveImage(c.image)} alt={c.name} loading="lazy" onError={imgFallback}/>
            <div><h3 style={{margin:0}}>{c.name}</h3><span className="count-pill">{count} products <span aria-hidden="true">→</span></span></div></Link>})}
      </div>
    </div></section>

    <section className="section" style={{paddingTop:0}}><div className="wrap">
      <div className="deal glass glow-border spotlight reveal" data-spotlight><p className="eyebrow">Aaj ki Deal</p>
        <div className="two-col" style={{alignItems:"center"}}>
          <div><h2>{deal?.name}</h2><p className="text2">{deal?.description}</p>
            <p style={{fontVariantNumeric:"tabular-nums"}}><span className="price" style={{fontSize:"1.8rem"}}>{money(deal?.price||0)}</span><span className="mrp">{money(deal?.compareAt||0)}</span> <span className="save-pill">Save {money((deal?.compareAt||0)-(deal?.price||0))}</span></p>
            {expired
              ?<p className="low" role="status">Aaj ki deal khatam ho gayi — kal nayi deal aayegi. Tab tak <Link href="/offers" style={{color:"var(--emerald2)",fontWeight:800}}>offers dekhein</Link>.</p>
              :<><p className="muted" style={{marginBottom:6}}>Deal khatam hone me bacha hai:</p>
                <div className="countdown" aria-label={`Deal khatam hone me ${hh} ghante ${mm} minute`}><div><b>{hh}</b>Hours</div><div><b>{mm}</b>Min</div><div><b>{ss}</b>Sec</div></div></>}
            <div style={{display:"flex",gap:10,flexWrap:"wrap"}}><Link className="btn" href={`/product/${deal?.slug}`}>Abhi Order Karein</Link>
            <Link className="btn btn-outline" href="/offers">Saare Offers</Link></div></div>
          <DealCube items={cubeItems}/>
        </div></div>
    </div></section>

    <section className="section" style={{paddingTop:0}}><div className="wrap"><CouponBand/></div></section>

    <section className="section band"><div className="wrap">
      <div className="section-head reveal"><div><p className="eyebrow">Best Deals</p><h2>Aaj ke <span className="gold">best deals</span></h2></div>
      <Link className="view-all" href="/offers">Saare Offers →</Link></div>
      <div className="chips" role="group" aria-label="Deal category filter">
        {dealCats.map((slug:string)=><button key={slug} className={`chip ${dealCat===slug?"active":""}`}
          aria-pressed={dealCat===slug} onClick={()=>setDealCat(slug)}>{slug==="all"?"Sab Deals":catName(slug)}</button>)}
      </div>
      {bestDeals.length===0?<Empty text="Is category me abhi deal nahi hai" cta="Saare Offers" href="/offers"/>
      :<div className="grid">{bestDeals.map((p:any)=><ProductCard key={p.id} p={p}/>)}</div>}
      <p style={{textAlign:"center",marginTop:26}}><Link className="btn btn-outline" href="/shop">Saare Products Dekhein</Link></p>
    </div></section>

    <section className="section" style={{paddingTop:0}}><div className="wrap">
      <div className="section-head reveal"><div><p className="eyebrow">New Arrivals</p><h2>Naya <span className="gold">collection</span></h2></div>
      <Link className="view-all" href="/new-arrivals">Sab Naya →</Link></div>
      <div className="carousel">{groupVariants(byTag(products,"new").concat(products.slice(10,14))).slice(0,8)
        .map(({p,variants}:any)=><ProductCard key={p.id} p={p} variants={variants}/>)}</div>
      <div className="section-head reveal" style={{marginTop:40}}><div><p className="eyebrow">Best Sellers</p><h2>Sabse zyada <span className="gold">bikne wale</span></h2></div>
      <Link className="view-all" href="/best-sellers">Saare Best Sellers →</Link></div>
      <div className="grid">{bestGrouped.map(({p,variants}:any,i:number)=>
        <ProductCard key={p.id} p={p} rank={i+1} variants={variants}/>)}</div>
    </div></section>

    <section className="section band"><div className="wrap">
      <div className="section-head reveal"><div><p className="eyebrow">Kyun StyleSpire</p><h2>Bharosa, bina <span className="gold">risk</span> ke</h2></div></div>
      <div className="why-grid">
        <div className="why-card glass reveal" data-spotlight><span className="ic"><Icon name="cash" size={30}/></span><h3>Pehle product, phir paisa</h3><p className="muted">Cash on Delivery pure Bangladesh me — parcel haath me aane par hi payment.</p></div>
        <div className="why-card glass reveal" data-spotlight><span className="ic"><Icon name="shield" size={30}/></span><h3>Quality checked packing</h3><p className="muted">Har order photo jaisa check karke pack hota hai, galat nikle to exchange.</p></div>
        <div className="why-card glass reveal" data-spotlight><span className="ic"><Icon name="truck" size={30}/></span><h3>Tez delivery</h3><p className="muted">Dhaka 1–2 din ({money(CONFIG.deliveryDhaka)}), bahar 2–5 din ({money(CONFIG.deliveryOutside)}). {money(CONFIG.freeDeliveryAbove)}+ par free.</p></div>
        <div className="why-card glass reveal" data-spotlight><span className="ic"><Icon name="return" size={30}/></span><h3>7 din easy return</h3><p className="muted">Size galat ho jaye to 7 din me exchange, bina jhanjhat WhatsApp par.</p></div>
      </div>
    </div></section>

    <section className="section"><div className="wrap">
      <div className="section-head reveal"><div><p className="eyebrow">Reviews</p><h2>Customers kya <span className="gold">kehte hain</span></h2></div></div>
      {approved.length===0
        ?<div className="empty empty-state glass reveal"><div className="empty-ic"><Icon name="chat" size={34}/></div>
          <p>Abhi koi approved review nahi hai. Pehle customer bankar apna sachha review dein.</p>
          <Link className="btn" href="/shop">Shopping Karein</Link></div>
        :<div className="carousel">{approved.map((r:any)=>
          <div key={r.id} className="review-card glass reveal"><Stars n={r.rating}/><p>“{r.text}”</p><b>{r.name}</b><span className="verified"><Icon name="check" size={13}/> Verified Buyer</span><div className="muted">{r.product}</div></div>)}
        </div>}
      <ReviewForm/>
    </div></section>

    <section className="section" style={{paddingTop:0}}><div className="wrap">
      <NewsletterBlock/>
    </div></section>

    <section className="section" style={{paddingTop:0}}><div className="wrap">
      <div className="section-head reveal"><div><p className="eyebrow">Order Karna Aasan</p><h2>Order karna <span className="gold">bahut aasan</span> hai</h2></div>
      <Link className="view-all" href="/track-order">Order Track Karein →</Link></div>
      <div className="steps">
        <div className="steps-line" aria-hidden="true"><span/></div>
        <div className="step glass reveal"><b>01</b><h3>Product aur size chunein</h3><p className="muted">Pasandida product par Buy Now dabayein, size M/L/XL select karein.</p></div>
        <div className="step glass reveal"><b>02</b><h3>Naam, mobile, address bharein</h3><p className="muted">Checkout par details dalein. Coupon {CONFIG.couponCode} se extra {CONFIG.couponPercent}% discount.</p></div>
        <div className="step glass reveal"><b>03</b><h3>Delivery par cash dein</h3><p className="muted">Hum call karke order confirm karenge. Product haath me aane par hi paisa.</p></div>
      </div>
    </div></section>
  </main>;
}

export function CouponBand(){
  const {setToast}=useStore();
  const copy=async()=>{ try{await navigator.clipboard.writeText(CONFIG.couponCode)}catch{}
    setToast(`Coupon code ${CONFIG.couponCode} copy ho gaya — checkout par lagayein`); };
  return <div className="coupon-band glass glow-border spotlight reveal" data-spotlight>
    <div><p className="eyebrow">Extra Discount</p>
      <h2>{CONFIG.couponCode} code se extra <span className="gold">{CONFIG.couponPercent}% OFF</span></h2>
      <p className="text2" style={{margin:0}}>Cart ya checkout par code lagayein, discount turant total me dikhega.</p></div>
    <div className="coupon-ticket"><span className="ticket-punch punch-top" aria-hidden="true"/><span className="ticket-punch punch-bottom" aria-hidden="true"/><span className="coupon-code">{CONFIG.couponCode}</span>
      <button className="btn btn-sm" onClick={copy}><Icon name="copy" size={17}/> Code Copy Karein</button></div>
  </div>;
}

export function NewsletterBlock(){
  const {addSubscriber,setToast}=useStore();
  const [email,setEmail]=useState("");
  const subscribe=()=>{ if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setToast("Sahi email likhein");return}
    addSubscriber(email); setEmail(""); setToast("Shukriya! Offers aapko email par milenge");
    fetch("/api/newsletter",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email})}).catch(()=>{}); };
  return <div className="newsletter-block glass glow-border spotlight reveal" data-spotlight>
    <p className="eyebrow">Offers Sabse Pehle</p>
    <h2>Naye design aur discount, <span className="gold">seedha email par</span></h2>
    <p className="text2" style={{maxWidth:560}}>Spam nahi, sirf kaam ke offers. {CONFIG.couponCode} code se pehle order par extra {CONFIG.couponPercent}% discount bhi milega.</p>
    <form className="newsletter-form" onSubmit={e=>{e.preventDefault();subscribe()}}>
      <input type="email" placeholder="Aapka email" value={email} onChange={e=>setEmail(e.target.value)} aria-label="Email" autoComplete="email"/>
      <button className="btn">Join Karein</button>
    </form>
  </div>;
}

export function ReviewForm(){
  const {addReview,setToast}=useStore();
  const [name,setName]=useState("");const [text,setText]=useState("");const [rating,setRating]=useState(5);
  return <form className="panel glass reveal" style={{marginTop:22}} onSubmit={e=>{e.preventDefault();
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
    <p className="muted" style={{maxWidth:560}}>{categories.length} categories, {products.length} products — sab Cash on Delivery par.</p>
    <div className="cat-grid cat-grid-uniform" style={{marginTop:24}}>
      {categories.map((c:any)=><article key={c.slug}
          className={`cat-card tilt-card spotlight reveal ${c.slug==="gift-combo"?"cat-span-2":""}`} data-spotlight {...tiltHandlers(5)}>
        <Link href={`/category/${c.slug}`} aria-label={c.name}>
          <img decoding="async" src={resolveImage(c.image)} alt={c.name} loading="lazy" onError={imgFallback}/></Link>
        <div><h3 style={{margin:0}}><Link href={`/category/${c.slug}`}>{c.name}</Link></h3>
          {c.subs.length>0&&<span className="cat-subs" title={c.subs.map((x:any)=>x.name).join(", ")}>{c.subs.slice(0,2).map((sub:any)=>
            <Link key={sub.slug} className="chip chip-sm" href={`/category/${c.slug}/${sub.slug}`}>{sub.name}</Link>)}
            {c.subs.length>2&&<span className="chip chip-sm cat-more" aria-label={`Aur ${c.subs.length-2} sub-category`}>+{c.subs.length-2}</span>}</span>}
          <Link href={`/category/${c.slug}`} className="count-pill">{products.filter((x:any)=>x.category===c.slug).length} products <span aria-hidden="true">→</span></Link>
        </div></article>)}
    </div></main>;
}


type Params=Record<string,string|string[]|undefined>;
const toSP=(params?:Params)=>{const sp=new URLSearchParams();
  Object.entries(params||{}).forEach(([k,v])=>{if(v!==undefined)sp.set(k,Array.isArray(v)?v[0]:v)});return sp;};
function applyFilters(list:any[],sp:URLSearchParams){
  let out=[...list];
  const sizes=sp.get("size")?.split(",").filter(Boolean)||[];
  const colors=(sp.get("colour")||sp.get("color")||"").split(",").filter(Boolean);
  const min=+(sp.get("min")||0), max=+(sp.get("max")||0);
  if(sizes.length) out=out.filter(p=>p.sizes?.some((s:string)=>sizes.includes(s)));
  if(colors.length) out=out.filter(p=>p.colours?.some((c:string)=>colors.includes(c)));
  if(min) out=out.filter(p=>p.price>=min);
  if(max) out=out.filter(p=>p.price<=max);
  if(sp.get("inStock")==="1") out=out.filter(p=>p.stock>0);
  const sort=sp.get("sort")||"default";
  if(sort==="price_asc") out.sort((a,b)=>a.price-b.price);
  if(sort==="price_desc") out.sort((a,b)=>b.price-a.price);
  if(sort==="newest") out.sort((a,b)=>String(b.createdAt||"").localeCompare(String(a.createdAt||"")));
  if(sort==="bestselling") out.sort((a,b)=>(b.sold||0)-(a.sold||0));
  if(sort==="discount") out.sort((a,b)=>((b.compareAt-b.price)/Math.max(1,b.compareAt))-((a.compareAt-a.price)/Math.max(1,a.compareAt)));
  return out;
}
const LISTING_META:any={
  shop:["SAARI COLLECTION","Saare <i>Products</i>","Har category ek jagah — panjabi se perfume tak, COD par."],
  "new-arrivals":["NAYA COLLECTION","New <i>Arrivals</i>","Abhi-abhi aaye design: pehle aap dekhein, size khatam hone se pehle."],
  "best-sellers":["BEST SELLERS","Sabse zyada <i>pasand kiye gaye</i>","Sabse zyada bikne wale design, rank ke saath."],
  offers:["OFFERS","Aaj ke <i>offers</i>","Har product par discount, upar se SPIRE10 se extra 10% OFF."],
  "gift-combo":["GIFT COMBO","Gift <i>Combo</i>","Dene ke liye perfect set — packing ready, COD par bhejein."],
  search:["SEARCH","Search <i>karein</i>","Kurta, shirt, ghadi, gift combo — jo chahiye wahi milega."],
};
const PAGE_SIZE=12;
export function ListingPage({title,descriptor,crumb,catSlug,subSlug,hero,params,extra}:{title:string;descriptor:string;crumb:any;catSlug?:string;subSlug?:string;hero?:string;params?:Params;extra?:any}){
  useTitle(title);
  const router=useRouter();
  const {categories,products}=useStore();
  const [sheet,setSheet]=useState(false);
  const [density,setDensity]=useState(4);
  useEffect(()=>{const d=+(localStorage.getItem("ss-density")||4); if(d===3||d===4)setDensity(d);},[]);
  const sp=toSP(params);
  const base=useMemo(()=>{
    if(descriptor==="shop")return products;
    if(descriptor==="category")return products.filter((p:any)=>p.category===catSlug&&(!subSlug||p.sub===subSlug));
    if(descriptor==="new-arrivals")return [...byTag(products,"new")].sort((a:any,b:any)=>String(b.createdAt||"").localeCompare(String(a.createdAt||"")));
    if(descriptor==="best-sellers")return [...byTag(products,"best-seller")].sort((a:any,b:any)=>(b.sold||0)-(a.sold||0));
    if(descriptor==="offers")return products.filter((p:any)=>p.compareAt>p.price);
    if(descriptor==="gift-combo")return products.filter((p:any)=>p.category==="gift-combo");
    return products;
  },[products,descriptor,catSlug,subSlug]);
  const list=useMemo(()=>applyFilters(base,sp),[base,params]); // eslint-disable-line
  const page=Math.max(1,+(sp.get("page")||1));
  const shown=list.slice(0,page*PAGE_SIZE);
  const cat=categories.find((c:any)=>c.slug===catSlug);
  const setParam=(key:string,value:string)=>{
    const next=new URLSearchParams(sp.toString());
    if(value)next.set(key,value);else next.delete(key);
    if(key!=="page")next.delete("page");
    router.push(`?${next.toString()}`,{scroll:false});
  };
  const toggleList=(key:string,value:string)=>{
    const cur=(sp.get(key)||"").split(",").filter(Boolean);
    setParam(key,(cur.includes(value)?cur.filter(x=>x!==value):[...cur,value]).join(","));
  };
  const allSizes=["M","L","XL","XXL"];
  const colourCounts=new Map<string,number>();
  base.forEach((p:any)=>(p.colours||[]).forEach((c:string)=>colourCounts.set(c,(colourCounts.get(c)||0)+1)));
  const allColors=[...colourCounts.keys()];
  const maxPrice=Math.max(500,...base.map((p:any)=>p.price));
  const minPrice=Math.min(...base.map((p:any)=>p.price),maxPrice);
  const selSizes=(sp.get("size")||"").split(",").filter(Boolean);
  const selColors=(sp.get("colour")||sp.get("color")||"").split(",").filter(Boolean);
  const activeChips:[string,string,string][]=[
    ...selSizes.map((v:string)=>["size",v,`Size ${v}`] as [string,string,string]),
    ...selColors.map((v:string)=>["colour",v,v] as [string,string,string]),
    ...(sp.get("min")?[["min","","Min "+money(+sp.get("min")!)] as [string,string,string]]:[]),
    ...(sp.get("max")?[["max","","Max "+money(+sp.get("max")!)] as [string,string,string]]:[]),
    ...(sp.get("inStock")==="1"?[["inStock","","Stock me hai"] as [string,string,string]]:[]),
  ];
  const clearAll=()=>router.push("?",{scroll:false});
  const filterUI=<div className="filter-groups">
    <div className="filter-top"><h3>Filters</h3><button type="button" className="clear-all" onClick={clearAll}>Clear all</button></div>
    <details open className="filter-group"><summary>Size</summary>
      <div className="size-chips">{allSizes.map(sz=>{const exists=base.some((p:any)=>p.sizes?.includes(sz)&&p.stock>0);
        return <button key={sz} type="button" disabled={!exists} className={`size-chip ${selSizes.includes(sz)?"active":""}`}
          aria-pressed={selSizes.includes(sz)} onClick={()=>toggleList("size",sz)}>{sz}</button>})}</div></details>
    <details open className="filter-group"><summary>Colour</summary>
      <div className="colour-grid">{allColors.map(c=>
        <button key={c} type="button" title={`${c} (${colourCounts.get(c)})`} aria-label={`${c}, ${colourCounts.get(c)} products`}
          aria-pressed={selColors.includes(c)} className={`colour-swatch ${selColors.includes(c)?"active":""}`}
          style={{background:SWATCH[c]||"var(--surface2)"}} onClick={()=>toggleList("colour",c)}/>)}</div></details>
    <details open className="filter-group"><summary>Price</summary>
      <div className="price-ranges">
        <input type="range" min={minPrice} max={maxPrice} step={50} aria-label="Minimum price range"
          value={+(sp.get("min")||minPrice)} onChange={e=>setParam("min",+e.target.value<=minPrice?"":e.target.value)}/>
        <input type="range" min={minPrice} max={maxPrice} step={50} aria-label="Maximum price range"
          value={+(sp.get("max")||maxPrice)} onChange={e=>setParam("max",+e.target.value>=maxPrice?"":e.target.value)}/>
      </div>
      <div className="price-inputs">
        <label><span>৳</span><input type="number" inputMode="numeric" aria-label="Minimum price" placeholder={String(minPrice)}
          defaultValue={sp.get("min")||""} onBlur={e=>setParam("min",e.target.value)}/></label>
        <label><span>৳</span><input type="number" inputMode="numeric" aria-label="Maximum price" placeholder={String(maxPrice)}
          defaultValue={sp.get("max")||""} onBlur={e=>setParam("max",e.target.value)}/></label>
      </div></details>
    <details className="filter-group"><summary>Availability</summary>
      <button type="button" role="switch" aria-checked={sp.get("inStock")==="1"} className={`switch-row ${sp.get("inStock")==="1"?"on":""}`}
        onClick={()=>setParam("inStock",sp.get("inStock")==="1"?"":"1")}>
        <span className="switch-track" aria-hidden="true"><span/></span> Sirf stock me hai</button></details>
  </div>;
  const meta=hero?LISTING_META[hero]:null;
  const eyebrow=meta?meta[0]:"CATEGORY";
  const h1html=meta?meta[1]:title;
  const sub=meta?meta[2]:`${title} collection — premium quality, Cash on Delivery, 7 din easy return.`;
  return <main className="wrap listing-main">
    <p className="breadcrumb">{crumb}</p>
    <div className="listing-head">
      <div><p className="eyebrow eyebrow-champagne">{eyebrow}</p>
        <h1 dangerouslySetInnerHTML={{__html:h1html.replace(/<i>(.*?)<\/i>/,'<span class="gold">$1</span>')}}/>
        <p className="listing-sub">{sub}</p></div>
      <span className="count-pill listing-count">{base.length} products</span>
    </div>
    {extra}
    {cat?.subs?.length>0&&<div className="chips sub-chips">
      <Link className={`chip ${!subSlug?"active":""}`} href={`/category/${cat.slug}`}>Sab {cat.name}</Link>
      {cat.subs.map((sub:any)=><Link key={sub.slug} className={`chip ${subSlug===sub.slug?"active":""}`}
        href={`/category/${cat.slug}/${sub.slug}`}>{sub.name}</Link>)}
    </div>}
    <div className="listing">
      <aside className="filters glass">{filterUI}</aside>
      <div className="listing-body">
        <div className="toolbar glass">
          <span className="showing">Showing {shown.length} of {list.length}</span>
          <nav className="toolbar-cats" aria-label="Categories">
            <Link href="/shop" className={descriptor==="shop"?"active":""}>All</Link>
            {categories.map((c:any)=><Link key={c.slug} href={`/category/${c.slug}`}
              className={catSlug===c.slug?"active":""}>{c.name}</Link>)}
          </nav>
          <button className="btn btn-outline btn-sm filters-btn" onClick={()=>setSheet(true)}>
            <Icon name="settings" size={16}/> Filters{activeChips.length>0&&` (${activeChips.length})`}</button>
          <div className="density" role="group" aria-label="Grid columns">
            {[3,4].map(n=><button key={n} type="button" aria-pressed={density===n} className={density===n?"active":""}
              onClick={()=>{setDensity(n);try{localStorage.setItem("ss-density",String(n))}catch{}}}>{n}</button>)}
          </div>
          <select aria-label="Sort" className="sort-select" value={sp.get("sort")||"default"} onChange={e=>setParam("sort",e.target.value)}>
            <option value="default">Sort: Default</option><option value="newest">Newest</option>
            <option value="price_asc">Price: Kam → Zyada</option><option value="price_desc">Price: Zyada → Kam</option>
            <option value="bestselling">Best Selling</option><option value="discount">Sabse Zyada Bachat</option>
          </select>
        </div>
        {activeChips.length>0&&<div className="chips active-chips" aria-label="Lage hue filters">
          {activeChips.map(([key,val,label])=><button key={key+val} className="chip active"
            aria-label={`${label} filter hatayein`}
            onClick={()=>val?toggleList(key,val):setParam(key,"")}>{label} <Icon name="close" size={13}/></button>)}
          <button className="chip" onClick={clearAll}>Sab Clear</button>
        </div>}
        {list.length===0?<div className="empty empty-state glass">
            <div className="empty-ic"><Icon name="search" size={32}/></div>
            <h3>Koi product nahi mila</h3><p>Filter badal kar try karein, ya ye categories dekhein:</p>
            <div className="chips" style={{justifyContent:"center"}}>
              {categories.slice(0,4).map((c:any)=><Link key={c.slug} className="chip" href={`/category/${c.slug}`}>{c.name}</Link>)}
            </div>
            <button className="btn" onClick={clearAll}>Clear filters</button></div>
        :<><div className={`grid listing-grid cols-${density}`}>{shown.map((p:any,i:number)=>
            <ProductCard key={p.id} p={p}
              rank={descriptor==="best-sellers"&&!activeChips.length&&(sp.get("sort")||"default")==="default"?i+1:undefined}
              badge={descriptor==="new-arrivals"?"NEW":undefined}/>)}</div>
          {shown.length<list.length&&<p className="load-more">
            <button className="btn btn-outline" onClick={()=>setParam("page",String(page+1))}>
              Load more ({list.length-shown.length} aur)</button></p>}
        </>}
        {cat&&base.length<=4&&<FewProductsExtras cat={cat} exclude={base}/>}
      </div>
    </div>
    {sheet&&<><div className="overlay" onClick={()=>setSheet(false)}/><div className="sheet glass">{filterUI}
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
    <div className="wa-cta glass glow-border"><div><h3>{cat.name} me aur design chahiye?</h3>
      <p className="muted" style={{margin:0}}>WhatsApp par message karein — naye design aur size ki jaankari turant milegi.</p></div>
      <a className="btn" target="_blank" rel="noreferrer" href={`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Assalamu alaikum! "+cat.name+" ke aur design dikhayein.")}`}><Icon name="whatsapp" size={19}/> WhatsApp Karein</a></div>
    <h2 style={{marginTop:32}}>Related <span className="gold">Categories</span></h2>
    <div className="cat-grid" style={{marginTop:14}}>
      {related.map((c:any)=><Link key={c.slug} href={`/category/${c.slug}`} className="cat-card tilt-card spotlight" data-spotlight {...tiltHandlers(5)}>
        <img decoding="async" src={resolveImage(c.image)} alt={c.name} loading="lazy" onError={imgFallback}/>
        <div><h3 style={{margin:0}}>{c.name}</h3><span className="count-pill">{products.filter((p:any)=>p.category===c.slug).length} products →</span></div></Link>)}
    </div>
    <h2 style={{marginTop:32}}>You may also <span className="gold">like</span></h2>
    <div className="grid" style={{marginTop:14}}>{also.map((p:any)=><ProductCard key={p.id} p={p}/>)}</div>
  </div>;
}

export function ShopPage({params}:{params?:Params}){ 
  return <ListingPage hero="shop" descriptor="shop" title="Saare Products" params={params} crumb={<><Link href="/">Home</Link> &gt; Shop</>}/>; }
export function CategoryPage({slug,params}:{slug:string;params?:Params}){ const {categories}=useStore();
  const cat=categories.find((c:any)=>c.slug===slug);
  if(!cat) return <main className="wrap section"><Empty icon="compass" text="Ye category nahi mili" cta="Categories Dekhein" href="/categories"/></main>;
  return <ListingPage title={cat.name} descriptor="category" catSlug={slug} params={params}
    crumb={<><Link href="/">Home</Link> &gt; <Link href="/categories">Categories</Link> &gt; {cat.name}</>}/>; }
export function SubCategoryPage({slug,subSlug,params}:{slug:string;subSlug:string;params?:Params}){ const {categories}=useStore();
  const cat=categories.find((c:any)=>c.slug===slug); const sub=cat?.subs.find((s:any)=>s.slug===subSlug);
  if(!cat||!sub) return <main className="wrap section"><Empty icon="compass" text="Ye category nahi mili" cta="Categories Dekhein" href="/categories"/></main>;
  return <ListingPage title={sub.name} descriptor="category" catSlug={slug} subSlug={subSlug} params={params}
    crumb={<><Link href="/">Home</Link> &gt; <Link href="/categories">Categories</Link> &gt; <Link href={`/category/${slug}`}>{cat.name}</Link> &gt; {sub.name}</>}/>; }
export function CollectionPage({kind,params}:{kind:string;params?:Params}){
  const map:any={"new-arrivals":"New Arrivals","best-sellers":"Best Sellers","offers":"Offers","gift-combo":"Gift Combo"};
  const title=map[kind]||"Shop";
  return <ListingPage hero={kind} descriptor={kind} title={title} params={params}
    extra={kind==="offers"?<div className="offers-coupon"><CouponBand/></div>:undefined}
    crumb={<><Link href="/">Home</Link> &gt; {title}</>}/>; }

export function SearchPage({params}:{params?:Params}){
  useTitle("Search");
  const router=useRouter(); const {products,categories}=useStore();
  const sp=toSP(params); const q=(sp.get("q")||"").toLowerCase();
  const [input,setInput]=useState(sp.get("q")||"");
  const results=q?products.filter((p:any)=>(p.name+" "+catName(p.category)+" "+(p.category==="watch"?"ghadi watch":"")+" "+(p.category==="panjabi"?"kurta panjabi":"")).toLowerCase().includes(q)):products;
  const page=Math.max(1,+(sp.get("page")||1)); const shown=results.slice(0,page*PAGE_SIZE);
  return <main className="wrap listing-main">
    <p className="breadcrumb"><Link href="/">Home</Link> &gt; Search</p>
    <div className="listing-head"><div><p className="eyebrow eyebrow-champagne">SEARCH</p>
      <h1>Search <span className="gold">karein</span></h1>
      <p className="listing-sub">Kurta, shirt, ghadi, gift combo — naam likhein, product milega.</p></div>
      <span className="count-pill listing-count">{results.length} products</span></div>
    <form onSubmit={e=>{e.preventDefault();router.push(`/search?q=${encodeURIComponent(input)}`)}} className="search-form">
      <input placeholder="Kurta, shirt, ghadi, gift combo…" value={input} onChange={e=>setInput(e.target.value)} enterKeyHint="search" aria-label="Search"/>
      <button className="btn">Search</button></form>
    <div className="chips">{["Panjabi","Gift Combo","Shirt","Watch","Perfume"].map(x=>
      <button key={x} className="chip" onClick={()=>router.push(`/search?q=${encodeURIComponent(x)}`)}>{x}</button>)}</div>
    <p className="muted showing">{q?`"${sp.get("q")}" ke liye Showing ${shown.length} of ${results.length}`:`Showing ${shown.length} of ${results.length}`}</p>
    {results.length===0?<div className="empty empty-state glass"><div className="empty-ic"><Icon name="search" size={32}/></div>
        <h3>Koi product nahi mila</h3><p>Dusra naam try karein, ya ye categories dekhein:</p>
        <div className="chips" style={{justifyContent:"center"}}>{categories.slice(0,4).map((c:any)=>
          <Link key={c.slug} className="chip" href={`/category/${c.slug}`}>{c.name}</Link>)}</div>
        <Link className="btn" href="/shop">Clear filters</Link></div>
    :<><div className="grid listing-grid cols-4">{shown.map((p:any)=><ProductCard key={p.id} p={p}/>)}</div>
      {shown.length<results.length&&<p className="load-more"><button className="btn btn-outline"
        onClick={()=>router.push(`/search?${new URLSearchParams({...Object.fromEntries(sp),page:String(page+1)})}`,{scroll:false})}>
        Load more ({results.length-shown.length} aur)</button></p>}</>}
  </main>;
}

export function ProductPage({slug}:{slug:string}){
  const {products,addToCart,wishlist,toggleWish,reviews}=useStore();
  const router=useRouter();
  const p=products.find((x:any)=>x.slug===slug);
  const [size,setSize]=useState(""); const [colour,setColour]=useState(""); const [qty,setQty]=useState(1);
  const [tab,setTab]=useState("desc"); const [err,setErr]=useState(""); const [img,setImg]=useState(0); const touchX=useRef(0); const [zoom,setZoom]=useState(false);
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
      <div><div className={`gallery-main tilt-card spotlight ${zoom?"zoomed":""}`} data-spotlight {...tiltHandlers(5)}
          onMouseEnter={()=>setZoom(true)} onMouseLeave={()=>setZoom(false)}
          onTouchStart={e=>{touchX.current=e.touches[0].clientX}}
          onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-touchX.current;
            if(Math.abs(dx)>42) setImg(i=>Math.min(gallery.length-1,Math.max(0,i+(dx<0?1:-1))));}}>
          <img decoding="async" loading="lazy" src={resolveImage(gallery[img])} alt={p.name} onError={imgFallback}
            style={zoom?{transform:"scale(1.6)",transformOrigin:"var(--mx,50%) var(--my,50%)"}:{transition:"transform .35s ease"}}/>
          {off>0&&<span className="off-badge">{off}% OFF</span>}
        </div>
        {gallery.length>1&&<div className="thumbs">{gallery.map((g:string,i:number)=><button key={i} className={img===i?"active":""} onClick={()=>setImg(i)} aria-label={`Photo ${i+1}`} aria-pressed={img===i}><img decoding="async" loading="lazy" src={resolveImage(g)} alt="" onError={imgFallback}/></button>)}</div>}
        <p className="muted" style={{fontSize:".85rem"}}>Photo par hover karein zoom ke liye, mobile par swipe karein.</p></div>
      <div className="product-info-sticky">
        <span className="card-cat">{catName(p.category)}{p.sub?` · ${subName(p.category,p.sub)}`:""}</span>
        <h1 style={{fontSize:"clamp(1.7rem,4vw,2.6rem)"}}>{p.name}</h1>
        {p.realRating&&<><Stars n={p.rating}/> <span className="muted">({p.reviewsCount} reviews) · </span></>}<span className="muted">SKU {p.sku}</span>
        <p style={{margin:"14px 0",fontVariantNumeric:"tabular-nums"}}><span className="price" style={{fontSize:"1.9rem"}}>{money(p.price)}</span>
          {p.compareAt>p.price&&<><span className="mrp">{money(p.compareAt)}</span> <span className="off-badge" style={{position:"static"}}>{off}% OFF</span>
          <span className="save-pill">Save {money(p.compareAt-p.price)}</span></>}</p>
        {p.stock>0?(p.stock<=5?<p className="low">Sirf {p.stock} bache — jaldi order karein</p>:<p className="save">Stock me hai</p>):<p className="low">Sold out</p>}
        {needSize&&<><label>Size chunein <Link href="/size-guide" style={{color:"var(--emerald2)",fontWeight:400}}>(Size guide)</Link></label>
          <div className="size-row">{p.sizes.map((s:string)=><button key={s} className={`size-btn ${size===s?"active":""}`} aria-pressed={size===s} onClick={()=>{setSize(s);setErr("")}}>{s}</button>)}</div></>}
        {err&&<p className="err">{err}</p>}
        {p.colours?.length>0&&<><label style={{marginTop:16}}>Colour: {colour}</label>
          <div style={{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}}>
            <Swatches colours={p.colours} active={colour} onPick={setColour}/>
            <div className="size-row" style={{margin:0}}>{p.colours.map((c:string)=><button key={c} className={`size-btn ${colour===c?"active":""}`} aria-pressed={colour===c} onClick={()=>setColour(c)}>{c}</button>)}</div>
          </div></>}
        <label style={{marginTop:16}}>Quantity</label>
        <div className="qty glass"><button aria-label="Kam" onClick={()=>setQty(Math.max(1,qty-1))}>−</button><b style={{minWidth:34,textAlign:"center"}}>{qty}</b>
          <button aria-label="Zyada" onClick={()=>setQty(Math.min(10,qty+1))}>+</button></div>
        <div style={{display:"grid",gap:10,marginTop:20}}>
          <button className="btn btn-block" disabled={p.stock===0} onClick={()=>{if(validate())addToCart(p,size,colour,qty)}}>Add to Cart — {money(p.price*qty)}</button>
          <button className="btn btn-outline btn-block" disabled={p.stock===0} onClick={()=>{if(validate()){addToCart(p,size,colour,qty);router.push("/checkout")}}}>Buy Now (COD)</button>
          <button className="btn btn-outline btn-block" onClick={()=>toggleWish(p.id)}><Icon name="heart" size={19}/> {wishlist.includes(p.id)?"Wishlist me hai":"Wishlist me dalein"}</button>
        </div>
        <div className="info-box glass glow-border">
          <span className="info-line"><Icon name="truck" size={19}/> Delivery: Dhaka ke andar {money(CONFIG.deliveryDhaka)} (1–2 din) · Dhaka ke bahar {money(CONFIG.deliveryOutside)} (2–5 din)</span>
          <span className="info-line"><Icon name="cash" size={19}/> Cash on Delivery · bKash · Nagad</span>
          <span className="info-line"><Icon name="return" size={19}/> 7 din easy return / size exchange</span>
          <span className="info-line"><Icon name="phone" size={19}/> Hotline: <a href={`tel:${CONFIG.phone}`}>{CONFIG.phone}</a></span>
        </div>
      </div>
    </div>
    <div className="tabs" role="tablist" aria-label="Product jaankari">
      {[["desc","Description"],["features","Features"],["reviews","Reviews"],["delivery","Delivery & Return"]].map(([k,label])=>
        <button key={k} role="tab" aria-selected={tab===k} className={tab===k?"active":""} onClick={()=>setTab(k)}>{label}</button>)}
    </div>
    {tab==="desc"&&<p style={{maxWidth:760}}>{p.description}</p>}
    {tab==="features"&&<ul>{p.features.map((f:string)=><li key={f}>{f}</li>)}</ul>}
    {tab==="delivery"&&<p style={{maxWidth:760}}>Dhaka ke andar delivery charge {money(CONFIG.deliveryDhaka)}, bahar {money(CONFIG.deliveryOutside)}. {money(CONFIG.freeDeliveryAbove)} se upar order par delivery free. Product milne par cash dein, ya bKash/Nagad se pehle payment karein. 7 din ke andar size exchange / return (product unused ho).</p>}
    {tab==="reviews"&&<div>{reviews.filter((r:any)=>r.approved).slice(0,4).map((r:any)=>
      <div key={r.id} className="review-card glass" style={{marginBottom:12}}><Stars n={r.rating}/><p>“{r.text}”</p><b>{r.name}</b></div>)}<ReviewForm/></div>}
    {related.length>0&&<><h2 style={{marginTop:40}}>Ye bhi <span className="gold">pasand aayega</span></h2>
      <div className="grid" style={{marginTop:18}}>{related.map((x:any)=><ProductCard key={x.id} p={x}/>)}</div></>}
    <div className="sticky-buy glass glow-border">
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
export function AboutPage(){ const {products,categories}=useStore(); return <SimplePage title="Hamare Baare Me">
  <p><span className="data-chip">{products.length} products</span> <span className="data-chip">{categories.length} categories</span> <span className="data-chip">COD pure Bangladesh</span></p>
  <p>StyleSpire Collection Dhaka, Mirpur se chalne wali men's fashion dukaan hai. Hum panjabi, gift combo, shirt, T-shirt, tracksuit, jersey, watch aur perfume Cash on Delivery par pure Bangladesh me bhejte hain.</p>
  <p>Hamara waada simple hai: photo jaisa product, quality check karke packing, aur paisa product haath me milne ke baad. {CONFIG.tagline}.</p>
  <div className="why-grid" style={{gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",margin:"22px 0"}}>
    <div className="why-card glass reveal"><span className="ic"><Icon name="cash" size={28}/></span><h3>Cash on Delivery</h3><p className="muted">Paisa product haath me milne ke baad, pure Bangladesh me.</p></div>
    <div className="why-card glass reveal"><span className="ic"><Icon name="shield" size={28}/></span><h3>Quality Checked</h3><p className="muted">Har parcel photo se mila kar, check karke pack hota hai.</p></div>
    <div className="why-card glass reveal"><span className="ic"><Icon name="return" size={28}/></span><h3>7 Din Return</h3><p className="muted">Size galat ho jaye to 7 din me exchange, bina jhanjhat.</p></div>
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
      <div className="panel glass glow-border reveal"><h3>Direct baat karein</h3>
        <p className="foot-contact" style={{color:"inherit"}}>
          <span><Icon name="phone" size={17}/>Hotline: <a href={`tel:${CONFIG.phone}`}>{CONFIG.phone}</a></span>
          <span><Icon name="whatsapp" size={17}/>WhatsApp: <a href={`https://wa.me/${CONFIG.whatsapp}`} target="_blank" rel="noreferrer">{CONFIG.phone}</a></span>
          <span><Icon name="mail" size={17}/>{CONFIG.email}</span>
          <span><Icon name="pin" size={17}/>{CONFIG.address}</span>
          <span><Icon name="clock" size={17}/>Subah 9 – Raat 10, har din</span>
          <span><Icon name="pin" size={17}/><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.address)}`} target="_blank" rel="noreferrer">Google Maps par dukaan dekhein</a></span></p>
        <p className="social-row light">
          <a href={CONFIG.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Icon name="facebook" size={20}/></a>
          <a href={CONFIG.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Icon name="instagram" size={20}/></a>
          <a href={CONFIG.socials.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><Icon name="youtube" size={20}/></a>
          <a href={CONFIG.socials.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok"><Icon name="tiktok" size={20}/></a>
          <a href={CONFIG.socials.telegram} target="_blank" rel="noreferrer" aria-label="Telegram"><Icon name="telegram" size={20}/></a></p></div>
      <form className="panel glass reveal" onSubmit={e=>{e.preventDefault();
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
  <div className="table-wrap glass reveal"><table><thead><tr><th>Size</th><th>Chest (inch)</th><th>Length (inch)</th><th>Waist (inch)</th></tr></thead>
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
    <details key={q} className="panel glass reveal faq-item" style={{marginBottom:12}}><summary style={{fontWeight:800,cursor:"pointer"}}>{q}</summary><p className="muted">{a}</p></details>)}</SimplePage>; }
export function PolicyPage({kind}:{kind:string}){
  const map:any={
    delivery:["Delivery Policy",`Dhaka ke andar delivery charge ${money(CONFIG.deliveryDhaka)} (1–2 din), Dhaka ke bahar ${money(CONFIG.deliveryOutside)} (2–5 din). ${money(CONFIG.freeDeliveryAbove)} se upar ke order par delivery bilkul free. Order confirm karne ke liye hum call karte hain, isliye sahi mobile number dein. Courier par parcel dene ke baad tracking jaankari SMS/WhatsApp par milti hai.`],
    return:["Return / Exchange Policy","Product milne ke 7 din ke andar size exchange ya return ho sakta hai, agar product unused ho aur tag/packing salamat ho. Galat ya damaged product mile to delivery charge hum denge. Exchange ke liye WhatsApp par order number aur photo bhejein."],
    privacy:["Privacy Policy","Hum aapka naam, mobile aur address sirf order delivery ke liye use karte hain. Aapki jaankari kisi teesri party ko bechi nahi jati. Offers ke email sirf unhi ko jate hain jinhone newsletter join kiya ho."],
    terms:["Terms & Conditions","Order confirm hone ke baad hum call karke verify karte hain. Cash on Delivery me product milne par payment karna hota hai. Price aur offer bina notice badal sakte hain, lekin confirm order ki price wahi rahegi jo order ke time thi."]};
  const [title,body]=map[kind]||map.delivery;
  return <SimplePage title={title}>
    <nav className="chips" aria-label="Policies">
      {[["delivery","Delivery"],["return","Return / Exchange"],["privacy","Privacy"],["terms","Terms"]].map(([k,label])=>
        <Link key={k} className={`chip ${kind===k?"active":""}`} href={`/policy/${k}`}>{label}</Link>)}
    </nav>
    <div className="panel glass reveal"><p style={{maxWidth:760}}>{body}</p></div>
    <p>Sawal ho to <Link href="/contact" style={{color:"var(--emerald2)"}}>contact karein</Link> ya WhatsApp {CONFIG.phone}.</p></SimplePage>; }
export function NotFoundPage(){ useTitle("Page Nahi Mila");
  return <main className="wrap section" style={{textAlign:"center"}}>
    <div className="tilt-card spotlight glass glow-border reveal" data-spotlight {...tiltHandlers(8)}
      style={{maxWidth:560,margin:"0 auto",padding:"44px 24px",borderRadius:24}}>
      <p className="eyebrow">StyleSpire Collection</p>
      <h1 style={{fontSize:"clamp(4rem,14vw,7rem)",margin:"0",lineHeight:1}}>4<span className="emerald-text">0</span>4</h1>
      <p className="muted">Ye page nahi mila. Shayad link purana hai — shopping wapas shuru karein.</p>
      <div style={{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap"}}>
        <Link className="btn" href="/">Home Par Jayein</Link>
        <Link className="btn btn-outline" href="/shop">Shop Dekhein</Link>
      </div>
    </div></main>; }
