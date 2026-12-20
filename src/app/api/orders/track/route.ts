import { ok, fail, supabaseConfigured, supa } from "@/server";
export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const orderNo = sp.get("orderNo")||"", phone = sp.get("phone")||"";
  if (supabaseConfigured()) {
    try { const rows = await supa(`orders?order_no=eq.${encodeURIComponent(orderNo)}&select=*,order_items(*),order_events(*)`);
      const o = rows?.[0];
      if (o && o.customer_phone === phone) return ok(o);
    } catch { /* fallback */ }
  }
  return fail("Order nahi mila — demo mode me order is browser ke Account page me dikhta hai", 404);
}
