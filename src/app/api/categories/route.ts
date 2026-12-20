import { SEED, ok, supabaseConfigured, supa } from "@/server";
export async function GET() {
  if (supabaseConfigured()) {
    try { const rows = await supa("categories?select=*&order=sort_order");
      if (rows?.length) return ok(rows); } catch { /* fallback */ }
  }
  return ok(SEED.categories.map((c:any)=>({ ...c,
    productCount: SEED.products.filter((p:any)=>p.category===c.slug).length })), true);
}
