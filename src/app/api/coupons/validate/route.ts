import { COUPONS, ok, fail, supabaseConfigured, supa } from "@/server";
export async function POST(req: Request) {
  const { code } = await req.json().catch(()=>({}));
  const c = String(code||"").trim().toUpperCase();
  if (supabaseConfigured()) {
    try { const rows = await supa(`coupons?code=eq.${encodeURIComponent(c)}&active=eq.true&select=*`);
      if (rows?.[0]) return ok({ code:c, percent: rows[0].percent }); } catch { /* fallback */ }
  }
  const found = COUPONS.find(x=>x.code===c && x.active);
  return found ? ok(found, true) : fail("Ye coupon valid nahi hai", 404);
}
