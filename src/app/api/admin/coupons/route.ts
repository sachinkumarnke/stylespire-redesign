import { COUPONS, ok, fail, supabaseConfigured, supa, requireAdmin } from "@/server";

export async function GET(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  if (!supabaseConfigured()) return ok(COUPONS, true);
  try { return ok(await supa("coupons?select=*&order=code")); }
  catch (e: any) { return fail(`Coupons load nahi hue: ${e.message}`, 502); }
}
export async function POST(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  const body = await req.json().catch(() => null);
  const code = String(body?.code || "").trim().toUpperCase();
  const percent = Math.floor(+body?.percent || 0);
  if (!code || percent < 1 || percent > 90) return fail("Sahi code aur percent (1-90) dein");
  if (!supabaseConfigured()) return ok({ saved: true, demo: true }, true);
  try {
    const [saved] = await supa("coupons?on_conflict=code", { method: "POST",
      headers: { Prefer: "return=representation,resolution=merge-duplicates" },
      body: JSON.stringify({ code, percent, active: body.active !== false }) });
    return ok(saved);
  } catch (e: any) { return fail(`Coupon save nahi hua: ${e.message}`, 502); }
}
export async function PATCH(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  const body = await req.json().catch(() => null);
  if (!body?.code) return fail("Coupon code chahiye");
  if (!supabaseConfigured()) return ok({ saved: true, demo: true }, true);
  try {
    const patch: any = {};
    if (body.active !== undefined) patch.active = Boolean(body.active);
    if (body.percent !== undefined) patch.percent = Math.floor(+body.percent);
    const [updated] = await supa(`coupons?code=eq.${encodeURIComponent(String(body.code).toUpperCase())}`,
      { method: "PATCH", body: JSON.stringify(patch) });
    if (!updated) return fail("Coupon nahi mila", 404);
    return ok(updated);
  } catch (e: any) { return fail(`Coupon update nahi hua: ${e.message}`, 502); }
}
export async function DELETE(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  const code = new URL(req.url).searchParams.get("code");
  if (!code) return fail("Coupon code chahiye");
  if (!supabaseConfigured()) return ok({ deleted: true, demo: true }, true);
  try {
    await supa(`coupons?code=eq.${encodeURIComponent(code.toUpperCase())}`, { method: "DELETE", headers: { Prefer: "return=minimal" } });
    return ok({ deleted: true });
  } catch (e: any) { return fail(`Coupon delete nahi hua: ${e.message}`, 502); }
}
