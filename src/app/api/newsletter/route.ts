import { ok, fail, supabaseConfigured, supa } from "@/server";
export async function POST(req: Request) {
  const body = await req.json().catch(()=>null);
  if (!body) return fail("Galat request");
  const table = ("newsletter" as string) === "reviews" ? "reviews" : ("newsletter" as string) === "contact" ? "contact_messages" : "newsletter_subscribers";
  if (supabaseConfigured()) {
    try { await supa(table, { method:"POST", body: JSON.stringify(body) }); return ok({ saved:true }); }
    catch { /* demo fallback */ }
  }
  return ok({ saved:true }, true);
}
export async function GET() {
  if (supabaseConfigured()) {
    try { return ok(await supa(("newsletter" as string) === "reviews" ? "reviews?approved=eq.true&select=*" : "settings?select=*")); } catch { /* fallback */ }
  }
  const { SEED } = await import("@/server");
  return ok(("newsletter" as string) === "reviews" ? SEED.reviews.filter((r:any)=>r.approved) : [], true);
}
