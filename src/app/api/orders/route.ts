import { SEED, COUPONS, ok, fail, orderNo, supabaseConfigured, supa, revalidateStore } from "@/server";

// Order create. Supabase mode me: price/stock/coupon/delivery sab DB se
// (client price par bharosa nahi), phir create_order RPC ek transaction me
// order + items + event + customer banata hai AUR stock decrement karta hai
// (products.stock + matching product_variants.stock). Stock kam ho to RPC
// exception deta hai aur order nahi banta — honest error customer ko jata hai.
// DB fail ho to demo order ka jhooth nahi bolte.
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) return fail("Galat request");
  if (body.website) return fail("Spam roka gaya", 400); // honeypot
  const customer = body.customer || {};
  if (!customer.name || String(customer.name).trim().length < 3) return fail("Poora naam likhein");
  if (!/^01\d{9}$/.test(customer.phone || "")) return fail("Sahi mobile likhein (01XXXXXXXXX)");
  if (!customer.address || String(customer.address).trim().length < 10) return fail("Poora address likhein");
  const items = Array.isArray(body.items) ? body.items : [];
  if (!items.length) return fail("Cart khaali hai");
  const zone = customer.zone === "outside" ? "outside" : "dhaka";
  const no = orderNo();

  if (!supabaseConfigured()) {
    // Demo mode: seed price se total, order browser me rehta hai.
    let subtotal = 0;
    for (const l of items) {
      const p = SEED.products.find((x: any) => x.id === l.productId || x.slug === l.slug);
      subtotal += (p ? p.price : +l.price || 0) * Math.min(10, Math.max(1, +l.qty || 1));
    }
    const coupon = COUPONS.find(c => c.code === String(body.coupon || "").toUpperCase() && c.active);
    const discount = coupon ? Math.round(subtotal * coupon.percent / 100) : 0;
    const delivery = subtotal - discount >= 999 ? 0 : (zone === "dhaka" ? 70 : 130);
    return ok({ orderNo: no, subtotal, discount, delivery, total: subtotal - discount + delivery, status: "pending" }, true);
  }

  try {
    const slugs = [...new Set(items.map((l: any) => l.slug).filter(Boolean))];
    if (!slugs.length) return fail("Cart items me product slug nahi hai");
    const rows = await supa(`products?slug=in.(${slugs.map(s => `"${String(s).replace(/"/g, "")}"`).join(",")})&select=slug,name,price,stock,active`);
    const bySlug = new Map<string, any>(rows.map((r: any) => [r.slug, r]));
    let subtotal = 0;
    const rpcItems: any[] = [];
    for (const l of items) {
      const p = bySlug.get(l.slug);
      if (!p || p.active === false) return fail(`Product available nahi hai: ${l.name || l.slug}`, 409);
      const qty = Math.min(10, Math.max(1, Math.floor(+l.qty || 1)));
      if (p.stock < qty) return fail(`Stock kam hai: ${p.name} (sirf ${p.stock} bache hain)`, 409);
      subtotal += (+p.price) * qty;
      rpcItems.push({ slug: p.slug, name: p.name, size: l.size || null, colour: l.colour || null, qty, price: +p.price });
    }
    let discount = 0;
    const code = String(body.coupon || "").trim().toUpperCase();
    if (code) {
      const found = await supa(`coupons?code=eq.${encodeURIComponent(code)}&active=eq.true&select=percent`);
      if (!found?.[0]) return fail("Ye coupon valid nahi hai", 409);
      discount = Math.round(subtotal * found[0].percent / 100);
    }
    const settingsRows = await supa("settings?select=key,value").catch(() => []);
    const settings = Object.fromEntries((settingsRows || []).map((r: any) => [r.key, r.value]));
    const freeAbove = +settings.freeDeliveryAbove || 999;
    const delivery = subtotal - discount >= freeAbove ? 0
      : zone === "dhaka" ? (+settings.deliveryDhaka || 70) : (+settings.deliveryOutside || 130);
    const total = subtotal - discount + delivery;
    const result = await supa("rpc/create_order", { method: "POST", body: JSON.stringify({
      p_order_no: no, p_customer: { ...customer, zone }, p_items: rpcItems, p_subtotal: subtotal,
      p_discount: discount, p_delivery: delivery, p_total: total,
      p_payment: body.payment || "cod", p_trx_id: body.trxId || null, p_note: body.note || null }) });
    revalidateStore();
    return ok({ orderNo: result?.order_no || no, subtotal, discount, delivery, total, status: "pending" });
  } catch (e: any) {
    const msg = String(e?.message || "");
    if (msg.includes("stock_kam")) return fail("Stock kam ho gaya hai — cart update karke dobara try karein", 409);
    return fail(`Order save nahi hua: ${msg || "server error"} — dobara try karein ya WhatsApp karein`, 502);
  }
}
