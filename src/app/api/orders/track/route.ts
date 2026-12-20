import { ok, fail, supabaseConfigured, supa, orderRowToUI } from "@/server";

export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const orderNo = sp.get("orderNo") || "", phone = sp.get("phone") || "";
  if (!orderNo || !phone) return fail("Order number aur mobile dein");
  if (!supabaseConfigured())
    return fail("Demo mode me order is browser ke Account page me dikhta hai", 404);
  try {
    const rows = await supa(`orders?order_no=eq.${encodeURIComponent(orderNo)}&select=*,order_items(*),order_events(*)`);
    const o = rows?.[0];
    if (!o || o.customer_phone !== phone) return fail("Order nahi mila — number aur mobile check karein", 404);
    return ok(orderRowToUI(o));
  } catch (e: any) { return fail(`Track nahi hua: ${e.message}`, 502); }
}
