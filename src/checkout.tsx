"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { CONFIG, money } from "./data";
import { useStore, cartSubtotal } from "./store";
import { ProductCard, Empty, useTitle, imgFallback } from "./components";
import { api } from "./api";
import { resolveImage } from "./images";
import { Icon } from "./icons";

export function totals(cart:any[],coupon:any,zone:string,settings:any){
  const subtotal=cartSubtotal(cart);
  const discount=coupon?Math.round(subtotal*coupon.percent/100):0;
  const delivery=subtotal===0||subtotal-discount>=CONFIG.freeDeliveryAbove?0:(zone==="dhaka"?(settings?.deliveryDhaka??CONFIG.deliveryDhaka):(settings?.deliveryOutside??CONFIG.deliveryOutside));
  return {subtotal,discount,delivery,total:subtotal-discount+delivery};
}
function CouponBox(){
  const {coupon,setCoupon,coupons,setToast}=useStore();
  const [code,setCode]=useState("");
  const apply=async()=>{
    const c=code.trim().toUpperCase(); if(!c) return;
    if(coupon?.code===c){setToast("Ye coupon pehle se laga hai");return}
    const res=await api("/api/coupons/validate",{method:"POST",body:JSON.stringify({code:c})});
    const found=res?.ok?res.data:coupons.find((x:any)=>x.code===c&&x.active);
    if(found){setCoupon({code:c,percent:found.percent});setToast(`Coupon lag gaya — ${found.percent}% OFF`)}
    else setToast("Ye coupon valid nahi hai");
  };
  if(coupon) return <div className="summary-row"><span className="data-chip"><Icon name="ticket" size={15}/> Coupon {coupon.code} ({coupon.percent}% off)</span>
    <button className="btn btn-outline btn-sm" onClick={()=>setCoupon(null)}>Hatayein</button></div>;
  return <div style={{display:"flex",gap:8,margin:"12px 0"}}>
    <input placeholder="Coupon code (SPIRE10)" value={code} onChange={e=>setCode(e.target.value)} aria-label="Coupon"/>
    <button className="btn btn-sm" onClick={apply}>Apply</button></div>;
}
export function Summary({zone="dhaka"}:{zone?:string}){
  const {cart,coupon,settings}=useStore();
  const t=totals(cart,coupon,zone,settings);
  const remain=CONFIG.freeDeliveryAbove-(t.subtotal-t.discount);
  return <div className="panel glass glow-border reveal"><h3>Order Summary</h3>
    {cart.map((l:any,i:number)=><div className="summary-row" key={i}><span>{l.name} {l.size&&`(${l.size})`} ×{l.qty}</span><b>{money(l.price*l.qty)}</b></div>)}
    <CouponBox/>
    <div className="summary-row"><span>Subtotal</span><b>{money(t.subtotal)}</b></div>
    {t.discount>0&&<div className="summary-row"><span>Discount</span><b className="save">−{money(t.discount)}</b></div>}
    <div className="summary-row"><span>Delivery ({zone==="dhaka"?"Dhaka ke andar":"Dhaka ke bahar"})</span><b>{t.delivery===0?"FREE":money(t.delivery)}</b></div>
    {t.subtotal>0&&<><div className="progress" role="progressbar" aria-label="Free delivery progress"
        aria-valuenow={Math.min(100,Math.round((t.subtotal-t.discount)/CONFIG.freeDeliveryAbove*100))} aria-valuemin={0} aria-valuemax={100}>
        <div style={{width:`${Math.min(100,(t.subtotal-t.discount)/CONFIG.freeDeliveryAbove*100)}%`}}/></div>
      <p className="muted" style={{fontSize:".9rem"}}>{remain>0
        ?<>{money(remain)} aur add karein, delivery FREE ho jayegi ({money(CONFIG.freeDeliveryAbove)}+ par free)</>
        :<span className="save">Badhaai ho — delivery FREE hai</span>}</p></>}
    <div className="summary-row" style={{borderTop:"1px solid var(--border)",fontSize:"1.15rem"}}><span>Total</span><b>{money(t.total)}</b></div>
    <p className="muted" style={{fontSize:".9rem"}}>Final total server par confirm hota hai — yahan dikh raha total wahi hai jo order par lagega.</p>
    <div className="pay-row">
      <span className="data-chip"><Icon name="cash" size={15}/> COD</span><span className="data-chip">bKash</span>
      <span className="data-chip">Nagad</span><span className="data-chip"><Icon name="shield" size={15}/> Secure Order</span>
      <span className="data-chip"><Icon name="return" size={15}/> 7-Day Return</span></div>
  </div>;
}

