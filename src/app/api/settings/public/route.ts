import { ok, fail, supabaseConfigured, supa, dataSource } from "@/server";

// Public settings + truthful dataSource (env presence se computed).
// Admin chip aur login page yahi padhte hain.
const DEFAULTS = { announcement: "Cash on Delivery pure Bangladesh me · Coupon SPIRE10 = extra 10% OFF", deliveryDhaka: 70, deliveryOutside: 130, freeDeliveryAbove: 999 };
export async function GET() {
  if (supabaseConfigured()) {
    try {
      const rows = await supa("settings?select=key,value");
      return ok({ ...DEFAULTS, ...Object.fromEntries((rows || []).map((r: any) => [r.key, r.value])), dataSource: dataSource() });
    } catch (e: any) { return fail(`Settings load nahi hui: ${e.message}`, 502); }
  }
  return ok({ ...DEFAULTS, dataSource: "demo" }, true);
}
