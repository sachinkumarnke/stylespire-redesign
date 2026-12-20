import { SEED, ok, fail, supabaseConfigured, supa, requireAdmin, revalidateStore, categoryRowsToUI } from "@/server";

export async function GET(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  if (!supabaseConfigured()) return ok(SEED.categories, true);
  try { return ok(categoryRowsToUI(await supa("categories?select=*&order=sort_order"))); }
  catch (e: any) { return fail(`Categories load nahi hui: ${e.message}`, 502); }
}
export async function POST(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  const body = await req.json().catch(() => null);
  if (!body?.name?.trim()) return fail("Category naam dein");
  if (!supabaseConfigured()) return ok({ saved: true, demo: true }, true);
  try {
    const slug = (body.slug || body.name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const [created] = await supa("categories", { method: "POST", body: JSON.stringify({
      slug, name: body.name.trim(), image: body.image || "/images/img-01.jpg",
      parent_slug: body.parent_slug || null, sort_order: +body.sort_order || 0 }) });
    revalidateStore([`/category/${slug}`]);
    return ok(created);
  } catch (e: any) { return fail(`Category save nahi hui: ${e.message}`, 502); }
}
export async function PATCH(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  const body = await req.json().catch(() => null);
  if (!body?.slug) return fail("Category slug chahiye");
  if (!supabaseConfigured()) return ok({ saved: true, demo: true }, true);
  try {
    const patch: any = {};
    if (body.name) patch.name = String(body.name).trim();
    if (body.image) patch.image = body.image;
    if (body.sort_order !== undefined) patch.sort_order = +body.sort_order || 0;
    const [updated] = await supa(`categories?slug=eq.${encodeURIComponent(body.slug)}`, { method: "PATCH", body: JSON.stringify(patch) });
    if (!updated) return fail("Category nahi mili", 404);
    revalidateStore([`/category/${body.slug}`]);
    return ok(updated);
  } catch (e: any) { return fail(`Category update nahi hui: ${e.message}`, 502); }
}
export async function DELETE(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  const slug = new URL(req.url).searchParams.get("slug");
  if (!slug) return fail("Category slug chahiye");
  if (!supabaseConfigured()) return ok({ deleted: true, demo: true }, true);
  try {
    // Subcategories pehle (parent_slug FK set null hai, par saaf rakho), phir category.
    // Products is category me hon to DB FK error dega — wahi sach UI ko jayega.
    await supa(`categories?parent_slug=eq.${encodeURIComponent(slug)}`, { method: "DELETE", headers: { Prefer: "return=minimal" } });
    await supa(`categories?slug=eq.${encodeURIComponent(slug)}`, { method: "DELETE", headers: { Prefer: "return=minimal" } });
    revalidateStore();
    return ok({ deleted: true });
  } catch (e: any) { return fail(`Category delete nahi hui (products pehle dusri category me karein): ${e.message}`, 502); }
}
