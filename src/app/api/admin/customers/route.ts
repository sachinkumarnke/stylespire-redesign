import { ok, fail, supabaseConfigured, supa, requireAdmin } from "@/server";

// Customers + contact messages + newsletter subscribers ek saath (admin page ke liye).
export async function GET(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  if (!supabaseConfigured()) return ok({ customers: [], messages: [], subscribers: [] }, true);
  try {
    const [customers, messages, subscribers, orders] = await Promise.all([
      supa("customers?select=*&order=created_at.desc"),
      supa("contact_messages?select=*&order=created_at.desc"),
      supa("newsletter_subscribers?select=*&order=created_at.desc"),
      supa("orders?select=customer_phone,total,status,address,district"),
    ]);
    const enriched = customers.map((c: any) => {
      const mine = orders.filter((o: any) => o.customer_phone === c.phone);
      return { ...c, orders: mine.length, spent: mine.filter((o: any) => o.status !== "cancelled").reduce((a: number, o: any) => a + (+o.total || 0), 0),
        address: mine[0]?.address || "", district: mine[0]?.district || "" };
    });
    return ok({ customers: enriched, messages, subscribers });
  } catch (e: any) { return fail(`Customers load nahi hue: ${e.message}`, 502); }
}
export async function DELETE(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  const sp = new URL(req.url).searchParams;
  const type = sp.get("type"), id = sp.get("id");
  const table = type === "message" ? "contact_messages" : type === "subscriber" ? "newsletter_subscribers" : null;
  if (!table || !id) return fail("type (message|subscriber) aur id dein");
  if (!supabaseConfigured()) return ok({ deleted: true, demo: true }, true);
  try {
    await supa(`${table}?id=eq.${encodeURIComponent(id)}`, { method: "DELETE", headers: { Prefer: "return=minimal" } });
    return ok({ deleted: true });
  } catch (e: any) { return fail(`Delete nahi hua: ${e.message}`, 502); }
}
export async function POST() { return fail("Customer order se banta hai", 405); }
export async function PATCH() { return fail("Customer edit abhi supported nahi hai", 405); }
