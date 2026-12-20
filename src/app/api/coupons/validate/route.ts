import { COUPONS, ok, fail, supabaseConfigured, supa } from "@/server";

// Supabase mode me sirf DB coupon valid hai (demo coupon fallback nahi).
export async function POST(req: Request) {
  const { code } = await req.json().catch(() => ({}));
  const c = String(code || "").trim().toUpperCase();
  if (!c) return fail("Coupon code dein");
  if (supabaseConfigured()) {
    try {
      const rows = await supa(`coupons?code=eq.${encodeURIComponent(c)}&active=eq.true&select=code,percent`);
      if (rows?.[0]) return ok({ code: c, percent: rows[0].percent });
      return fail("Ye coupon valid nahi hai", 404);
    } catch (e: any) { return fail(`Coupon check nahi hua: ${e.message}`, 502); }
  }
  const found = COUPONS.find(x => x.code === c && x.active);
  return found ? ok(found, true) : fail("Ye coupon valid nahi hai", 404);
}
