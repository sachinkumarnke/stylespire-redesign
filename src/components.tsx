"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CONFIG, money, catName } from "./data";
import { resolveImage, FALLBACK_IMAGE } from "./images";
import { useStore, cartCount, cartSubtotal, t } from "./store";
import { Icon, StarRow } from "./icons";

export const imgFallback = (e:any)=>{ if(e.currentTarget.src!==FALLBACK_IMAGE) e.currentTarget.src=FALLBACK_IMAGE; };
export function Stars({n}:{n:number}){ return <StarRow n={n}/> }

export function ProductCard({p}:{p:any}){
  const {wishlist,toggleWish,addToCart,lang}=useStore();
  const [sizeOpen,setSizeOpen]=useState(false);
  const off=p.compareAt>p.price?Math.round((1-p.price/p.compareAt)*100):0;
  const add=(size="")=>{ addToCart(p,size,p.colours?.[0]||""); setSizeOpen(false); };
  return <article className="card">
    <div className="card-img">
      <Link href={`/product/${p.slug}`} aria-label={p.name}><img src={resolveImage(p.image)} alt={p.name} loading="lazy" onError={imgFallback}/></Link>
      {off>0?<span className="off-badge">{off}% OFF</span>:p.tags?.[0]&&<span className="tag-badge">{p.tags[0].replace("-"," ")}</span>}
      <button className={`heart ${wishlist.includes(p.id)?"on":""}`} aria-label="Wishlist" aria-pressed={wishlist.includes(p.id)} onClick={()=>toggleWish(p.id)}><Icon name="heart" size={20}/></button>
    </div>
    <div className="card-body">
      <span className="card-cat">{catName(p.category)}</span>
      <Link href={`/product/${p.slug}`} className="card-name">{p.name}</Link>
      {p.realRating&&<span><Stars n={p.rating}/> <span className="muted" style={{fontSize:".85rem"}}>({p.reviewsCount})</span></span>}
      <div><span className="price">{money(p.price)}</span>{p.compareAt>p.price&&<span className="mrp">{money(p.compareAt)}</span>}</div>
      {p.compareAt>p.price&&<span className="save-pill">Save {money(p.compareAt-p.price)}</span>}
      {p.stock<=5&&p.stock>0&&<span className="low">Sirf {p.stock} bache</span>}
      {p.stock===0&&<span className="low">Sold out</span>}
      <div className="card-actions">
        <button className="btn btn-sm btn-block" disabled={p.stock===0} onClick={()=>p.sizes?.length?setSizeOpen(true):add()}>{t(lang,"addCart")}</button>
        <Link className="btn btn-outline btn-sm btn-block" href={`/product/${p.slug}`}>{t(lang,"buyNow")}</Link>
      </div>
    </div>
    {sizeOpen&&<div className="modal" role="dialog" aria-modal="true" onClick={()=>setSizeOpen(false)}>
      <div className="modal-box" onClick={e=>e.stopPropagation()}>
        <h3>Size chunein</h3><p className="muted">{p.name} · {money(p.price)}</p>
        <div className="size-row">{p.sizes.map((s:string)=><button key={s} className="size-btn" onClick={()=>add(s)}>{s}</button>)}</div>
        <p><Link href="/size-guide" style={{color:"var(--gold2)"}}>Size guide dekhein</Link></p>
        <button className="btn btn-outline btn-block" onClick={()=>setSizeOpen(false)}>Band karein</button>
      </div></div>}
  </article>;
}

