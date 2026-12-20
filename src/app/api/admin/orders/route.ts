import { ok, fail, supabaseConfigured, supa, requireAdmin, orderRowToUI } from "@/server";

// Admin orders: Supabase se asal orders (items + events ke saath).
// Status badalne par orders.status update + order_events me timeline entry.
const STATUSES = ["pending", "confirmed", "packed", "shipped", "delivered", "cancelled"];
const LABELS: any = { pending: "Order mil gaya", confirmed: "Order confirm ho gaya", packed: "Pack ho gaya", shipped: "Bhej diya gaya", delivered: "Deliver ho gaya", cancelled: "Order cancel ho gaya" };

export async function GET(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  if (!supabaseConfigured()) return ok([], true);
  try {
    const rows = await supa("orders?select=*,order_items(*),order_events(*)&order=created_at.desc");
    return ok(rows.map(orderRowToUI));
  } catch (e: any) { return fail(`Orders load nahi hue: ${e.message}`, 502); }
}
export async function PATCH(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  const body = await req.json().catch(() => null);
  if (!body?.orderNo || !STATUSES.includes(body.status)) return fail("Order number aur sahi status dein");
  if (!supabaseConfigured()) return ok({ saved: true, demo: true }, true);
  try {
    const [updated] = await supa(`orders?order_no=eq.${encodeURIComponent(body.orderNo)}`,
      { method: "PATCH", body: JSON.stringify({ status: body.status }) });
    if (!updated) return fail("Order nahi mila", 404);
    await supa("order_events", { method: "POST", body: JSON.stringify({ order_id: updated.id, status: body.status, label: LABELS[body.status] }) });
    const [full] = await supa(`orders?id=eq.${updated.id}&select=*,order_items(*),order_events(*)`);
    return ok(orderRowToUI(full));
  } catch (e: any) { return fail(`Status update nahi hua: ${e.message}`, 502); }
}
export async function POST() { return fail("Order admin se create nahi hota — storefront checkout se aata hai", 405); }
export async function DELETE() { return fail("Order delete nahi hota — status cancelled karein", 405); }
