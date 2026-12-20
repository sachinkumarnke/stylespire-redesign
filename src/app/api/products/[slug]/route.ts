import { SEED, ok, fail, supabaseConfigured, supa, productRowToUI } from "@/server";

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (supabaseConfigured()) {
    try {
      const rows = await supa(`products?slug=eq.${encodeURIComponent(slug)}&select=*,product_variants(*)`);
      if (!rows?.[0]) return fail("Product nahi mila", 404);
      return ok(productRowToUI(rows[0]));
    } catch (e: any) { return fail(`Product load nahi hua: ${e.message}`, 502); }
  }
  const p = SEED.products.find((x: any) => x.slug === slug);
  return p ? ok(p, true) : fail("Product nahi mila", 404);
}