export function CartPage(){
  useTitle("Cart");
  const {cart,setQty,removeLine}=useStore();
  return <main className="wrap section" style={{paddingTop:10}}>
    <p className="breadcrumb"><Link href="/">Home</Link> &gt; Cart</p><h1>Aapka <span className="gold">Cart</span></h1><CheckoutSteps step={0}/>
    {cart.length===0?<><Empty icon="cart" text="Cart khaali hai — kuch pasand karke add karein" cta="Shopping Karein" href="/shop"/><Suggestions/></>
    :<div className="two-col" style={{marginTop:22}}><div className="panel glass reveal">
      {cart.map((l:any,i:number)=><div className="cart-line" key={i}>
        <Link href={`/product/${l.slug}`}><img decoding="async" loading="lazy" src={resolveImage(l.image)} alt={l.name} onError={imgFallback}/></Link>
        <div style={{flex:1}}><Link href={`/product/${l.slug}`}><b>{l.name}</b></Link>
          <div className="muted">{l.size&&`Size ${l.size} · `}{l.colour}</div>
          <div style={{display:"flex",gap:12,alignItems:"center",marginTop:8,flexWrap:"wrap"}}>
            <span className="qty glass"><button aria-label="Kam" onClick={()=>setQty(i,l.qty-1)}>−</button><b style={{minWidth:30,textAlign:"center"}}>{l.qty}</b>
            <button aria-label="Zyada" onClick={()=>setQty(i,l.qty+1)}>+</button></span>
            <b>{money(l.price*l.qty)}</b>
            <button className="btn btn-outline btn-sm" onClick={()=>removeLine(i)}><Icon name="trash" size={16}/> Hatayein</button>
          </div></div></div>)}
      <Link href="/shop" style={{color:"var(--emerald2)"}}>← Aur shopping karein</Link>
    </div>
    <div><Summary/><Link className="btn btn-block" href="/checkout" style={{marginTop:14}}>Checkout Karein →</Link></div>
    </div>}
  </main>;
}

export function Suggestions(){
  const {products}=useStore();
  const list=[...products].sort((a:any,b:any)=>(b.compareAt-b.price)-(a.compareAt-a.price)).slice(0,4);
  if(!list.length) return null;
  return <div style={{marginTop:10}}><h2>Ye pasand <span className="gold">aa sakta hai</span></h2>
    <div className="grid" style={{marginTop:16}}>{list.map((x:any)=><ProductCard key={x.id} p={x}/>)}</div></div>;
}
export function CheckoutSteps({step}:{step:number}){
  const steps=["Cart","Details","Confirm"];
  return <ol className="checkout-steps">{steps.map((label,i)=>
    <li key={label} className={i<step?"done":i===step?"now":""}>
      <span>{i<step?<Icon name="check" size={15}/>:i+1}</span>{label}</li>)}</ol>;
}

