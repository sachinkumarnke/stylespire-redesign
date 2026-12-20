import { SEED, ok, fail, supabaseConfigured, supa, requireAdmin, dataSource, orderRowToUI, productRowToUI } from "@/server";

// Dashboard stats + truthful dataSource. dataSource env presence se computed
// hai; Supabase mode me asal DB query chalti hai — fail ho to error jata hai,
// jhooti "connected" chip nahi banti.
export async function GET(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  if (!supabaseConfigured()) {
    return ok({ dataSource: "demo", adminEmail: auth.email, orders: 0, revenue: 0,
      products: SEED.products.length, lowStock: SEED.products.filter((p: any) => p.stock <= 5).length,
      lowStockList: SEED.products.filter((p: any) => p.stock <= 5).slice(0, 5),
      pendingReviews: (SEED.reviews || []).filter((r: any) => !r.approved).length,
      messages: 0, subscribers: 0, recentOrders: [], sales7d: [] }, true);
  }
  try {
    const [orders, products, reviews, messages, subscribers] = await Promise.all([
      supa("orders?select=*,order_items(*),order_events(*)&order=created_at.desc"),
      supa("products?select=*,product_variants(*)"),
      supa("reviews?select=id,approved"),
      supa("contact_messages?select=id"),
      supa("newsletter_subscribers?select=id"),
    ]);
    const live = orders.filter((o: any) => o.status !== "cancelled");
    const sales7d = [...Array(7)].map((_, i) => {
      const d = new Date(Date.now() - (6 - i) * 86400000);
      const total = live.filter((o: any) => new Date(o.created_at).toDateString() === d.toDateString())
        .reduce((a: number, o: any) => a + (+o.total || 0), 0);
      const prev = live.filter((o: any) => new Date(o.created_at).toDateString() === new Date(d.getTime() - 7 * 86400000).toDateString())
        .reduce((a: number, o: any) => a + (+o.total || 0), 0);
      return { date: d.toISOString().slice(0, 10), label: d.toLocaleDateString("en-GB", { weekday: "short" }), total, prevTotal: prev };
    });
    const low = products.filter((p: any) => p.stock <= 5);
    return ok({ dataSource: dataSource(), adminEmail: auth.email,
      orders: orders.length, revenue: live.reduce((a: number, o: any) => a + (+o.total || 0), 0),
      products: products.length, lowStock: low.length,
      lowStockList: low.slice(0, 5).map(productRowToUI),
      pendingReviews: reviews.filter((r: any) => !r.approved).length,
      messages: messages.length, subscribers: subscribers.length,
      recentOrders: orders.slice(0, 5).map(orderRowToUI), sales7d });
  } catch (e: any) {
    return fail(`Supabase configured hai par DB jawab nahi de raha: ${e.message}`, 502);
  }
}