export function Header(){
  const pathname=usePathname();
  if(pathname.startsWith("/admin")) return null; const router=useRouter();
  const {cart,wishlist,theme,setTheme,lang,setLang,products,categories,settings}=useStore();
  const [menu,setMenu]=useState(false); const [mega,setMega]=useState(false);
  const [q,setQ]=useState(""); const [cartOpen,setCartOpen]=useState(false);
  const [mounted,setMounted]=useState(false);
  useEffect(()=>{setMounted(true)},[]);
  useEffect(()=>{ document.documentElement.dataset.theme=theme; try{localStorage.setItem("ss-theme",theme)}catch{} },[theme]);
  useEffect(()=>{setMenu(false);setMega(false);setCartOpen(false)},[pathname]);
  const suggestions=q.trim()?products.filter((p:any)=>(p.name+" "+p.category+" "+(p.category==="watch"?"ghadi":"")).toLowerCase().includes(q.toLowerCase())).slice(0,6):[];
  const nav=[["/",t(lang,"home")],["/new-arrivals",t(lang,"newArrivals")],["/best-sellers",t(lang,"bestSellers")],["/offers",t(lang,"offers")+" %"],["/about",t(lang,"about")],["/contact",t(lang,"contact")]];
  const searchBox=(cls="")=><div className={`search-expand ${cls}`} style={cls?{display:"block",width:"100%"}:{}}>
    <span className="search-ic"><Icon name="search" size={18}/></span>
    <input aria-label="Search" placeholder={t(lang,"search")} value={q} enterKeyHint="search"
      onChange={e=>setQ(e.target.value)}
      onKeyDown={e=>{if(e.key==="Enter"&&q.trim()){router.push(`/search?q=${encodeURIComponent(q)}`);setQ("")}}}/>
    {suggestions.length>0&&<div className="suggest">{suggestions.map((p:any)=>
      <Link key={p.id} href={`/product/${p.slug}`} onClick={()=>setQ("")}><img src={resolveImage(p.image)} alt="" onError={imgFallback}/><span>{p.name}<br/><b>{money(p.price)}</b></span></Link>)}
      <Link href={`/search?q=${encodeURIComponent(q)}`} onClick={()=>setQ("")}><b>Saare results dekhein →</b></Link></div>}
  </div>;
  return <>
    <div className="marquee"><Link href="/offers" className="marquee-track">{Array(4).fill(`${settings.announcement}  ·  ${CONFIG.tagline}  ·  `).join("")}</Link></div>
    <header className="site">
      <div className="wrap header-row">
        <button className="icon-btn burger" aria-label="Menu" onClick={()=>setMenu(true)}><Icon name="menu"/></button>
        <Link href="/" className="logo"><span className="logo-mark">S</span><span>StyleSpire<small>COLLECTION</small></span></Link>
        <nav className="main" aria-label="Main">
          <Link href="/" className={pathname==="/"?"active":""}>{t(lang,"home")}</Link>
          <span onMouseEnter={()=>setMega(true)} onMouseLeave={()=>setMega(false)}>
            <Link href="/categories" className={pathname.startsWith("/categor")?"active":""}>{t(lang,"category")} <Icon name="chevD" size={16}/></Link>
          </span>
          {nav.slice(1).map(([href,label])=><Link key={href} href={href} className={pathname===href?"active":""}>{label}</Link>)}
        </nav>
        <div className="header-actions">
          {searchBox()}
          <select className="lang-select" aria-label="Language" value={lang} onChange={e=>setLang(e.target.value)}>
            <option value="en">EN</option><option value="bn">বাংলা</option><option value="hi">हिंदी</option>
          </select>
          <button className="icon-btn" aria-label="Dark light mode" onClick={()=>setTheme(theme==="dark"?"light":"dark")}><Icon name={theme==="dark"?"sun":"moon"}/></button>
          <Link className="icon-btn" href="/account" aria-label="Account"><Icon name="user"/></Link>
          <Link className="icon-btn" href="/wishlist" aria-label="Wishlist"><Icon name="heart"/>{mounted&&wishlist.length>0&&<span className="badge" key={wishlist.length}>{wishlist.length}</span>}</Link>
          <button className="icon-btn" aria-label="Cart" onClick={()=>setCartOpen(true)}><Icon name="cart"/>{mounted&&cartCount(cart)>0&&<span className="badge" key={cartCount(cart)}>{cartCount(cart)}</span>}</button>
        </div>
      </div>
      <div className="mobile-search">{searchBox("mobile")}</div>
      {mega&&<div className="mega" onMouseEnter={()=>setMega(true)} onMouseLeave={()=>setMega(false)}>
        <div className="wrap mega-grid">
          {categories.map((c:any)=><div key={c.slug}>
            <Link href={`/category/${c.slug}`} style={{fontWeight:800,color:"var(--text)"}}>{c.name}</Link>
            {c.subs.map((s:any)=><Link key={s.slug} href={`/category/${c.slug}/${s.slug}`}>{s.name}</Link>)}
          </div>)}
        </div></div>}
    </header>
    {menu&&<><div className="overlay" onClick={()=>setMenu(false)}/>
      <aside className="drawer" aria-label="Menu">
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
      <aside className="drawer right" aria-label="Mini cart">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><h3>{t(lang,"cart")} ({cartCount(cart)})</h3>
        <button className="icon-btn" aria-label="Close" onClick={()=>setCartOpen(false)}><Icon name="close" size={20}/></button></div>
        {cart.length===0?<div className="empty"><div className="empty-ic"><Icon name="cart" size={34}/></div><p>Cart khaali hai</p><Link className="btn" href="/shop">Shopping karein</Link></div>
        :<>{cart.map((l:any,i:number)=><div className="cart-line" key={i}><img src={resolveImage(l.image)} alt="" onError={imgFallback}/>
          <div><b>{l.name}</b><div className="muted">{l.size&&`Size ${l.size} · `}{l.colour} · ×{l.qty}</div><b>{money(l.price*l.qty)}</b></div></div>)}
          <div className="summary-row"><span>Subtotal</span><b>{money(cartSubtotal(cart))}</b></div>
          <Link className="btn btn-block" href="/cart">View Cart</Link>
          <Link className="btn btn-outline btn-block" href="/checkout" style={{marginTop:10}}>{t(lang,"checkout")}</Link></>}
      </aside></>}
  </>;
}

