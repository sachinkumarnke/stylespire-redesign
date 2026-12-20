import { SEED, ok, fail, filterProducts, supabaseConfigured, supa, productRowToUI } from "@/server";

// Storefront products: Supabase mode me asal DB rows (admin edits yahin se
// incognito me dikhte hain). DB fail ho to seed par chup-chaap girna jhooth
// hoga — error dete hain taaki UI sach dikhaye.
export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  if (supabaseConfigured()) {
    try {
      const rows = await supa("products?select=*,product_variants(*)&active=eq.true&order=created_at.desc");
      const list = filterProducts(rows.map(productRowToUI), sp);
      return ok({ products: list, facets: facets(list) });
    } catch (e: any) { return fail(`Products load nahi hue: ${e.message}`, 502); }
  }
  const list = filterProducts(SEED.products, sp);
  return ok({ products: list, facets: facets(list) }, true);
}
function facets(list: any[]) {
  return { count: list.length,
    sizes: [...new Set(list.flatMap((p: any) => p.sizes || []))],
    colours: [...new Set(list.flatMap((p: any) => p.colours || []))],
    priceRange: [list.length ? Math.min(...list.map((p: any) => p.price)) : 0,
                 list.length ? Math.max(...list.map((p: any) => p.price)) : 0] };
}
