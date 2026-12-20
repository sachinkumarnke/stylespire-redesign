import { SEED, ok, supabaseConfigured, supa } from "@/server";
export async function GET() {
  if (supabaseConfigured()) {
    try { const orders = await supa("orders?select=total,status");
      return ok({ orders: orders.length, revenue: orders.filter((o:any)=>o.status!=="cancelled")
        .reduce((a:number,o:any)=>a+ +o.total,0), products: SEED.products.length }); } catch { /* demo */ }
  }
  return ok({ orders:0, revenue:0, products:SEED.products.length,
    lowStock:SEED.products.filter((p:any)=>p.stock<=5).length }, true);
}
