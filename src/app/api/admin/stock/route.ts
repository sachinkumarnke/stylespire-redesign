import { SEED, ok, fail, supabaseConfigured, supa, requireAdmin, revalidateStore, productRowToUI } from "@/server";

// Stock: products.stock + product_variants.stock dono yahan se update hote hain.
export async function GET(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  if (!supabaseConfigured()) return ok(SEED.products.map((p: any) => ({ id: p.id, name: p.name, sku: p.sku, price: p.price, stock: p.stock, variants: [] })), true);
  try {
    const rows = await supa("products?select=*,product_variants(*)&order=name");
    return ok(rows.map(productRowToUI));
  } catch (e: any) { return fail(`Stock load nahi hua: ${e.message}`, 502); }
}
// Body: {id, stock} ya {items:[{id,stock}], variantStocks:[{id,stock}]}
export async function PATCH(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  const body = await req.json().catch(() => null);
  if (!body) return fail("Galat request");
  if (!supabaseConfigured()) return ok({ saved: true, demo: true }, true);
  try {
    const items = Array.isArray(body.items) ? body.items : body.id ? [{ id: body.id, stock: body.stock }] : [];
    for (const it of items) {
      await supa(`products?id=eq.${encodeURIComponent(it.id)}`, { method: "PATCH",
        body: JSON.stringify({ stock: Math.max(0, Math.floor(+it.stock || 0)) }) });
    }
    for (const v of body.variantStocks || []) {
      await supa(`product_variants?id=eq.${encodeURIComponent(v.id)}`, { method: "PATCH",
        body: JSON.stringify({ stock: Math.max(0, Math.floor(+v.stock || 0)) }) });
    }
    revalidateStore();
    return ok({ saved: true, updated: items.length + (body.variantStocks?.length || 0) });
  } catch (e: any) { return fail(`Stock update nahi hua: ${e.message}`, 502); }
}
export async function POST(req: Request) { return PATCH(req); }
export async function DELETE() { return fail("Stock delete nahi hota — 0 kar dein", 405); }
