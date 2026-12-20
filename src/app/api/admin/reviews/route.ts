import { SEED, ok, fail, supabaseConfigured, supa, requireAdmin, revalidateStore } from "@/server";

export async function GET(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  if (!supabaseConfigured()) return ok(SEED.reviews, true);
  try { return ok(await supa("reviews?select=*&order=created_at.desc")); }
  catch (e: any) { return fail(`Reviews load nahi hue: ${e.message}`, 502); }
}
export async function PATCH(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  const body = await req.json().catch(() => null);
  if (!body?.id || body.approved === undefined) return fail("Review id aur approved dein");
  if (!supabaseConfigured()) return ok({ saved: true, demo: true }, true);
  try {
    const [updated] = await supa(`reviews?id=eq.${encodeURIComponent(body.id)}`,
      { method: "PATCH", body: JSON.stringify({ approved: Boolean(body.approved) }) });
    if (!updated) return fail("Review nahi mila", 404);
    revalidateStore();
    return ok(updated);
  } catch (e: any) { return fail(`Review update nahi hua: ${e.message}`, 502); }
}
export async function DELETE(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return fail("Review id chahiye");
  if (!supabaseConfigured()) return ok({ deleted: true, demo: true }, true);
  try {
    await supa(`reviews?id=eq.${encodeURIComponent(id)}`, { method: "DELETE", headers: { Prefer: "return=minimal" } });
    revalidateStore();
    return ok({ deleted: true });
  } catch (e: any) { return fail(`Review delete nahi hua: ${e.message}`, 502); }
}
export async function POST() { return fail("Review storefront se aata hai", 405); }
