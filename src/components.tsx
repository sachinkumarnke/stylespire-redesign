"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CONFIG, money, catName } from "./data";
import { resolveImage, FALLBACK_IMAGE } from "./images";
import { useStore, cartCount, cartSubtotal, t } from "./store";
import { Icon, StarRow } from "./icons";

export const imgFallback = (e:any)=>{ if(e.currentTarget.src!==FALLBACK_IMAGE) e.currentTarget.src=FALLBACK_IMAGE; };
export function Stars({n}:{n:number}){ return <StarRow n={n}/> }

/* Colour-name -> CSS colour for swatches (product data, not brand colour). */
export const SWATCH:Record<string,string>={Black:"black",Blue:"royalblue",Maroon:"maroon",Green:"seagreen",Silver:"silver",Purple:"purple",White:"white",Golden:"goldenrod",Olive:"olive",Navy:"navy",Pink:"pink",Cream:"wheat",Grey:"grey",Gray:"grey",Yellow:"gold",Red:"crimson","Sky Blue":"skyblue",Brown:"saddlebrown",Orange:"darkorange"};
export function Swatches({colours,active,onPick}:{colours?:string[];active?:string;onPick?:(c:string)=>void}){
  if(!colours?.length) return null;
  return <span className="swatches" role={onPick?"group":undefined} aria-label={onPick?"Colour chunein":`Colours: ${colours.join(", ")}`}>
    {colours.slice(0,6).map(c=>onPick
      ?<button key={c} type="button" className={`swatch ${active===c?"active":""}`} title={c} aria-label={c} aria-pressed={active===c}
          style={{background:SWATCH[c]||"var(--surface2)"}} onClick={()=>onPick(c)}/>
      :<span key={c} className="swatch" title={c} style={{background:SWATCH[c]||"var(--surface2)"}}/>)}
  </span>;
}