export function Footer(){
  const pathname=usePathname();
  const {addSubscriber,setToast}=useStore();
  if(pathname.startsWith("/admin")) return null; const [email,setEmail]=useState("");
  const subscribe=async()=>{ if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setToast("Sahi email likhein");return}
    addSubscriber(email); setEmail(""); setToast("Shukriya! Offers aapko email par milenge");
    fetch("/api/newsletter",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email})}).catch(()=>{}); };
  return <footer className="site"><div className="wrap footer-grid">
    <div><span className="logo"><span className="logo-mark">S</span><span>StyleSpire<small>COLLECTION</small></span></span>
      <p style={{color:"#B9B09A"}}>{CONFIG.tagline}. Men's fashion, Cash on Delivery pure Bangladesh me.</p>
      <p className="foot-contact"><span><Icon name="phone" size={17}/><a href={`tel:${CONFIG.phone}`} style={{display:"inline"}}>{CONFIG.phone}</a></span>
      <span><Icon name="mail" size={17}/>{CONFIG.email}</span>
      <span><Icon name="pin" size={17}/>{CONFIG.address}</span></p>
      <p className="social-row">
        <a href={CONFIG.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Icon name="facebook" size={20}/></a>
        <a href={CONFIG.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Icon name="instagram" size={20}/></a>
        <a href={CONFIG.socials.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><Icon name="youtube" size={20}/></a>
        <a href={CONFIG.socials.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok"><Icon name="tiktok" size={20}/></a>
        <a href={CONFIG.socials.telegram} target="_blank" rel="noreferrer" aria-label="Telegram"><Icon name="telegram" size={20}/></a></p></div>
    <div><h3>Shop Karein</h3><Link href="/shop">Saare Products</Link><Link href="/categories">Categories</Link><Link href="/new-arrivals">New Arrivals</Link><Link href="/best-sellers">Best Sellers</Link><Link href="/offers">Offers %</Link><Link href="/gift-combo">Gift Combo</Link></div>
    <div><h3>Madad</h3><Link href="/track-order">Track Order</Link><Link href="/size-guide">Size Guide</Link><Link href="/faq">FAQ</Link><Link href="/contact">Contact</Link><Link href="/policy/delivery">Delivery Policy</Link><Link href="/policy/return">Return / Exchange</Link><Link href="/policy/privacy">Privacy Policy</Link><Link href="/policy/terms">Terms</Link></div>
    <div><h3>Offers Email Par</h3><p style={{color:"#B9B09A"}}>Naye design aur discount sabse pehle aapko milenge.</p>
      <div className="field"><input type="email" placeholder="Aapka email" value={email} onChange={e=>setEmail(e.target.value)} aria-label="Email"/></div>
      <button className="btn btn-block" onClick={subscribe}>Join Karein</button>
      <p style={{color:"#B9B09A"}}>COD · bKash · Nagad · 7-Day Return<br/>Support: Subah 9 – Raat 10</p></div>
  </div>
  <div className="wrap"><div className="footer-word" aria-hidden="true">STYLE SPIRE</div>
  <div className="pay-row"><span><Icon name="cash" size={17}/> Cash on Delivery</span><span>bKash</span><span>Nagad</span><span><Icon name="truck" size={17}/> Dhaka {money(CONFIG.deliveryDhaka)} · Bahar {money(CONFIG.deliveryOutside)}</span><span><Icon name="return" size={17}/> 7-Day Return</span></div></div>
  <div className="wrap" style={{borderTop:"1px solid #2A2A32",marginTop:26,paddingTop:18,color:"#8f8875"}}>© {new Date().getFullYear()} StyleSpire Collection. All rights reserved. · {CONFIG.tagline}</div>
  </footer>;
}

export function BottomNav(){
  const pathname=usePathname(); const {cart,lang}=useStore(); const [mounted,setMounted]=useState(false);
  useEffect(()=>setMounted(true),[]);
  if(pathname.startsWith("/admin")||pathname.startsWith("/checkout")) return null;
  const items=[["/","home",t(lang,"home")],["/categories","grid",t(lang,"category")],["/search","search","Search"],["/cart","cart",t(lang,"cart")],["/account","user",t(lang,"account")]];
  return <nav className="bottom-nav" aria-label="Mobile">
    {items.map(([href,icon,label])=><Link key={href} href={href} className={pathname===href?"active":""}>
      <Icon name={icon} size={23}/>{label}
      {href==="/cart"&&mounted&&cartCount(cart)>0&&<span className="badge" key={cartCount(cart)}>{cartCount(cart)}</span>}</Link>)}
  </nav>;
}

export function Toast(){ const toast=useStore((s:any)=>s.toast); return toast?<div className="toast" role="status" aria-live="polite">{toast}</div>:null; }
export function WhatsAppFloat(){
  const pathname=usePathname(); if(pathname.startsWith("/admin")) return null;
  return <a className="wa-float" aria-label="WhatsApp" target="_blank" rel="noreferrer"
    href={`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Assalamu alaikum! Mujhe product ke baare me jaankari chahiye.")}`}><Icon name="whatsapp" size={29}/></a>;
}
export function Empty({icon="search",text,cta,href}:{icon?:string;text:string;cta?:string;href?:string}){
  return <div className="empty"><div className="empty-ic"><Icon name={icon} size={34}/></div><p>{text}</p>{cta&&href&&<Link className="btn" href={href}>{cta}</Link>}</div>;
}
export function useTitle(title:string){ useEffect(()=>{ document.title=`${title} — StyleSpire Collection`; window.scrollTo(0,0); },[title]); }
