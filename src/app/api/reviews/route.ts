import { SEED, ok, fail, supabaseConfigured, supa } from "@/server";

export async function GET() {
  if (supabaseConfigured()) {
    try { return ok(await supa("reviews?approved=eq.true&select=*&order=created_at.desc")); }
    catch (e: any) { return fail(`Reviews load nahi hue: ${e.message}`, 502); }
  }
  return ok(SEED.reviews.filter((r: any) => r.approved), true);
}
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body?.name?.trim() || !body?.text?.trim()) return fail("Naam aur review likhein");
  const row = { name: String(body.name).trim().slice(0, 80),
    rating: Math.min(5, Math.max(1, Math.floor(+body.rating || 5))),
    text: String(body.text).trim().slice(0, 1000), product: body.product || null, approved: false };
  if (!supabaseConfigured()) return ok({ saved: true, demo: true }, true);
  try { await supa("reviews", { method: "POST", body: JSON.stringify(row) }); return ok({ saved: true, pending: true }); }
  catch (e: any) { return fail(`Review save nahi hua: ${e.message}`, 502); }
}