export function CheckoutPage(){
  useTitle("Checkout");
  const {cart,coupon,settings,addOrder,clearCart,user,setToast}=useStore();
  const router=useRouter();
  const [form,setForm]=useState({name:user?.name||"",phone:user?.phone||"",address:"",area:"",district:"Dhaka",zone:"dhaka",payment:"cod",trxId:"",note:"",website:""});
  const [errors,setErrors]=useState<any>({}); const [busy,setBusy]=useState(false);
  const t=totals(cart,coupon,form.zone,settings);
  const set=(k:string,v:string)=>setForm({...form,[k]:v});
  const validate=()=>{
    const e:any={};
    if(form.name.trim().length<3) e.name="Poora naam likhein";
    if(!/^01\d{9}$/.test(form.phone)) e.phone="Sahi mobile likhein (01XXXXXXXXX)";
    if(form.address.trim().length<10) e.address="Poora address likhein (ghar/road/area)";
    if(!form.area.trim()) e.area="Area likhein";
    if(!form.district.trim()) e.district="District likhein";
    if(form.payment!=="cod"&&form.trxId.trim().length<6) e.trxId="bKash/Nagad TrxID likhein";
    setErrors(e); return Object.keys(e).length===0;
  };
  const submit=async(ev:any)=>{
    ev.preventDefault(); if(busy) return;
    if(!validate()){setToast("Laal wale field sahi karein");return}
    setBusy(true);
    const orderNo="SS-"+new Date().toISOString().slice(0,10).replace(/-/g,"")+"-"+Math.floor(1000+Math.random()*9000);
    const order={orderNo,items:cart,...t,customer:{name:form.name,phone:form.phone,address:form.address,area:form.area,district:form.district,zone:form.zone},
      payment:form.payment,trxId:form.trxId,note:form.note,status:"pending",createdAt:new Date().toISOString(),
      events:[{status:"pending",label:"Order mil gaya",at:new Date().toISOString()}]};
    const res=await api("/api/orders",{method:"POST",body:JSON.stringify({...order,coupon:coupon?.code||null,website:form.website})});
    if(!res?.ok){ setBusy(false); setToast(res?.error||"Order nahi hua — dobara try karein ya WhatsApp karein"); return; }
    const finalOrder=res.data?.orderNo?{...order,orderNo:res.data.orderNo,...(res.data.total!=null?{total:res.data.total}:{})}:order;
    addOrder(finalOrder); clearCart(); setBusy(false);
    router.push(`/order-success/${finalOrder.orderNo}`);
  };
  if(cart.length===0) return <main className="wrap section"><Empty icon="cart" text="Cart khaali hai, pehle product add karein" cta="Shop Dekhein" href="/shop"/><Suggestions/></main>;
  const F=({k,label,...props}:any)=><div className="field"><label htmlFor={`co-${k}`}>{label}</label>
    <input id={`co-${k}`} aria-invalid={!!errors[k]} aria-describedby={errors[k]?`co-${k}-err`:undefined}
      value={(form as any)[k]} onChange={e=>set(k,e.target.value)} {...props}/>
    {errors[k]&&<div className="err" id={`co-${k}-err`} role="alert">{errors[k]}</div>}</div>;
  return <main className="wrap section" style={{paddingTop:10}}>
    <p className="breadcrumb"><Link href="/">Home</Link> &gt; <Link href="/cart">Cart</Link> &gt; Checkout</p>
    <h1>Checkout — <span className="gold">Cash on Delivery</span></h1>
    <CheckoutSteps step={1}/>
    <form onSubmit={submit} className="two-col" style={{marginTop:22}} noValidate>
      <div className="panel glass glow-border reveal">
        <h3>Delivery ki jaankari</h3>
        <div className="form-grid">
          <F k="name" label="Poora Naam *" autoComplete="name" placeholder="Apna naam"/>
          <F k="phone" label="Mobile Number *" type="tel" inputMode="numeric" autoComplete="tel" placeholder="01XXXXXXXXX"/>
        </div>
        <F k="address" label="Poora Address *" autoComplete="street-address" placeholder="Ghar, Road, Area"/>
        <div className="form-grid">
          <F k="area" label="Area *" placeholder="Mirpur 10"/>
          <F k="district" label="District *" placeholder="Dhaka"/>
        </div>
        <label>Delivery Zone</label>
        {[["dhaka",`Dhaka ke andar — ${money(settings.deliveryDhaka)} (1–2 din)`],["outside",`Dhaka ke bahar — ${money(settings.deliveryOutside)} (2–5 din)`]].map(([v,label])=>
          <label key={v} className={`radio-card glass ${form.zone===v?"active":""}`}>
            <input type="radio" name="zone" checked={form.zone===v} onChange={()=>set("zone",v)}/><Icon name="truck" size={19}/>{label}</label>)}
        <label style={{marginTop:14}}>Payment</label>
        {[["cod","Cash on Delivery — paisa product milne par"],["bkash","bKash — pehle payment, TrxID dein"],["nagad","Nagad — pehle payment, TrxID dein"]].map(([v,label])=>
          <label key={v} className={`radio-card glass ${form.payment===v?"active":""}`}>
            <input type="radio" name="payment" checked={form.payment===v} onChange={()=>set("payment",v)}/><Icon name="cash" size={19}/>{label}</label>)}
        {form.payment!=="cod"&&<><p className="muted">{form.payment==="bkash"?"bKash":"Nagad"} Send Money: <b>{CONFIG.phone}</b> — payment karke TrxID yahan likhein.</p>
          <F k="trxId" label="Transaction ID (TrxID) *" placeholder="9HX7K2LMNP"/></>}
        <div className="field"><label>Order Note (optional)</label>
          <textarea rows={2} value={form.note} onChange={e=>set("note",e.target.value)} placeholder="Koi khaas baat?"/></div>
        <input type="text" name="website" value={form.website} onChange={e=>set("website",e.target.value)} style={{display:"none"}} tabIndex={-1} autoComplete="off"/>
        <div className="checkout-sticky glass">
          <button className="btn btn-block" disabled={busy} aria-busy={busy} style={{minHeight:56,fontSize:"1.05rem"}}>
            {busy?<><span className="spinner" aria-hidden="true" style={{display:"inline-block",width:18,height:18,borderRadius:"50%",border:"2.5px solid var(--on-emerald)",borderTopColor:"transparent",animation:"spin .7s linear infinite",verticalAlign:"-3px",marginRight:8}}/>Order ho raha hai…</>
              :`Order Confirm Karein — ${money(t.total)} ${form.payment==="cod"?"COD":""}`}</button>
        </div>
        <p className="muted" style={{textAlign:"center"}}>Paisa product milne par dein · Hum call karke confirm karenge</p>
      </div>
      <Summary zone={form.zone}/>
    </form>
  </main>;
}

