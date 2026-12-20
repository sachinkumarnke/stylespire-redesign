import { SEED, COUPONS, ok, supabaseConfigured, supa } from "@/server";
// Admin API: Supabase mode me service-role se data; demo mode me seed data.
// Asal protection: middleware demo cookie / Supabase session check karta hai,
// aur Supabase RLS admin policies schema.sql me hain.
export async function GET() {
  if (supabaseConfigured()) {
    const table = ("categories" as string) === "stock" ? "products" : ("categories" as string) === "customers" ? "customers" : "categories";
    try { return ok(await supa(table + "?select=*")); } catch { /* demo fallback */ }
  }
  const demo:any = { products: SEED.products, categories: SEED.categories, orders: [],
    stock: SEED.products.map((p:any)=>({id:p.id,name:p.name,stock:p.stock})),
    coupons: COUPONS, customers: [], reviews: SEED.reviews,
    settings: { announcement:"Cash on Delivery pure Bangladesh me", deliveryDhaka:70, deliveryOutside:130 } };
  return ok(demo["categories"] ?? [], true);
}
export async function POST(req: Request) {
  const body = await req.json().catch(()=>({}));
  if (supabaseConfigured()) {
    const table = ("categories" as string) === "stock" ? "products" : "categories";
    try { return ok(await supa(table, { method:"POST", body: JSON.stringify(body) })); } catch { /* demo */ }
  }
  return ok({ saved:true, ...body }, true);
}
export async function PATCH(req: Request) {
  const body = await req.json().catch(()=>({}));
  return ok({ saved:true, ...body }, !supabaseConfigured());
}
export async function DELETE() { return ok({ deleted:true }, !supabaseConfigured()); }
