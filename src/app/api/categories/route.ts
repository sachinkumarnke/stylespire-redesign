import { SEED, ok, fail, supabaseConfigured, supa, categoryRowsToUI } from "@/server";

export async function GET() {
  if (supabaseConfigured()) {
    try {
      const [rows, products] = await Promise.all([
        supa("categories?select=*&order=sort_order"),
        supa("products?select=category_slug&active=eq.true"),
      ]);
      const cats = categoryRowsToUI(rows).map((c: any) => ({
        ...c, productCount: products.filter((p: any) => p.category_slug === c.slug).length }));
      return ok(cats);
    } catch (e: any) { return fail(`Categories load nahi hui: ${e.message}`, 502); }
  }
  return ok(SEED.categories.map((c: any) => ({ ...c,
    productCount: SEED.products.filter((p: any) => p.category === c.slug).length })), true);
}