const STATUS_FLOW=[["pending","Order mil gaya"],["confirmed","Confirm ho gaya"],["packed","Pack ho gaya"],["shipped","Courier ko diya"],["delivered","Deliver ho gaya"]];
export function OrderTimeline({order}:{order:any}){
  const idx=STATUS_FLOW.findIndex(([s])=>s===order.status);
  if(order.status==="cancelled") return <p className="low">Ye order cancel ho gaya hai.</p>;
  return <ul className="timeline" aria-label="Order status">{STATUS_FLOW.map(([s,label],i)=>
    <li key={s} className={i<=idx?"done":""}><b>{label}</b>
      {order.events?.find((e:any)=>e.status===s)&&<div className="muted" style={{fontSize:".88rem"}}>{new Date(order.events.find((e:any)=>e.status===s).at).toLocaleString()}</div>}</li>)}</ul>;
}

export function OrderSuccessPage({orderNo}:{orderNo:string}){
  useTitle("Order Ho Gaya");
  const {orders,setToast}=useStore();
  const order=orders.find((o:any)=>o.orderNo===orderNo);
  if(!order) return <main className="wrap section"><Empty icon="box" text="Order nahi mila — number check karein" cta="Track Order" href="/track-order"/></main>;
  const eta=new Date(Date.now()+(order.customer.zone==="dhaka"?2:5)*86400000).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
  const details=`StyleSpire Collection Order ${order.orderNo}\n${order.items.map((l:any)=>`- ${l.name} ${l.size?"("+l.size+")":""} x${l.qty} = ${money(l.price*l.qty)}`).join("\n")}\nTotal: ${money(order.total)} (${order.payment.toUpperCase()})\nNaam: ${order.customer.name}\nMobile: ${order.customer.phone}\nAddress: ${order.customer.address}, ${order.customer.area}, ${order.customer.district}`;
  const copy=async()=>{ try{await navigator.clipboard.writeText(details);setToast("Order details copy ho gayi")}
    catch{ const ta=document.createElement("textarea");ta.value=details;document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();setToast("Order details copy ho gayi")} };
  return <main className="wrap section" style={{maxWidth:760}}>
    <div style={{textAlign:"center"}} className="reveal">
      <div className="success-check" aria-hidden="true">
        <svg width="92" height="92" viewBox="0 0 100 100" fill="none">
          <circle className="success-ring" cx="50" cy="50" r="44" stroke="var(--emerald)" strokeWidth="4"/>
          <path className="success-tick" d="M32 52l12 12 24-26" stroke="var(--emerald2)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        {["var(--emerald2)","var(--coral)","var(--champagne)"].map((c,i)=>
          <span key={c} className="celebrate-dot" style={{background:c,animationDelay:`${i*140}ms`}}/>)}
      </div><CheckoutSteps step={2}/>
      <h1>Order ho gaya, <span className="gold">dhonnobad!</span></h1>
      <p>Order Number: <b style={{color:"var(--emerald2)"}}>{order.orderNo}</b>{" "}
      <button type="button" className="chip chip-sm" onClick={async()=>{try{await navigator.clipboard.writeText(order.orderNo)}catch{} setToast("Order number copy ho gaya — tracking ke liye sambhal kar rakhein");}}><Icon name="copy" size={14}/> Copy</button></p>
      <p className="muted">Hum call karke confirm karenge. Expected delivery: <b>{eta}</b> tak.
      {order.payment==="cod"&&<> Delivery par <b>{money(order.total)}</b> cash dein.</>}</p></div>
    <div className="panel glass glow-border reveal" style={{marginTop:22}}>
      {order.items.map((l:any,i:number)=><div className="cart-line" key={i}><img decoding="async" loading="lazy" src={resolveImage(l.image)} alt="" onError={imgFallback}/>
        <div><b>{l.name}</b><div className="muted">{l.size&&`Size ${l.size} · `}{l.colour} · ×{l.qty}</div><b>{money(l.price*l.qty)}</b></div></div>)}
      <div className="summary-row"><span>Subtotal</span><b>{money(order.subtotal)}</b></div>
      {order.discount>0&&<div className="summary-row"><span>Discount</span><b className="save">−{money(order.discount)}</b></div>}
      <div className="summary-row"><span>Delivery</span><b>{order.delivery===0?"FREE":money(order.delivery)}</b></div>
      <div className="summary-row" style={{fontSize:"1.15rem"}}><span>Total</span><b>{money(order.total)}</b></div>
      <p className="muted">{order.customer.name} · {order.customer.phone}<br/>{order.customer.address}, {order.customer.area}, {order.customer.district}</p>
      <OrderTimeline order={order}/>
      <div style={{display:"grid",gap:10}}>
        <a className="btn btn-block" target="_blank" rel="noreferrer" href={`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(details)}`}>WhatsApp Par Confirm Karein</a>
        <button className="btn btn-outline btn-block" onClick={copy}>Order Details Copy Karein</button>
        <Link className="btn btn-outline btn-block" href="/track-order">Order Track Karein</Link>
        <Link className="btn btn-outline btn-block" href="/shop">Continue Shopping</Link>
      </div>
    </div></main>;
}

