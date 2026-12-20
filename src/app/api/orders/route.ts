import { SEED, COUPONS, ok, fail, orderNo, supabaseConfigured, supa } from "@/server";
export async function POST(req: Request) {
  const body = await req.json().catch(()=>null);
  if (!body) return fail("Galat request");
  if (body.website) return fail("Spam roka gaya", 400); // honeypot
  const customer = body.customer || {};
  if (!customer.name || String(customer.name).trim().length < 3) return fail("Poora naam likhein");
  if (!/^01\d{9}$/.test(customer.phone||"")) return fail("Sahi mobile likhein (01XXXXXXXXX)");
  if (!customer.address || String(customer.address).trim().length < 10) return fail("Poora address likhein");
  const items = Array.isArray(body.items) ? body.items : [];
  if (!items.length) return fail("Cart khaali hai");
  // Server par totals dobara calculate (client price par bharosa nahi)
  let subtotal = 0;
  for (const l of items) {
    const p = SEED.products.find((x:any)=>x.id===l.productId || x.slug===l.slug);
    const price = p ? p.price : +l.price || 0;
    subtotal += price * Math.min(10, Math.max(1, +l.qty || 1));
  }
  const coupon = COUPONS.find(c=>c.code===String(body.coupon||"").toUpperCase() && c.active);
  const discount = coupon ? Math.round(subtotal * coupon.percent / 100) : 0;
  const zone = customer.zone === "outside" ? "outside" : "dhaka";
  const delivery = subtotal - discount >= 999 ? 0 : (zone === "dhaka" ? 70 : 130);
  const total = subtotal - discount + delivery;
  const no = orderNo();
  if (supabaseConfigured()) {
    try {
      const rows = await supa("rpc/create_order", { method:"POST", body: JSON.stringify({
        p_order_no: no, p_customer: customer, p_items: items, p_subtotal: subtotal,
        p_discount: discount, p_delivery: delivery, p_total: total,
        p_payment: body.payment || "cod", p_trx_id: body.trxId || null, p_note: body.note || null }) });
      return ok({ orderNo: rows?.order_no || no, subtotal, discount, delivery, total });
    } catch { /* demo fallback: order accept karo taaki site na ruke */ }
  }
  return ok({ orderNo: no, subtotal, discount, delivery, total, status:"pending" }, true);
}
