import { ok, supabaseConfigured, supa } from "@/server";
export async function GET() {
  if (supabaseConfigured()) {
    try { const rows = await supa("settings?select=key,value");
      if (rows?.length) return ok(Object.fromEntries(rows.map((r:any)=>[r.key,r.value]))); } catch { /* fallback */ }
  }
  return ok({ announcement:"Cash on Delivery pure Bangladesh me · Coupon SPIRE10 = extra 10% OFF",
    deliveryDhaka:70, deliveryOutside:130, freeDeliveryAbove:999 }, true);
}