export function TrackOrderPage(){
  useTitle("Track Order");
  const {orders,setToast}=useStore();
  const [orderNo,setOrderNo]=useState(""); const [phone,setPhone]=useState(""); const [found,setFound]=useState<any>(null); const [searched,setSearched]=useState(false);
  const track=async(e:any)=>{ e.preventDefault();
    const local=orders.find((o:any)=>o.orderNo.toLowerCase()===orderNo.trim().toLowerCase()&&o.customer.phone===phone.trim());
    if(local){setFound(local);setSearched(true);return}
    const res=await api(`/api/orders/track?orderNo=${encodeURIComponent(orderNo)}&phone=${encodeURIComponent(phone)}`);
    setFound(res?.ok?res.data:null); setSearched(true);
    if(!res?.ok) setToast("Order nahi mila — number aur mobile check karein"); };
  return <main className="wrap section" style={{maxWidth:680}}>
    <p className="breadcrumb"><Link href="/">Home</Link> &gt; Track Order</p>
    <h1>Order <span className="gold">Track Karein</span></h1>
    <form className="panel glass glow-border reveal" style={{marginTop:20}} onSubmit={track}>
      <div className="field"><label>Order Number</label><input placeholder="SS-20261220-1234" value={orderNo} onChange={e=>setOrderNo(e.target.value)}/></div>
      <div className="field"><label>Mobile Number</label><input type="tel" inputMode="numeric" placeholder="01XXXXXXXXX" value={phone} onChange={e=>setPhone(e.target.value)}/></div>
      <button className="btn btn-block">Track Karein</button>
    </form>
    {searched&&found&&<div className="panel glass reveal" style={{marginTop:18}}><h3>{found.orderNo}</h3>
      <p className="muted">Total {money(found.total)} · {found.payment?.toUpperCase()} · {found.customer?.name}</p>
      <OrderTimeline order={found}/></div>}
    {searched&&!found&&<Empty icon="box" text="Is number par order nahi mila" cta="WhatsApp Par Puchein" href={`https://wa.me/${CONFIG.whatsapp}`}/>}
  </main>;
}

