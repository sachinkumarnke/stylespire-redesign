import { SEED, ok, filterProducts, supabaseConfigured, supa } from "@/server";
import { resolveImage } from "@/images";
export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  if (supabaseConfigured()) {
    try { const rows = await supa("products?select=*&order=created_at.desc");
      const list = filterProducts(rows.map(normalize), sp);
      return ok({ products: list, facets: facets(list) });
    } catch { /* demo fallback below */ }
  }
  const list = filterProducts(SEED.products, sp);
  return ok({ products: list, facets: facets(list) }, true);
}
function normalize(r:any){ return { ...r, compareAt: r.compare_at, image: resolveImage(r.images?.[0]||"/images/img-02.jpg"), images: (r.images||[]).map((i:string)=>resolveImage(i)), reviewsCount: r.reviews_count||0 }; }
function facets(list:any[]){ return { count: list.length,
  sizes: [...new Set(list.flatMap((p:any)=>p.sizes||[]))],
  colours: [...new Set(list.flatMap((p:any)=>p.colours||[]))],
  priceRange: [Math.min(...list.map((p:any)=>p.price),0), Math.max(...list.map((p:any)=>p.price),0)] }; }
