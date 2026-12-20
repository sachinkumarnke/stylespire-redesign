"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { CONFIG, money, catName } from "./data";
import { useStore } from "./store";
import { Empty, useTitle, imgFallback } from "./components";
import { resolveImage } from "./images";
import { Icon } from "./icons";

const NAV=[["/admin","chart","Dashboard"],["/admin/products","shirt","Products"],["/admin/categories","grid","Categories"],
["/admin/orders","box","Orders"],["/admin/stock","tag","Stock"],["/admin/coupons","ticket","Coupons"],
["/admin/customers","users","Customers"],["/admin/reviews","star","Reviews"],["/admin/settings","settings","Settings"]];
export function AdminShell({children}:{children:any}){
  const pathname=usePathname(); const router=useRouter();
  const {setAdminAuthed}=useStore();
  return <div className="admin">
    <aside className="admin-side">
      <span className="logo" style={{marginBottom:18}}><span className="logo-mark">S</span><span>StyleSpire<small>ADMIN</small></span></span>
      {NAV.map(([href,icon,label])=><Link key={href} href={href} className={pathname===href||(href!=="/admin"&&pathname.startsWith(href))?"active":""}><Icon name={icon} size={19}/> {label}</Link>)}
      <Link href="/">← Store Dekhein</Link>
      <button className="btn btn-outline btn-sm" style={{marginTop:16}} onClick={()=>{
        setAdminAuthed(false); document.cookie="ss_demo_admin=; path=/; max-age=0"; router.push("/admin/login");}}>Logout</button>
      <p style={{color:"#8f8875",fontSize:".85rem"}}>Demo mode: edits is browser me save hote hain aur storefront par dikhte hain. Supabase jodne par asal database use hoga.</p>
    </aside>
    <div className="admin-main">{children}</div>
  </div>;
}
export function AdminLoginPage(){
  useTitle("Admin Login");
  const router=useRouter(); const {setAdminAuthed,setToast}=useStore();
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const submit=(e:any)=>{ e.preventDefault();
    if(email.trim().toLowerCase()==="admin@stylespire.local"&&password==="admin123"){
      setAdminAuthed(true); document.cookie="ss_demo_admin=1; path=/; max-age=86400";
      const next=new URLSearchParams(window.location.search).get("next")||"/admin";
      router.push(next);
    } else setToast("Email ya password galat hai"); };
  return <main className="admin-login"><div className="admin-login-card">
    <span className="logo" style={{justifyContent:"center"}}><span className="logo-mark">S</span><span>StyleSpire<small>COLLECTION · ADMIN</small></span></span>
    <h1 style={{textAlign:"center",marginTop:18}}>Admin <span className="gold">Login</span></h1>
    <p className="muted" style={{textAlign:"center"}}>Store manage karne ke liye login karein.</p>
    <form onSubmit={submit} style={{marginTop:18}}>
      <div className="field"><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="username" placeholder="admin email"/></div>
      <div className="field"><label>Password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password" placeholder="password"/></div>
      <button className="btn btn-block" style={{minHeight:54}}>Login Karein</button>
      {process.env.NODE_ENV!=="production"&&<p className="muted" style={{fontSize:".88rem",textAlign:"center"}}>Dev demo login README me diya hai.</p>}
    </form>
    <p style={{textAlign:"center"}}><Link href="/" style={{color:"var(--gold2)"}}>← Store par wapas</Link></p>
  </div></main>;
}
export function AdminDashboard(){
  useTitle("Admin Dashboard");
  const {orders,products,reviews,messages,subscribers}=useStore();
  const revenue=orders.filter((o:any)=>o.status!=="cancelled").reduce((a:number,o:any)=>a+o.total,0);
  const days=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*86400000);
    const total=orders.filter((o:any)=>new Date(o.createdAt).toDateString()===d.toDateString()).reduce((a:number,o:any)=>a+o.total,0);
    return {label:d.toLocaleDateString("en-GB",{weekday:"short"}),total}});
  const max=Math.max(100,...days.map(d=>d.total));
  const points=days.map((d,i)=>`${20+i*76},${150-(d.total/max)*120}`).join(" ");
  return <AdminShell><h1>Dashboard</h1>
    <div className="kpis">
      <div className="kpi"><b>{money(revenue)}</b>Total Sales (demo)</div>
      <div className="kpi"><b>{orders.length}</b>Orders</div>
      <div className="kpi"><b>{products.length}</b>Products</div>
      <div className="kpi"><b>{products.filter((p:any)=>p.stock<=5).length}</b>Low Stock</div>
    </div>
    <div className="panel"><h3>Last 7 Din Sales</h3>
      <svg viewBox="0 0 500 180" style={{width:"100%",height:"auto"}} role="img" aria-label="Sales chart">
        <polyline points={points} fill="none" stroke="#C9A24B" strokeWidth="3"/>
        {days.map((d,i)=><g key={i}><circle cx={20+i*76} cy={150-(d.total/max)*120} r="5" fill="#E3C374"/>
          <text x={20+i*76} y="172" textAnchor="middle" fill="#9A9484" fontSize="12">{d.label}</text>
          <text x={20+i*76} y={140-(d.total/max)*120} textAnchor="middle" fill="#E3C374" fontSize="11">{d.total||""}</text></g>)}
      </svg></div>
    <div className="two-col" style={{marginTop:18}}>
      <div className="panel"><h3>Recent Orders</h3>
        {orders.length===0?<p className="muted">Abhi order nahi aaya. Store se test order karke dekhein.</p>
        :orders.slice(0,5).map((o:any)=><div className="summary-row" key={o.orderNo}>
          <Link href={`/admin/orders/${o.orderNo}`}>{o.orderNo}</Link><span>{o.customer.name}</span><b>{money(o.total)}</b><span>{o.status}</span></div>)}
        <Link className="btn btn-outline btn-sm" href="/admin/orders">Saare Orders</Link></div>
      <div className="panel"><h3>Jaankari</h3>
        <p>Pending reviews: {reviews.filter((r:any)=>!r.approved).length}<br/>
        Contact messages: {messages.length}<br/>Newsletter subscribers: {subscribers.length}</p>
        <a className="btn btn-outline btn-sm" href="/api/admin/export">Orders CSV Export</a></div>
    </div></AdminShell>;
}
export function AdminProductsPage(){
  useTitle("Admin Products");
  const {products,setProducts,setToast}=useStore();
  const [q,setQ]=useState("");
  const list=products.filter((p:any)=>p.name.toLowerCase().includes(q.toLowerCase()));
  return <AdminShell><div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
    <h1>Products ({products.length})</h1><Link className="btn" href="/admin/products/new">+ Naya Product</Link></div>
    <input placeholder="Product search…" value={q} onChange={e=>setQ(e.target.value)} style={{margin:"14px 0"}}/>
    <div className="table-wrap"><table><thead><tr><th>Photo</th><th>Naam</th><th>Category</th><th>Price</th><th>Stock</th><th>Action</th></tr></thead>
    <tbody>{list.map((p:any)=><tr key={p.id}>
      <td><img src={resolveImage(p.image)} alt="" style={{width:48,height:58,objectFit:"cover",borderRadius:8}} onError={imgFallback}/></td>
      <td><b>{p.name}</b><div className="muted">{p.sku}</div></td><td>{catName(p.category)}</td>
      <td>{money(p.price)}</td><td className={p.stock<=5?"low":""}>{p.stock}</td>
      <td><Link className="btn btn-outline btn-sm" href={`/admin/products/${p.id}`}>Edit</Link>{" "}
      <button className="btn btn-outline btn-sm" onClick={()=>{if(confirm("Product delete karein?")){setProducts(products.filter((x:any)=>x.id!==p.id));setToast("Product delete ho gaya")}}}>Delete</button></td>
    </tr>)}</tbody></table></div></AdminShell>;
}
export function AdminProductFormPage({id}:{id?:string}){
  useTitle(id?"Product Edit":"Naya Product");
  const router=useRouter();
  const {products,setProducts,categories,setToast}=useStore();
  const existing=id?products.find((p:any)=>p.id===id):null;
  const [form,setForm]=useState<any>(existing||{name:"",category:"panjabi",sub:"",price:1100,compareAt:1350,stock:20,
    image:"/images/img-01.jpg",sizes:["M","L","XL"],colours:["Black"],description:"",rating:4.8,reviewsCount:0,tags:[]});
  if(id&&!existing) return <AdminShell><Empty text="Product nahi mila" cta="Products" href="/admin/products"/></AdminShell>;
  const set=(k:string,v:any)=>setForm({...form,[k]:v});
  const save=(e:any)=>{ e.preventDefault();
    if(!form.name.trim()||!(+form.price>0)){setToast("Naam aur sahi price dein");return}
    const slug=form.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
    const product={...form,price:+form.price,compareAt:+form.compareAt||+form.price,stock:+form.stock||0,
      slug:existing?existing.slug:slug,images:[form.image],
      features:form.features||["Premium quality","Quality checked packing","7 din easy return","Cash on Delivery"],
      sku:form.sku||"SS-"+Math.floor(1000+Math.random()*9000),sold:form.sold||0,createdAt:form.createdAt||new Date().toISOString().slice(0,10)};
    if(existing) setProducts(products.map((p:any)=>p.id===id?product:p));
    else setProducts([{...product,id:"p"+Date.now()},...products]);
    setToast("Product save ho gaya Storefront par dikhega"); router.push("/admin/products"); };
  const cat=categories.find((c:any)=>c.slug===form.category);
  return <AdminShell><h1>{id?"Product Edit":"Naya Product"}</h1>
    <form className="panel" style={{marginTop:18}} onSubmit={save}>
      <div className="form-grid">
        <div className="field"><label>Naam *</label><input value={form.name} onChange={e=>set("name",e.target.value)}/></div>
        <div className="field"><label>Category</label><select value={form.category} onChange={e=>{set("category",e.target.value);set("sub","")}}>
          {categories.map((c:any)=><option key={c.slug} value={c.slug}>{c.name}</option>)}</select></div>
        <div className="field"><label>Subcategory</label><select value={form.sub} onChange={e=>set("sub",e.target.value)}>
          <option value="">—</option>{cat?.subs.map((s:any)=><option key={s.slug} value={s.slug}>{s.name}</option>)}</select></div>
        <div className="field"><label>Photo (path/URL)</label><input value={form.image} onChange={e=>set("image",e.target.value)}/></div>
        <div className="field"><label>Price (৳) *</label><input type="number" value={form.price} onChange={e=>set("price",e.target.value)}/></div>
        <div className="field"><label>Compare Price (৳)</label><input type="number" value={form.compareAt} onChange={e=>set("compareAt",e.target.value)}/></div>
        <div className="field"><label>Stock</label><input type="number" value={form.stock} onChange={e=>set("stock",e.target.value)}/></div>
        <div className="field"><label>Sizes (comma se)</label><input value={(form.sizes||[]).join(",")} onChange={e=>set("sizes",e.target.value.split(",").map((s:string)=>s.trim()).filter(Boolean))}/></div>
        <div className="field"><label>Colours (comma se)</label><input value={(form.colours||[]).join(",")} onChange={e=>set("colours",e.target.value.split(",").map((s:string)=>s.trim()).filter(Boolean))}/></div>
        <div className="field"><label>Tags (comma se)</label><input value={(form.tags||[]).join(",")} onChange={e=>set("tags",e.target.value.split(",").map((s:string)=>s.trim()).filter(Boolean))}/></div>
      </div>
      <div className="field"><label>Description</label><textarea rows={3} value={form.description} onChange={e=>set("description",e.target.value)}/></div>
      <img src={resolveImage(form.image)} alt="" style={{width:140,aspectRatio:"4/5",objectFit:"cover",borderRadius:14,marginBottom:14}} onError={imgFallback}/>
      <div style={{display:"flex",gap:10}}><button className="btn">Save Karein</button>
      <Link className="btn btn-outline" href="/admin/products">Cancel</Link></div>
    </form></AdminShell>;
}
export function AdminCategoriesPage(){
  useTitle("Admin Categories");
  const {categories,setCategories,products,setToast}=useStore();
  const [name,setName]=useState("");
  const add=()=>{ if(!name.trim())return;
    const slug=name.toLowerCase().replace(/[^a-z0-9]+/g,"-");
    if(categories.find((c:any)=>c.slug===slug)){setToast("Ye category pehle se hai");return}
    setCategories([...categories,{slug,name:name.trim(),image:"/images/img-01.jpg",subs:[]}]);setName("");setToast("Category add ho gayi"); };
  return <AdminShell><h1>Categories</h1>
    <div style={{display:"flex",gap:8,margin:"16px 0"}}><input placeholder="Nayi category ka naam" value={name} onChange={e=>setName(e.target.value)}/>
    <button className="btn" onClick={add}>Add</button></div>
    <div className="table-wrap"><table><thead><tr><th>Naam</th><th>Slug</th><th>Subcategories</th><th>Products</th><th>Action</th></tr></thead>
    <tbody>{categories.map((c:any)=><tr key={c.slug}><td><b>{c.name}</b></td><td>/{c.slug}</td>
      <td>{c.subs.map((s:any)=>s.name).join(", ")||"—"}</td>
      <td>{products.filter((p:any)=>p.category===c.slug).length}</td>
      <td><Link className="btn btn-outline btn-sm" href={`/category/${c.slug}`}>Dekhein</Link>{" "}
      <button className="btn btn-outline btn-sm" onClick={()=>{if(confirm("Category delete karein?"))setCategories(categories.filter((x:any)=>x.slug!==c.slug))}}>Delete</button></td></tr>)}</tbody></table></div>
  </AdminShell>;
}
export function AdminOrdersPage(){
  useTitle("Admin Orders");
  const {orders}=useStore(); const [filter,setFilter]=useState("all");
  const list=filter==="all"?orders:orders.filter((o:any)=>o.status===filter);
  return <AdminShell><h1>Orders ({orders.length})</h1>
    <div className="chips">{["all","pending","confirmed","packed","shipped","delivered","cancelled"].map(s=>
      <button key={s} className={`chip ${filter===s?"active":""}`} onClick={()=>setFilter(s)}>{s}</button>)}</div>
    {list.length===0?<Empty icon="box" text="Is status me koi order nahi" cta="Store Dekhein" href="/"/>
    :<div className="table-wrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Mobile</th><th>Total</th><th>Payment</th><th>Status</th></tr></thead>
    <tbody>{list.map((o:any)=><tr key={o.orderNo}>
      <td><Link href={`/admin/orders/${o.orderNo}`} style={{color:"var(--gold2)",fontWeight:700}}>{o.orderNo}</Link>
      <div className="muted">{new Date(o.createdAt).toLocaleString()}</div></td>
      <td>{o.customer.name}</td><td>{o.customer.phone}</td><td>{money(o.total)}</td>
      <td>{o.payment.toUpperCase()}</td><td>{o.status}</td></tr>)}</tbody></table></div>}
  </AdminShell>;
}
export function AdminOrderDetailPage({id}:{id:string}){
  useTitle("Order Detail");
  const {orders,updateOrder,setToast}=useStore();
  const order=orders.find((o:any)=>o.orderNo===id);
  if(!order) return <AdminShell><Empty text="Order nahi mila" cta="Orders" href="/admin/orders"/></AdminShell>;
  const setStatus=(status:string)=>{
    updateOrder(id,{status,events:[...(order.events||[]),{status,label:status,at:new Date().toISOString()}]});
    setToast(`Order status: ${status}`); };
  return <AdminShell><h1>{order.orderNo}</h1>
    <div className="two-col" style={{marginTop:18}}>
      <div className="panel"><h3>Items</h3>
        {order.items.map((l:any,i:number)=><div className="cart-line" key={i}><img src={resolveImage(l.image)} alt="" onError={imgFallback}/>
          <div><b>{l.name}</b><div className="muted">{l.size&&`Size ${l.size} · `}{l.colour} · ×{l.qty}</div><b>{money(l.price*l.qty)}</b></div></div>)}
        <div className="summary-row"><span>Subtotal</span><b>{money(order.subtotal)}</b></div>
        {order.discount>0&&<div className="summary-row"><span>Discount</span><b>−{money(order.discount)}</b></div>}
        <div className="summary-row"><span>Delivery</span><b>{money(order.delivery)}</b></div>
        <div className="summary-row" style={{fontSize:"1.15rem"}}><span>Total</span><b>{money(order.total)}</b></div>
        <button className="btn btn-outline no-print" onClick={()=>window.print()}>Invoice Print</button></div>
      <div>
        <div className="panel"><h3>Customer</h3>
          <p>{order.customer.name}<br/>{order.customer.phone}<br/>{order.customer.address}, {order.customer.area}, {order.customer.district}<br/>
          Payment: {order.payment.toUpperCase()}{order.trxId&&` · TrxID ${order.trxId}`}{order.note&&<><br/>Note: {order.note}</>}</p>
          <a className="btn btn-outline btn-sm" target="_blank" rel="noreferrer" href={`https://wa.me/88${order.customer.phone}`}>WhatsApp Karein</a></div>
        <div className="panel" style={{marginTop:16}}><h3>Status Badlein</h3>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            {["pending","confirmed","packed","shipped","delivered","cancelled"].map(s=>
              <button key={s} className={`chip ${order.status===s?"active":""}`} onClick={()=>setStatus(s)}>{s}</button>)}
          </div>
          <ul className="timeline">{(order.events||[]).map((e:any,i:number)=>
            <li key={i} className="done"><b>{e.status}</b><div className="muted" style={{fontSize:".88rem"}}>{new Date(e.at).toLocaleString()}</div></li>)}</ul>
        </div>
      </div>
    </div></AdminShell>;
}
export function AdminStockPage(){
  useTitle("Admin Stock");
  const {products,setProducts,setToast}=useStore();
  return <AdminShell><h1>Stock</h1><p className="muted">5 ya kam stock laal dikhega. Number badal kar bahar click karein, save ho jayega.</p>
    <div className="table-wrap"><table><thead><tr><th>Product</th><th>SKU</th><th>Price</th><th>Stock</th></tr></thead>
    <tbody>{products.map((p:any)=><tr key={p.id}><td><b>{p.name}</b></td><td>{p.sku}</td><td>{money(p.price)}</td>
      <td><input type="number" defaultValue={p.stock} className={p.stock<=5?"low":""} style={{width:110}}
        onBlur={e=>{setProducts(products.map((x:any)=>x.id===p.id?{...x,stock:+e.target.value||0}:x));setToast("Stock update ho gaya")}}/></td></tr>)}</tbody></table></div>
  </AdminShell>;
}
export function AdminCouponsPage(){
  useTitle("Admin Coupons");
  const {coupons,setCoupons,setToast}=useStore();
  const [code,setCode]=useState(""); const [percent,setPercent]=useState(10);
  return <AdminShell><h1>Coupons</h1>
    <div style={{display:"flex",gap:8,margin:"16px 0",flexWrap:"wrap"}}>
      <input placeholder="CODE" value={code} onChange={e=>setCode(e.target.value.toUpperCase())} style={{flex:1,minWidth:160}}/>
      <input type="number" value={percent} onChange={e=>setPercent(+e.target.value)} style={{width:110}} aria-label="Percent"/>
      <button className="btn" onClick={()=>{if(!code.trim()||percent<1||percent>90){setToast("Sahi code aur percent dein");return}
        setCoupons([...coupons.filter((c:any)=>c.code!==code),{code,percent,active:true}]);setCode("");setToast("Coupon save ho gaya")}}>Add</button></div>
    <div className="table-wrap"><table><thead><tr><th>Code</th><th>Discount</th><th>Active</th><th>Action</th></tr></thead>
    <tbody>{coupons.map((c:any)=><tr key={c.code}><td><b>{c.code}</b></td><td>{c.percent}%</td><td>{c.active?"Haan":"Nahi"}</td>
      <td><button className="btn btn-outline btn-sm" onClick={()=>setCoupons(coupons.map((x:any)=>x.code===c.code?{...x,active:!x.active}:x))}>{c.active?"Band Karein":"Chalu Karein"}</button>{" "}
      <button className="btn btn-outline btn-sm" onClick={()=>setCoupons(coupons.filter((x:any)=>x.code!==c.code))}>Delete</button></td></tr>)}</tbody></table></div>
  </AdminShell>;
}
export function AdminCustomersPage(){
  useTitle("Admin Customers");
  const {orders,users,messages,subscribers}=useStore();
  const customers=useMemo(()=>{const map=new Map();
    orders.forEach((o:any)=>{const c=map.get(o.customer.phone)||{...o.customer,orders:0,spent:0};
      c.orders++;c.spent+=o.total;map.set(o.customer.phone,c)});
    return [...map.values()]},[orders]);
  return <AdminShell><h1>Customers</h1>
    {customers.length===0&&users.length===0?<Empty icon="users" text="Abhi customer nahi hai — order aate hi yahan dikhenge"/>
    :<div className="table-wrap"><table><thead><tr><th>Naam</th><th>Mobile</th><th>Address</th><th>Orders</th><th>Total Kharcha</th></tr></thead>
    <tbody>{customers.map((c:any)=><tr key={c.phone}><td><b>{c.name}</b></td><td>{c.phone}</td>
      <td>{c.address}, {c.district}</td><td>{c.orders}</td><td>{money(c.spent)}</td></tr>)}
      {users.filter((u:any)=>!customers.find((c:any)=>c.phone===u.phone)).map((u:any)=>
        <tr key={u.phone}><td><b>{u.name}</b></td><td>{u.phone}</td><td>—</td><td>0</td><td>{money(0)}</td></tr>)}
    </tbody></table></div>}
    <div className="two-col" style={{marginTop:18}}>
      <div className="panel"><h3>Contact Messages ({messages.length})</h3>
        {messages.length===0?<p className="muted">Koi message nahi</p>:messages.map((m:any,i:number)=>
          <p key={i}><b>{m.name}</b> ({m.phone})<br/><span className="muted">{m.message}</span></p>)}</div>
      <div className="panel"><h3>Newsletter ({subscribers.length})</h3>
        {subscribers.length===0?<p className="muted">Koi subscriber nahi</p>:subscribers.map((s:string)=><p key={s}>{s}</p>)}</div>
    </div></AdminShell>;
}
export function AdminReviewsPage(){
  useTitle("Admin Reviews");
  const {reviews,setReviews,setToast}=useStore();
  return <AdminShell><h1>Reviews</h1>
    {reviews.map((r:any)=><div key={r.id} className="panel" style={{marginTop:14}}>
      <b>{r.name}</b> · {r.rating}/5 rating · <span className={r.approved?"save":"low"}>{r.approved?"Approved":"Pending"}</span>
      <p>“{r.text}”</p><p className="muted">{r.product}</p>
      <div style={{display:"flex",gap:8}}>
        {!r.approved&&<button className="btn btn-sm" onClick={()=>{setReviews(reviews.map((x:any)=>x.id===r.id?{...x,approved:true}:x));setToast("Review approve ho gaya")}}>Approve</button>}
        <button className="btn btn-outline btn-sm" onClick={()=>setReviews(reviews.filter((x:any)=>x.id!==r.id))}>Delete</button>
      </div></div>)}
  </AdminShell>;
}
export function AdminSettingsPage(){
  useTitle("Admin Settings");
  const {settings,setSettings,setToast}=useStore();
  const [form,setForm]=useState(settings);
  return <AdminShell><h1>Settings</h1>
    <form className="panel" style={{marginTop:18,maxWidth:640}} onSubmit={e=>{e.preventDefault();
      setSettings({...form,deliveryDhaka:+form.deliveryDhaka,deliveryOutside:+form.deliveryOutside});
      setToast("Settings save ho gayi Storefront par dikhegi");}}>
      <div className="field"><label>Announcement Bar Text</label>
        <input value={form.announcement} onChange={e=>setForm({...form,announcement:e.target.value})}/></div>
      <div className="form-grid">
        <div className="field"><label>Delivery Charge — Dhaka (৳)</label>
          <input type="number" value={form.deliveryDhaka} onChange={e=>setForm({...form,deliveryDhaka:e.target.value})}/></div>
        <div className="field"><label>Delivery Charge — Dhaka Bahar (৳)</label>
          <input type="number" value={form.deliveryOutside} onChange={e=>setForm({...form,deliveryOutside:e.target.value})}/></div>
      </div>
      <p className="muted">Brand naam, phone, WhatsApp, coupon aur currency <code>src/data.ts</code> ke CONFIG me hai — wahan se badlein (README me steps hain).</p>
      <button className="btn">Save Karein</button>
    </form></AdminShell>;
}
