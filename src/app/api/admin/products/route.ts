import { SEED, ok, fail, supabaseConfigured, supa, requireAdmin, revalidateStore, productRowToUI, productUIToRow } from "@/server";

// Admin products: Supabase mode me asal DB read/write (service-role, server
// par, admin verify ke baad). Demo mode me seed data + {demo:true} — UI tab
// localStorage me save karta hai aur chip par sach likha hota hai.
const SELECT = "products?select=*,product_variants(*)&order=created_at.desc";

async function saveVariants(productId: string, variants: any[]) {
  await supa(`product_variants?product_id=eq.${productId}`, { method: "DELETE", headers: { Prefer: "return=minimal" } });
  const rows = (variants || []).filter(v => v && (v.size || v.colour))
    .map(v => ({ product_id: productId, size: v.size || null, colour: v.colour || null, stock: Math.max(0, Math.floor(+v.stock || 0)), sku: v.sku || null }));
  if (rows.length) await supa("product_variants", { method: "POST", body: JSON.stringify(rows) });
}

export async function GET(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  if (!supabaseConfigured()) return ok(SEED.products, true);
  try { return ok((await supa(SELECT)).map(productRowToUI)); }
  catch (e: any) { return fail(`Products load nahi hue: ${e.message}`, 502); }
}
export async function POST(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  const body = await req.json().catch(() => null);
  if (!body?.name?.trim() || !(+body.price > 0)) return fail("Naam aur sahi price dein");
  if (!supabaseConfigured()) return ok({ saved: true, demo: true }, true);
  try {
    const row = productUIToRow(body);
    if (!row.slug) row.slug = row.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const [created] = await supa("products", { method: "POST", body: JSON.stringify(row) });
    if (Array.isArray(body.variants)) await saveVariants(created.id, body.variants);
    revalidateStore([`/product/${created.slug}`, `/category/${created.category_slug || ""}`]);
    const [full] = await supa(`products?id=eq.${created.id}&select=*,product_variants(*)`);
    return ok(productRowToUI(full));
  } catch (e: any) { return fail(`Product save nahi hua: ${e.message}`, 502); }
}
export async function PATCH(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  const body = await req.json().catch(() => null);
  if (!body?.id) return fail("Product id chahiye");
  if (!supabaseConfigured()) return ok({ saved: true, demo: true }, true);
  try {
    const row = productUIToRow(body);
    const [updated] = await supa(`products?id=eq.${encodeURIComponent(body.id)}`, { method: "PATCH", body: JSON.stringify(row) });
    if (!updated) return fail("Product nahi mila", 404);
    if (Array.isArray(body.variants)) await saveVariants(body.id, body.variants);
    revalidateStore([`/product/${updated.slug}`, `/category/${updated.category_slug || ""}`]);
    const [full] = await supa(`products?id=eq.${body.id}&select=*,product_variants(*)`);
    return ok(productRowToUI(full));
  } catch (e: any) { return fail(`Product update nahi hua: ${e.message}`, 502); }
}
export async function DELETE(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return fail("Product id chahiye");
  if (!supabaseConfigured()) return ok({ deleted: true, demo: true }, true);
  try {
    await supa(`products?id=eq.${encodeURIComponent(id)}`, { method: "DELETE", headers: { Prefer: "return=minimal" } });
    revalidateStore();
    return ok({ deleted: true });
  } catch (e: any) { return fail(`Product delete nahi hua: ${e.message}`, 502); }
}