/* Pointer tilt (max ~7deg on cards) + spotlight vars; touch/reduced-motion: no-op. */
export function tiltHandlers(max=7){
  return {
    onPointerMove:(e:any)=>{
      if(e.pointerType!=="mouse"||window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el=e.currentTarget, r=el.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
      el.style.setProperty("--ry",`${((x-.5)*2*max).toFixed(2)}deg`);
      el.style.setProperty("--rx",`${((.5-y)*2*max).toFixed(2)}deg`);
      el.style.setProperty("--mx",`${(x*100).toFixed(1)}%`);
      el.style.setProperty("--my",`${(y*100).toFixed(1)}%`);
    },
    onPointerLeave:(e:any)=>{ e.currentTarget.style.setProperty("--rx","0deg"); e.currentTarget.style.setProperty("--ry","0deg"); },
  };
}

export function ProductCard({p,rank,variants,badge}:{p:any;rank?:number;variants?:any[];badge?:string}){
  const {wishlist,toggleWish,addToCart,lang}=useStore();
  const [sizeOpen,setSizeOpen]=useState(false);
  const [pop,setPop]=useState(false);
  const [variant,setVariant]=useState<any>(null);
  const cur=variant||p;
  const off=cur.compareAt>cur.price?Math.round((1-cur.price/cur.compareAt)*100):0;
  const colours=variants?.length?[...new Set(variants.flatMap((v:any)=>v.colours||[]))]:cur.colours;
  const add=(size="")=>{ addToCart(cur,size,cur.colours?.[0]||""); setSizeOpen(false); };
  const wish=()=>{ toggleWish(cur.id); setPop(true); setTimeout(()=>setPop(false),450); };
  return <article className="card tilt-card spotlight reveal" data-spotlight {...tiltHandlers(7)}>
    <div className="card-img" style={{aspectRatio:"4/5"}}>
      <Link href={`/product/${cur.slug}`} aria-label={cur.name}><img decoding="async" src={resolveImage(cur.image)} alt={cur.name} loading="lazy" onError={imgFallback}/></Link>
      {rank?<span className="rank-badge" aria-label={`Rank ${rank}`}>#{rank}</span>
        :badge?<span className="new-badge">{badge}</span>
        :off>0?<span className="off-badge">{off}% OFF</span>:null}
      <button className={`heart ${wishlist.includes(cur.id)?"on":""} ${pop?"pop":""}`} aria-label="Wishlist" aria-pressed={wishlist.includes(cur.id)} onClick={wish}><Icon name="heart" size={20}/></button>
    </div>
    <div className="card-body">
      <span className="card-cat eyebrow">{catName(cur.category)}</span>
      <Link href={`/product/${cur.slug}`} className="card-name">{cur.name}</Link>
      {cur.realRating&&<span><Stars n={cur.rating}/> <span className="muted" style={{fontSize:".85rem"}}>({cur.reviewsCount})</span></span>}
      <div style={{fontVariantNumeric:"tabular-nums"}}><span className="price">{money(cur.price)}</span>{cur.compareAt>cur.price&&<span className="mrp">{money(cur.compareAt)}</span>}</div>
      {cur.compareAt>cur.price&&<span className="save">Save {money(cur.compareAt-cur.price)}</span>}
      <Swatches colours={colours} active={cur.colours?.[0]}
        onPick={variants?.length?(c:string)=>{const v=variants.find((x:any)=>x.colours?.includes(c)); if(v) setVariant(v);}:undefined}/>
      {cur.stock<=5&&cur.stock>0&&<span className="low">Sirf {cur.stock} bache</span>}
      {cur.stock===0&&<span className="low">Sold out</span>}
      <div className="card-actions">
        <button className="btn btn-sm btn-block card-add" disabled={cur.stock===0} onClick={()=>cur.sizes?.length?setSizeOpen(true):add()}>Add</button>
      </div>
    </div>
    {sizeOpen&&<div className="modal" role="dialog" aria-modal="true" aria-label="Size chunein" onClick={()=>setSizeOpen(false)}>
      <div className="modal-box glass glow-border" onClick={e=>e.stopPropagation()}>
        <h3>Size chunein</h3><p className="muted">{cur.name} · {money(cur.price)}</p>
        <div className="size-row">{cur.sizes.map((s:string)=><button key={s} className="size-btn" onClick={()=>add(s)}>{s}</button>)}</div>
        <p><Link href="/size-guide" style={{color:"var(--emerald2)"}}>Size guide dekhein</Link></p>
        <button className="btn btn-outline btn-block" onClick={()=>setSizeOpen(false)}>Band karein</button>
      </div></div>}
  </article>;
}

/* ---------- Layout motion: preloader, route progress, reveal, spotlight ---------- */
export function Preloader(){
  const pathname=usePathname();
  const [show,setShow]=useState(false);
  useEffect(()=>{
    if(pathname.startsWith("/admin")) return;
    try{ if(sessionStorage.getItem("ss-preloaded")) return; sessionStorage.setItem("ss-preloaded","1"); }catch{}
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShow(true);
    const id=setTimeout(()=>setShow(false),900);
    return ()=>clearTimeout(id);
  },[]); // eslint-disable-line react-hooks/exhaustive-deps
  if(!show) return null;
  return <div className="preloader" aria-hidden="true" onClick={()=>setShow(false)}>
    <svg width="84" height="84" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path className="preloader-s" d="M68 30c-4-7-11-10-19-10-11 0-19 6-19 15 0 20 38 12 38 30 0 9-8 15-20 15-9 0-16-4-20-11"
        stroke="var(--emerald2)" strokeWidth="5" strokeLinecap="round"/>
    </svg>
    <div className="preloader-word">StyleSpire<small>COLLECTION</small></div>
    <span className="muted" style={{fontSize:".8rem"}}>Skip karne ke liye tap karein</span>
  </div>;
}

export function RouteProgress(){
  const pathname=usePathname();
  const [state,setState]=useState(0); // 0 idle, 1 running, 2 done
  const first=useRef(true);
  useEffect(()=>{
    if(first.current){ first.current=false; return; }
    setState(1);
    const a=setTimeout(()=>setState(2),350), b=setTimeout(()=>setState(0),750);
    return ()=>{clearTimeout(a);clearTimeout(b)};
  },[pathname]);
  if(!state) return null;
  return <div className={`route-progress ${state===2?"done":""}`} aria-hidden="true"><span/></div>;
}

export function RevealObserver(){
  const pathname=usePathname();
  useEffect(()=>{
    const revealAll=()=>document.querySelectorAll(".reveal").forEach(el=>{el.classList.add("in");el.classList.remove("pre")});
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){revealAll();return;}
    document.documentElement.classList.add("js-reveal");
    const io=new IntersectionObserver(entries=>{
      entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("in"); en.target.classList.remove("pre"); io.unobserve(en.target); } });
    },{threshold:.05,rootMargin:"0px 0px 8% 0px"});
    const scan=()=>{
      document.querySelectorAll(".reveal:not(.in):not(.pre)").forEach((el)=>{
        const r=(el as HTMLElement).getBoundingClientRect();
        if(r.top<window.innerHeight*1.05){el.classList.add("in");}
        else{el.classList.add("pre"); io.observe(el);}
      });
    };
    scan();
    const mo=new MutationObserver(()=>scan());
    mo.observe(document.body,{childList:true,subtree:true});
    const failsafe=setTimeout(revealAll,1200); // content kabhi hidden nahi rehta
    return ()=>{io.disconnect();mo.disconnect();clearTimeout(failsafe)};
  },[pathname]);
  return null;
}

