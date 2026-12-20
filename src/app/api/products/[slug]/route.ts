import { SEED, ok, fail, supabaseConfigured, supa } from "@/server";
import { resolveImage } from "@/images";
export async function GET(_req: Request, { params }: { params: Promise<{slug:string}> }) {
  const { slug } = await params;
  if (supabaseConfigured()) {
    try { const rows = await supa(`products?slug=eq.${encodeURIComponent(slug)}&select=*`);
      if (rows?.[0]) return ok({ ...rows[0], compareAt: rows[0].compare_at, image: resolveImage(rows[0].images?.[0]), images: (rows[0].images||[]).map((i:string)=>resolveImage(i)) });
    } catch { /* fallback */ }
  }
  const p = SEED.products.find((x:any)=>x.slug===slug);
  return p ? ok(p, true) : fail("Product nahi mila", 404);
}
