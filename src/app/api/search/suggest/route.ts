import { SEED, ok, fail, supabaseConfigured, supa, productRowToUI } from "@/server";

export async function GET(req: Request) {
  const q = (new URL(req.url).searchParams.get("q") || "").trim().toLowerCase();
  if (!q) return ok([]);
  if (supabaseConfigured()) {
    try {
      const rows = await supa(`products?select=*&active=eq.true&name=ilike.*${encodeURIComponent(q)}*&limit=8`);
      return ok(rows.map(productRowToUI).map((p: any) => ({ name: p.name, slug: p.slug, price: p.price, image: p.image })));
    } catch (e: any) { return fail(`Search nahi hua: ${e.message}`, 502); }
  }
  const list = SEED.products.filter((p: any) =>
    (p.name + " " + p.category + " " + (p.category === "watch" ? "ghadi" : "") + " " + (p.category === "panjabi" ? "kurta" : ""))
    .toLowerCase().includes(q)).slice(0, 8)
    .map((p: any) => ({ name: p.name, slug: p.slug, price: p.price, image: p.image }));
  return ok(list, true);
}