/* Cursor spotlight: desktop pointer-fine only, rAF-throttled, feeds --mx/--my. */
export function SpotlightHandler(){
  useEffect(()=>{
    if(!window.matchMedia("(pointer:fine)").matches) return;
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf=0, ev:PointerEvent|null=null;
    const onMove=(e:PointerEvent)=>{
      ev=e; if(raf) return;
      raf=requestAnimationFrame(()=>{
        raf=0; if(!ev) return;
        const el=(ev.target as HTMLElement)?.closest?.("[data-spotlight]") as HTMLElement|null;
        if(!el) return;
        const r=el.getBoundingClientRect();
        el.style.setProperty("--mx",`${((ev.clientX-r.left)/r.width*100).toFixed(1)}%`);
        el.style.setProperty("--my",`${((ev.clientY-r.top)/r.height*100).toFixed(1)}%`);
      });
    };
    window.addEventListener("pointermove",onMove,{passive:true});
    return ()=>{window.removeEventListener("pointermove",onMove); if(raf) cancelAnimationFrame(raf);};
  },[]);
  return null;
}

/* ---------- Header ---------- */
export function Header(){
  const pathname=usePathname();
  const router=useRouter();
  const {cart,wishlist,theme,setTheme,lang,setLang,products,categories,settings}=useStore();
  const [menu,setMenu]=useState(false); const [mega,setMega]=useState(false);
  const [q,setQ]=useState(""); const [cartOpen,setCartOpen]=useState(false);
  const [searchOpen,setSearchOpen]=useState(false); const [langOpen,setLangOpen]=useState(false);
  const [shrunk,setShrunk]=useState(false);
  const [mounted,setMounted]=useState(false);
  const searchRef=useRef<HTMLInputElement>(null);
  useEffect(()=>{setMounted(true); useStore.getState().hydrateCatalog?.();},[]);
  useEffect(()=>{ document.documentElement.dataset.theme=theme; try{localStorage.setItem("ss-theme",theme)}catch{} },[theme]);
  useEffect(()=>{setMenu(false);setMega(false);setCartOpen(false);setSearchOpen(false);setLangOpen(false)},[pathname]);
  useEffect(()=>{
    const onScroll=()=>setShrunk(window.scrollY>40);
    onScroll(); window.addEventListener("scroll",onScroll,{passive:true});
    return ()=>window.removeEventListener("scroll",onScroll);
  },[]);
  useEffect(()=>{ if(searchOpen) searchRef.current?.focus(); },[searchOpen]);
  useEffect(()=>{
    const onKey=(e:KeyboardEvent)=>{ if(e.key==="Escape"){setSearchOpen(false);setLangOpen(false);setMenu(false);setCartOpen(false);} };
    window.addEventListener("keydown",onKey); return ()=>window.removeEventListener("keydown",onKey);
  },[]);
  if(pathname.startsWith("/admin")) return null;
  const suggestions=q.trim()?products.filter((p:any)=>(p.name+" "+p.category+" "+(p.category==="watch"?"ghadi":"")+" "+(p.category==="panjabi"?"kurta":"")).toLowerCase().includes(q.toLowerCase())).slice(0,6):[];
  const nav=[["/",t(lang,"home")],["/new-arrivals",t(lang,"newArrivals")],["/best-sellers",t(lang,"bestSellers")],["/offers",t(lang,"offers")+" %"],["/about",t(lang,"about")],["/contact",t(lang,"contact")]];
  const goSearch=()=>{ if(q.trim()){router.push(`/search?q=${encodeURIComponent(q)}`);setQ("");setSearchOpen(false);} };
  const langs:[string,string][]=[["en","EN"],["bn","বাংলা"],["hi","हिंदी"]];
  return <>
    <div className="marquee"><Link href="/offers" className="marquee-track" aria-label="Offers dekhein">
      <span>{Array(4).fill(`${settings.announcement}  ·  ${CONFIG.tagline}  ·  `).join("")}</span>
      <span aria-hidden="true">{Array(4).fill(`${settings.announcement}  ·  ${CONFIG.tagline}  ·  `).join("")}</span>
    </Link></div>
    <header className={`site glass ${shrunk?"shrunk":""}`}>
      <div className="wrap header-row">
        <button className="icon-btn burger" aria-label="Menu" onClick={()=>setMenu(true)}><Icon name="menu"/></button>
        <Link href="/" className="logo"><span className="logo-mark">S</span><span>StyleSpire<small>COLLECTION</small></span></Link>
        <nav className="main" aria-label="Main" style={{fontSize:14,whiteSpace:"nowrap"}}>
          <Link href="/" className={pathname==="/"?"active":""}>{t(lang,"home")}</Link>
          <span onMouseEnter={()=>setMega(true)} onMouseLeave={()=>setMega(false)}>
            <Link href="/categories" className={pathname.startsWith("/categor")?"active":""} aria-haspopup="true" aria-expanded={mega}>{t(lang,"category")} <Icon name="chevD" size={16}/></Link>
          </span>
          {nav.slice(1).map(([href,label])=><Link key={href} href={href} className={pathname===href?"active":""}>{label}</Link>)}
        </nav>
        <div className="header-actions">
          <button className="icon-btn" aria-label="Search" aria-expanded={searchOpen} onClick={()=>setSearchOpen(v=>!v)}><Icon name="search"/></button>
          <span style={{position:"relative"}}>
            <button className="lang-btn" aria-label="Language" aria-haspopup="listbox" aria-expanded={langOpen}
onClick={()=>setLangOpen(v=>!v)}>
              {langs.find(l=>l[0]===lang)?.[1]||"EN"} <Icon name="chevD" size={14}/></button>
            {langOpen&&<span className="lang-menu glass" role="listbox" aria-label="Language">
              {langs.map(([v,label])=><button key={v} role="option" aria-selected={lang===v} className={lang===v?"active":""}
                onClick={()=>{setLang(v);setLangOpen(false);}}>{label}</button>)}
            </span>}
          </span>
          <button className="icon-btn" aria-label="Dark light mode" onClick={()=>setTheme(theme==="dark"?"light":"dark")}><Icon name={theme==="dark"?"sun":"moon"}/></button>
          <Link className="icon-btn" href="/account" aria-label="Account"><Icon name="user"/></Link>
          <Link className="icon-btn" href="/wishlist" aria-label="Wishlist"><Icon name="heart"/>{mounted&&wishlist.length>0&&<span className="badge" key={wishlist.length}>{wishlist.length}</span>}</Link>
          <button className="icon-btn" aria-label="Cart" onClick={()=>setCartOpen(true)}><Icon name="cart"/>{mounted&&cartCount(cart)>0&&<span className="badge" key={cartCount(cart)}>{cartCount(cart)}</span>}</button>
        </div>
      </div>
      {searchOpen&&<div className="search-overlay glass">
        <div className="wrap">
          <div className="search-expand" style={{display:"flex",width:"100%"}}>
            <span className="search-ic"><Icon name="search" size={18}/></span>
            <input ref={searchRef} aria-label="Search" placeholder={t(lang,"search")} value={q} enterKeyHint="search"
              onChange={e=>setQ(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")goSearch();}}/>
            <button className="icon-btn" aria-label="Search band karein" onClick={()=>setSearchOpen(false)}><Icon name="close" size={18}/></button>
          </div>
          {q.trim()&&suggestions.length===0&&<p className="muted" style={{margin:"10px 2px"}}>Kuch nahi mila — dusra naam try karein, jaise kurta, shirt, ghadi.</p>}
          {suggestions.length>0&&<div className="suggest" style={{position:"static"}}>{suggestions.map((p:any)=>
            <Link key={p.id} href={`/product/${p.slug}`} onClick={()=>{setQ("");setSearchOpen(false);}}><img decoding="async" loading="lazy" src={resolveImage(p.image)} alt="" onError={imgFallback}/><span>{p.name}<br/><b>{money(p.price)}</b></span></Link>)}
            <button type="button" onClick={goSearch} style={{background:"none",border:"none",color:"var(--emerald2)",fontWeight:800,minHeight:44,textAlign:"left",cursor:"pointer"}}>Saare results dekhein →</button></div>}
          {!q.trim()&&<div className="chips" aria-label="Popular search">
            {["Panjabi","Gift Combo","Shirt","Ghadi","Perfume"].map(s=>
              <button key={s} className="chip" onClick={()=>{router.push(`/search?q=${encodeURIComponent(s==="Ghadi"?"watch":s)}`);setSearchOpen(false);}}>{s}</button>)}
          </div>}
        </div>
      </div>}
      {mega&&<div className="mega glass" onMouseEnter={()=>setMega(true)} onMouseLeave={()=>setMega(false)}>
        <div className="wrap mega-grid">
          {categories.map((c:any)=><div key={c.slug} className="mega-col">
            <Link href={`/category/${c.slug}`} className="mega-cat" style={{fontWeight:800,color:"var(--text)"}}>
              <img decoding="async" src={resolveImage(c.image)} alt="" loading="lazy" onError={imgFallback}/><span>{c.name}</span></Link>
            {c.subs.map((s:any)=><Link key={s.slug} href={`/category/${c.slug}/${s.slug}`}>{s.name}</Link>)}
          </div>)}
          <div className="mega-col"><Link href="/categories" style={{fontWeight:800,color:"var(--emerald2)"}}>Saari Categories →</Link>
            <Link href="/gift-combo">Gift Combo</Link><Link href="/offers">Offers %</Link></div>
        </div></div>}
    </header>
    {menu&&<><div className="overlay" onClick={()=>setMenu(false)}/>
      <aside className="drawer glass" aria-label="Menu">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span className="logo"><span className="logo-mark">S</span>StyleSpire</span>
          <button className="icon-btn" aria-label="Close" onClick={()=>setMenu(false)}><Icon name="close" size={20}/></button></div>
        <Link href="/">{t(lang,"home")}</Link>
        <details><summary style={{padding:"11px 4px",fontWeight:700,cursor:"pointer"}}>{t(lang,"category")}</summary>
          <Link href="/categories">Saari Categories</Link>
          {categories.map((c:any)=><Link key={c.slug} href={`/category/${c.slug}`}>— {c.name}</Link>)}
        </details>
        {nav.slice(1).map(([href,label])=><Link key={href} href={href}>{label}</Link>)}
        <Link href="/track-order">Track Order</Link><Link href="/size-guide">Size Guide</Link><Link href="/faq">FAQ</Link>
        <p className="muted">Hotline: <a href={`tel:${CONFIG.phone}`} style={{display:"inline",border:"none",padding:0}}>{CONFIG.phone}</a></p>
      </aside></>}
    {cartOpen&&<><div className="overlay" onClick={()=>setCartOpen(false)}/>
      <aside className="drawer right glass" aria-label="Mini cart">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><h3>{t(lang,"cart")} ({cartCount(cart)})</h3>
        <button className="icon-btn" aria-label="Close" onClick={()=>setCartOpen(false)}><Icon name="close" size={20}/></button></div>
        {cart.length===0?<div className="empty empty-state"><div className="empty-ic"><Icon name="cart" size={34}/></div><p>Cart khaali hai</p><Link className="btn" href="/shop">Shopping karein</Link></div>
        :<>{cart.map((l:any,i:number)=><div className="cart-line" key={i}><img decoding="async" loading="lazy" src={resolveImage(l.image)} alt="" onError={imgFallback}/>
          <div><b>{l.name}</b><div className="muted">{l.size&&`Size ${l.size} · `}{l.colour} · ×{l.qty}</div><b>{money(l.price*l.qty)}</b></div></div>)}
          <div className="summary-row"><span>Subtotal</span><b>{money(cartSubtotal(cart))}</b></div>
          <Link className="btn btn-block" href="/cart">View Cart</Link>
          <Link className="btn btn-outline btn-block" href="/checkout" style={{marginTop:10}}>{t(lang,"checkout")}</Link></>}
      </aside></>}
  </>;
}

/* ---------- Footer / bottom nav / floats ---------- */
export function Footer(){
  const pathname=usePathname();
  const {addSubscriber,setToast}=useStore();
  const [email,setEmail]=useState("");
  const wordRef=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const el=wordRef.current; if(!el) return;
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf=0;
    const onScroll=()=>{ if(raf) return; raf=requestAnimationFrame(()=>{ raf=0;
      const r=el.getBoundingClientRect();
      const p=Math.min(1,Math.max(0,1-r.top/window.innerHeight));
      el.style.transform=`translateY(${(1-p)*26}px)`; el.style.opacity=String(.35+p*.65);
    });};
    onScroll(); window.addEventListener("scroll",onScroll,{passive:true});
    return ()=>{window.removeEventListener("scroll",onScroll); if(raf) cancelAnimationFrame(raf);};
  },[pathname]);
  if(pathname.startsWith("/admin")) return null;
  const subscribe=async()=>{ if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setToast("Sahi email likhein");return}
    addSubscriber(email); setEmail(""); setToast("Shukriya! Offers aapko email par milenge");
    fetch("/api/newsletter",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email})}).catch(()=>{}); };
  const col=(title:string,links:[string,string][])=>
    <details className="footer-acc" open><summary><h3>{title}</h3><span className="footer-chev"><Icon name="chevD" size={16}/></span></summary>
      {links.map(([href,label])=><Link key={href} href={href}>{label}</Link>)}</details>;
  return <footer className="site glass"><div className="wrap footer-grid">
    <div><span className="logo"><span className="logo-mark">S</span><span>StyleSpire<small>COLLECTION</small></span></span>
      <p className="muted">{CONFIG.tagline}. Men's fashion, Cash on Delivery pure Bangladesh me.</p>
      <p className="foot-contact"><span><Icon name="phone" size={17}/><a href={`tel:${CONFIG.phone}`} style={{display:"inline"}}>{CONFIG.phone}</a></span>
      <span><Icon name="mail" size={17}/>{CONFIG.email}</span>
      <span><Icon name="pin" size={17}/>{CONFIG.address}</span></p>
      <p className="social-row">
        <a href={CONFIG.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Icon name="facebook" size={20}/></a>
        <a href={CONFIG.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Icon name="instagram" size={20}/></a>
        <a href={CONFIG.socials.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><Icon name="youtube" size={20}/></a>
        <a href={CONFIG.socials.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok"><Icon name="tiktok" size={20}/></a>
        <a href={CONFIG.socials.telegram} target="_blank" rel="noreferrer" aria-label="Telegram"><Icon name="telegram" size={20}/></a></p></div>
    {col("Shop Karein",[["/shop","Saare Products"],["/categories","Categories"],["/new-arrivals","New Arrivals"],["/best-sellers","Best Sellers"],["/offers","Offers %"],["/gift-combo","Gift Combo"]])}
    {col("Madad",[["/track-order","Track Order"],["/size-guide","Size Guide"],["/faq","FAQ"],["/contact","Contact"],["/policy/delivery","Delivery Policy"],["/policy/return","Return / Exchange"],["/policy/privacy","Privacy Policy"],["/policy/terms","Terms"]])}
    <div><h3>Offers Email Par</h3><p className="muted">Naye design aur discount sabse pehle aapko milenge.</p>
      <form onSubmit={e=>{e.preventDefault();subscribe()}}>
        <div className="field"><input type="email" placeholder="Aapka email" value={email} onChange={e=>setEmail(e.target.value)} aria-label="Email" autoComplete="email"/></div>
        <button className="btn btn-block">Join Karein</button></form>
      <p className="muted">Support: Subah 9 – Raat 10</p>
      <div className="pay-row">
        <span className="data-chip"><Icon name="cash" size={15}/> COD</span><span className="data-chip">bKash</span>
        <span className="data-chip">Nagad</span><span className="data-chip"><Icon name="return" size={15}/> 7-Day Return</span>
      </div></div>
  </div>
  <div className="wrap"><div className="footer-word" aria-hidden="true" ref={wordRef}>STYLE SPIRE</div>
  <div className="pay-row"><span><Icon name="cash" size={17}/> Cash on Delivery</span><span>bKash</span><span>Nagad</span><span><Icon name="truck" size={17}/> Dhaka {money(CONFIG.deliveryDhaka)} · Bahar {money(CONFIG.deliveryOutside)}</span><span><Icon name="return" size={17}/> 7-Day Return</span></div></div>
  <div className="wrap muted" style={{borderTop:"1px solid var(--border)",marginTop:26,paddingTop:18}}>© {new Date().getFullYear()} StyleSpire Collection. All rights reserved. · {CONFIG.tagline}</div>
  </footer>;
}

export function BottomNav(){
  const pathname=usePathname(); const {cart,lang}=useStore(); const [mounted,setMounted]=useState(false);
  useEffect(()=>setMounted(true),[]);
  if(pathname.startsWith("/admin")||pathname.startsWith("/checkout")) return null;
  const items:[string,string,string][]=[["/","home",t(lang,"home")],["/categories","grid",t(lang,"category")],["/search","search","Search"],["/cart","cart",t(lang,"cart")],["/account","user",t(lang,"account")]];
  const active=Math.max(0,items.findIndex(([href])=>href==="/"?pathname==="/":pathname.startsWith(href)));
  return <nav className="bottom-nav glass" aria-label="Mobile">
    <span className="bottom-pill" aria-hidden="true" style={{transform:`translateX(${active*100}%)`}}/>
    {items.map(([href,icon,label],i)=><Link key={href} href={href} className={i===active?"active":""} aria-current={i===active?"page":undefined}>
      <Icon name={icon} size={23}/>{label}
      {href==="/cart"&&mounted&&cartCount(cart)>0&&<span className="badge" key={cartCount(cart)}>{cartCount(cart)}</span>}</Link>)}
  </nav>;
}

export function Toast(){ const toast=useStore((s:any)=>s.toast);
  return toast?<div className="toast glass glow-border" role="status" aria-live="polite"><Icon name="check" size={17}/>{toast}</div>:null; }
export function WhatsAppFloat(){
  const pathname=usePathname(); if(pathname.startsWith("/admin")) return null;
  return <a className="wa-float" aria-label="WhatsApp par baat karein" target="_blank" rel="noreferrer"
    href={`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Assalamu alaikum! Mujhe product ke baare me jaankari chahiye.")}`}><Icon name="whatsapp" size={29}/></a>;
}
export function Empty({icon="search",text,cta,href}:{icon?:string;text:string;cta?:string;href?:string}){
  const inner=<><div className="empty-ic"><Icon name={icon} size={34}/></div><p>{text}</p>
    {cta&&href&&(href.startsWith("http")
      ?<a className="btn" href={href} target="_blank" rel="noreferrer">{cta}</a>
      :<Link className="btn" href={href}>{cta}</Link>)}</>;
  return <div className="empty empty-state glass reveal" data-spotlight {...tiltHandlers(4)}>{inner}</div>;
}
export function useTitle(title:string){ useEffect(()=>{ document.title=`${title} — StyleSpire Collection`; window.scrollTo(0,0); },[title]); }