export function WishlistPage(){
  useTitle("Wishlist");
  const {wishlist,products}=useStore();
  const list=products.filter((p:any)=>wishlist.includes(p.id));
  return <main className="wrap section" style={{paddingTop:10}}>
    <p className="breadcrumb"><Link href="/">Home</Link> &gt; Wishlist</p><h1>Meri <span className="gold">Wishlist</span></h1>
    {list.length===0?<><Empty icon="heart" text="Wishlist khaali hai — dil wale button se product save karein" cta="Shop Dekhein" href="/shop"/><Suggestions/></>
    :<div className="grid" style={{marginTop:22}}>{list.map((p:any)=><ProductCard key={p.id} p={p}/>)}</div>}
  </main>;
}

export function AccountPage(){
  useTitle("Account");
  const {user,users,setUser,registerUser,orders,wishlist,setToast}=useStore();
  const [mode,setMode]=useState("login");
  const [form,setForm]=useState({name:"",phone:"",password:""});
  if(user) return <main className="wrap section" style={{maxWidth:820}}>
    <p className="breadcrumb"><Link href="/">Home</Link> &gt; Account</p>
    <h1>Assalamu alaikum, <span className="gold">{user.name}</span></h1>
    <p className="muted">{user.phone}</p>
    <div className="kpis">
      <div className="kpi glass"><b>{orders.length}</b>Mere Orders</div>
      <div className="kpi glass"><b>{wishlist.length}</b>Wishlist Items</div>
    </div>
    <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
      <Link className="btn" href="/account/orders">Mere Orders Dekhein</Link>
      <Link className="btn btn-outline" href="/wishlist">Wishlist</Link>
      <a className="btn btn-outline" target="_blank" rel="noreferrer" href={`https://wa.me/${CONFIG.whatsapp}`}>WhatsApp Support</a>
      <button className="btn btn-outline" onClick={()=>{setUser(null);document.cookie="ss_user=; path=/; max-age=0";setToast("Logout ho gaya")}}>Logout</button>
    </div></main>;
  const submit=(e:any)=>{ e.preventDefault();
    if(!/^01\d{9}$/.test(form.phone)||form.password.length<4){setToast("Sahi mobile aur 4+ character password dein");return}
    if(mode==="register"){
      if(form.name.trim().length<3){setToast("Naam likhein");return}
      if(users.find((u:any)=>u.phone===form.phone)){setToast("Ye mobile pehle se registered hai, login karein");setMode("login");return}
      registerUser({name:form.name,phone:form.phone,password:form.password});
    } else {
      const u=users.find((x:any)=>x.phone===form.phone&&x.password===form.password);
      if(!u){setToast("Mobile ya password galat hai");return}
      setUser(u);
    }
    document.cookie="ss_user=1; path=/; max-age=2592000";
    setToast("Welcome! Login ho gaya"); };
  return <main className="wrap section" style={{maxWidth:520}}>
    <p className="breadcrumb"><Link href="/">Home</Link> &gt; Account</p>
    <h1>{mode==="login"?"Login":"Register"} <span className="gold">Karein</span></h1>
    <form className="panel glass glow-border reveal" style={{marginTop:20}} onSubmit={submit}>
      {mode==="register"&&<div className="field"><label>Naam</label><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} autoComplete="name"/></div>}
      <div className="field"><label>Mobile</label><input type="tel" inputMode="numeric" placeholder="01XXXXXXXXX" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} autoComplete="tel"/></div>
      <div className="field"><label>Password</label><input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} autoComplete={mode==="login"?"current-password":"new-password"}/></div>
      <button className="btn btn-block">{mode==="login"?"Login":"Account Banayein"}</button>
      <p style={{textAlign:"center"}}>{mode==="login"?"Account nahi hai? ":"Pehle se account hai? "}
        <button type="button" onClick={()=>setMode(mode==="login"?"register":"login")} style={{background:"none",border:"none",color:"var(--emerald2)",fontWeight:800,minHeight:44}}>
          {mode==="login"?"Register karein":"Login karein"}</button></p>
      <p className="muted" style={{fontSize:".88rem"}}>Guest checkout bhi hota hai — account zaroori nahi.</p>
    </form></main>;
}

