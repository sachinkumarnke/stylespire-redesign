import { SEED, ok } from "@/server";
export async function GET(req: Request) {
  const q = (new URL(req.url).searchParams.get("q")||"").toLowerCase();
  if (!q) return ok([], true);
  const list = SEED.products.filter((p:any)=>
    (p.name+" "+p.category+" "+(p.category==="watch"?"ghadi":"")+" "+(p.category==="panjabi"?"kurta":""))
    .toLowerCase().includes(q)).slice(0,8)
    .map((p:any)=>({ name:p.name, slug:p.slug, price:p.price, image:p.image }));
  return ok(list, true);
}
