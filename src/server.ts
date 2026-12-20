// Server-only helpers. SUPABASE_SERVICE_ROLE_KEY kabhi client ko nahi jata.
import seed from "./seed.json";
import { resolveImage } from "./images";
export const supabaseConfigured = () => Boolean((process.env.NEXT_PUBLIC_SUPABASE_URL||process.env.SUPABASE_URL) && process.env.SUPABASE_SERVICE_ROLE_KEY);
export async function supa(path:string, init:any={}) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const res = await fetch(`${url}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: key!, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=representation", ...(init.headers||{}) },
  });
  const data = await res.json().catch(()=>null);
  if (!res.ok) throw new Error(data?.message || `Supabase ${res.status}`);
  return data;
}
export const ok = (data:any, demo=false) => Response.json({ ok:true, data, error:null, ...(demo?{demo:true}:{}) });
export const fail = (error:string, status=400) => Response.json({ ok:false, data:null, error }, { status });
export const SEED:any = seed;
// Demo/API responses me bhi embedded data-URI images bhejo.
for (const c of SEED.categories||[]) c.image = resolveImage(c.image);
for (const p of SEED.products||[]) { p.image = resolveImage(p.image); if (Array.isArray(p.images)) p.images = p.images.map((i:string)=>resolveImage(i)); }
export const COUPONS = [{code:"SPIRE10",percent:10,active:true},{code:"EID15",percent:15,active:true}];
export const orderNo = () => "SS-"+new Date().toISOString().slice(0,10).replace(/-/g,"")+"-"+Math.floor(1000+Math.random()*9000);
export function filterProducts(list:any[], sp:URLSearchParams) {
  let out=[...list];
  const get=(k:string)=>sp.get(k)||"";
  if(get("category")) out=out.filter(p=>p.category===get("category"));
  if(get("sub")) out=out.filter(p=>p.sub===get("sub"));
  if(get("tag")) out=out.filter(p=>p.tags?.includes(get("tag")));
  if(get("q")) { const q=get("q").toLowerCase(); out=out.filter(p=>(p.name+" "+p.category).toLowerCase().includes(q)); }
  if(get("min")) out=out.filter(p=>p.price>=+get("min"));
  if(get("max")) out=out.filter(p=>p.price<=+get("max"));
  if(get("inStock")==="1") out=out.filter(p=>p.stock>0);
  const sort=get("sort");
  if(sort==="price_asc") out.sort((a,b)=>a.price-b.price);
  if(sort==="price_desc") out.sort((a,b)=>b.price-a.price);
  if(sort==="discount") out.sort((a,b)=>((b.compareAt-b.price)/b.compareAt)-((a.compareAt-a.price)/a.compareAt));
  if(sort==="bestselling") out.sort((a,b)=>(b.sold||0)-(a.sold||0));
  if(sort==="newest") out.sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));
  return out;
}