export function AccountOrdersPage(){
  useTitle("Mere Orders");
  const {orders,user}=useStore();
  const mine=user?orders.filter((o:any)=>o.customer.phone===user.phone):orders;
  return <main className="wrap section" style={{maxWidth:820}}>
    <p className="breadcrumb"><Link href="/">Home</Link> &gt; <Link href="/account">Account</Link> &gt; Orders</p>
    <h1>Mere <span className="gold">Orders</span></h1>
    {mine.length===0?<Empty icon="box" text="Abhi koi order nahi hai" cta="Shopping Karein" href="/shop"/>
    :mine.map((o:any)=><div key={o.orderNo} className="panel glass reveal" style={{marginTop:16}}>
      <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
        <b>{o.orderNo}</b><span className="muted">{new Date(o.createdAt).toLocaleDateString()}</span>
        <b>{money(o.total)}</b><span className="chip active" style={{minHeight:32,padding:"4px 12px"}}>{o.status}</span></div>
      <p className="muted">{o.items.map((l:any)=>`${l.name} ×${l.qty}`).join(", ")}</p>
      <OrderTimeline order={o}/>
      <Link href={`/order-success/${o.orderNo}`} style={{color:"var(--emerald2)"}}>Order details dekhein →</Link>
    </div>)}
  </main>;
}
