// SERVER-ONLY helpers. Ye file sirf Route Handlers (src/app/api/**) se import
// hoti hai. `server-only` package installed nahi hai aur naya dependency nahi
// jodna hai, isliye runtime guard hai: client bundle me galti se aa jaye to
// turant throw karega. Service-role key kabhi client ko nahi jata — sirf
// yahin, server par, padha jata hai.
if (typeof window !== "undefined") {
  throw new Error("src/server.ts client par import ho gaya — ye server-only hai");
}
import { revalidatePath } from "next/cache";
import seed from "./seed.json";
import { resolveImage } from "./images";

const supabaseUrl = () => process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || "";
export const supabaseConfigured = () => Boolean(supabaseUrl() && process.env.SUPABASE_SERVICE_ROLE_KEY);
// Truthful data-source: env presence se computed, kabhi hard-coded nahi.
// URL + service-role key dono hon tabhi 'supabase', warna 'demo'.
export const dataSource = (): "supabase" | "demo" => (supabaseConfigured() ? "supabase" : "demo");

export async function supa(path: string, init: any = {}) {
  const url = supabaseUrl();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase env vars set nahi hain");
  const res = await fetch(`${url}/rest/v1/${path}`, {
    ...init,
    cache: "no-store",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=representation", ...(init.headers || {}) },
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) throw new Error(data?.message || data?.hint || `Supabase ${res.status}`);
  return data;
}

// Har response me dataSource jata hai taaki UI sach dikha sake.
export const ok = (data: any, demo = false) =>
  Response.json({ ok: true, data, error: null, dataSource: demo ? "demo" : dataSource(), ...(demo ? { demo: true } : {}) });
export const fail = (error: string, status = 400) =>
  Response.json({ ok: false, data: null, error, dataSource: dataSource() }, { status });

export const SEED: any = seed;
// Demo/API responses me bhi embedded data-URI images bhejo.
for (const c of SEED.categories || []) c.image = resolveImage(c.image);
for (const p of SEED.products || []) { p.image = resolveImage(p.image); if (Array.isArray(p.images)) p.images = p.images.map((i: string) => resolveImage(i)); }
export const COUPONS = [{ code: "SPIRE10", percent: 10, active: true }, { code: "EID15", percent: 15, active: true }];
export const orderNo = () => "SS-" + new Date().toISOString().slice(0, 10).replace(/-/g, "") + "-" + Math.floor(1000 + Math.random() * 9000);

// ---- Admin auth guard -------------------------------------------------------
// Supabase mode: Supabase Auth access token (Authorization: Bearer ya
// ss_admin_token cookie) verify hota hai aur email `admins` table me hona
// chahiye. Demo mode (env nahi): sirf demo cookie, aur writes waise bhi
// localStorage me rehte hain — server par kuch save nahi hota.
function cookieValue(req: Request, name: string) {
  const raw = req.headers.get("cookie") || "";
  for (const part of raw.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return decodeURIComponent(v.join("="));
  }
  return "";
}
export async function requireAdmin(req: Request): Promise<{ email: string } | Response> {
  if (!supabaseConfigured()) {
    // Demo auth SIRF local dev me. Production me demo login kabhi nahi chalta.
    if (process.env.NODE_ENV !== "production" && cookieValue(req, "ss_demo_admin") === "1") return { email: "demo@local" };
    if (process.env.NODE_ENV === "production")
      return fail("Supabase env set nahi hai — production admin login band hai", 503);
    return fail("Admin login chahiye", 401);
  }
  const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "") || cookieValue(req, "ss_admin_token");
  if (!token) return fail("Admin login chahiye — Supabase Auth se login karein", 401);
  try {
    const res = await fetch(`${supabaseUrl()}/auth/v1/user`, {
      cache: "no-store",
      headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY!, Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return fail("Session expire ho gaya — dobara login karein", 401);
    const user = await res.json();
    const email = String(user?.email || "").toLowerCase();
    if (!email) return fail("Session me email nahi mila", 401);
    const admins = await supa(`admins?email=eq.${encodeURIComponent(email)}&select=email`);
    if (!admins?.length) return fail(`Ye email (${email}) admins table me nahi hai — Supabase SQL Editor me insert karein`, 403);
    return { email };
  } catch (e: any) {
    return fail(`Admin verify nahi hua: ${e?.message || "network error"}`, 502);
  }
}

// ---- Revalidation -----------------------------------------------------------
// Admin write ke baad storefront paths refresh, taaki incognito me bhi naya
// data dikhe.
export function revalidateStore(extra: string[] = []) {
  const paths = ["/", "/shop", "/categories", "/new-arrivals", "/best-sellers", "/offers", ...extra];
  for (const p of paths) { try { revalidatePath(p); } catch { /* route handler ke bahar no-op */ } }
  try { revalidatePath("/category/[slug]", "page"); } catch {}
  try { revalidatePath("/product/[slug]", "page"); } catch {}
}

// ---- Row <-> UI shape mapping ----------------------------------------------
export function productRowToUI(r: any) {
  const images = Array.isArray(r.images) ? r.images : [];
  return {
    id: r.id, slug: r.slug, name: r.name, category: r.category_slug || "", sub: r.sub_slug || "",
    price: +r.price || 0, compareAt: +(r.compare_at ?? r.price) || 0, stock: +r.stock || 0,
    sku: r.sku || "", description: r.description || "", features: r.features || [],
    image: resolveImage(images[0] || "/images/img-02.jpg"), images: images.map((i: string) => resolveImage(i)),
    rawImages: images, sizes: r.sizes || [], colours: r.colours || [], tags: r.tags || [],
    rating: +(r.rating ?? 0), reviewsCount: r.reviews_count || 0, active: r.active !== false,
    createdAt: r.created_at || "", variants: (r.product_variants || []).map((v: any) => ({
      id: v.id, size: v.size || "", colour: v.colour || "", stock: +v.stock || 0, sku: v.sku || "" })),
  };
}
// Client se aaya product -> DB row. Whitelist: ajnabi fields DB me nahi jate.
// Data-URI images DB me nahi daalte (bahut bade) — sirf path/URL rakho.
export function productUIToRow(p: any) {
  const cleanImg = (i: any) => (typeof i === "string" && !i.startsWith("data:") ? i : null);
  const images = (Array.isArray(p.rawImages) && p.rawImages.length ? p.rawImages
    : Array.isArray(p.images) && p.images.length ? p.images : [p.image]).map(cleanImg).filter(Boolean);
  const row: any = {
    slug: String(p.slug || "").trim(), name: String(p.name || "").trim(),
    category_slug: p.category || p.category_slug || null, sub_slug: p.sub || p.sub_slug || null,
    price: +p.price || 0, compare_at: +p.compareAt || +p.compare_at || +p.price || 0,
    stock: Math.max(0, Math.floor(+p.stock || 0)), sku: p.sku || null,
    description: p.description || "", features: Array.isArray(p.features) ? p.features : [],
    images: images.length ? images : ["/images/img-02.jpg"],
    sizes: Array.isArray(p.sizes) ? p.sizes : [], colours: Array.isArray(p.colours) ? p.colours : [],
    tags: Array.isArray(p.tags) ? p.tags : [],
  };
  if (p.active !== undefined) row.active = Boolean(p.active);
  return row;
}
export function orderRowToUI(r: any) {
  return {
    id: r.id, orderNo: r.order_no,
    customer: { name: r.customer_name || "", phone: r.customer_phone || "", address: r.address || "", area: r.area || "", district: r.district || "", zone: r.zone || "" },
    items: (r.order_items || []).map((i: any) => ({ slug: i.product_slug, name: i.name, size: i.size || "", colour: i.colour || "", qty: i.qty, price: +i.price || 0, image: "/images/img-02.jpg" })),
    subtotal: +r.subtotal || 0, discount: +r.discount || 0, delivery: +r.delivery || 0, total: +r.total || 0,
    payment: r.payment || "cod", trxId: r.trx_id || "", note: r.note || "",
    status: r.status || "pending", createdAt: r.created_at || "",
    events: (r.order_events || []).slice().sort((a: any, b: any) => String(a.created_at).localeCompare(String(b.created_at)))
      .map((e: any) => ({ status: e.status, label: e.label || e.status, at: e.created_at })),
  };
}
export function categoryRowsToUI(rows: any[]) {
  const parents = rows.filter(r => !r.parent_slug);
  return parents.map(c => ({
    id: c.id, slug: c.slug, name: c.name, image: resolveImage(c.image || "/images/img-01.jpg"),
    subs: rows.filter(r => r.parent_slug === c.slug).map(s => ({ slug: s.slug, name: s.name })),
  }));
}

export function filterProducts(list: any[], sp: URLSearchParams) {
  let out = [...list];
  const get = (k: string) => sp.get(k) || "";
  if (get("category")) out = out.filter(p => (p.category || p.category_slug) === get("category"));
  if (get("sub")) out = out.filter(p => (p.sub || p.sub_slug) === get("sub"));
  if (get("tag")) out = out.filter(p => p.tags?.includes(get("tag")));
  if (get("q")) { const q = get("q").toLowerCase(); out = out.filter(p => (p.name + " " + (p.category || "")).toLowerCase().includes(q)); }
  if (get("min")) out = out.filter(p => p.price >= +get("min"));
  if (get("max")) out = out.filter(p => p.price <= +get("max"));
  if (get("inStock") === "1") out = out.filter(p => p.stock > 0);
  const sort = get("sort");
  if (sort === "price_asc") out.sort((a, b) => a.price - b.price);
  if (sort === "price_desc") out.sort((a, b) => b.price - a.price);
  if (sort === "discount") out.sort((a, b) => ((b.compareAt - b.price) / b.compareAt) - ((a.compareAt - a.price) / a.compareAt));
  if (sort === "bestselling") out.sort((a, b) => (b.sold || 0) - (a.sold || 0));
  if (sort === "newest") out.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  return out;
}
