import { ok, fail, supabaseConfigured, supa, requireAdmin, revalidateStore } from "@/server";

const DEFAULTS = { announcement: "Cash on Delivery pure Bangladesh me · Coupon SPIRE10 = extra 10% OFF", deliveryDhaka: 70, deliveryOutside: 130, freeDeliveryAbove: 999 };

export async function GET(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  if (!supabaseConfigured()) return ok(DEFAULTS, true);
  try {
    const rows = await supa("settings?select=key,value");
    return ok({ ...DEFAULTS, ...Object.fromEntries(rows.map((r: any) => [r.key, r.value])) });
  } catch (e: any) { return fail(`Settings load nahi hui: ${e.message}`, 502); }
}
async function save(req: Request) {
  const auth = await requireAdmin(req); if (auth instanceof Response) return auth;
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Galat request");
  if (!supabaseConfigured()) return ok({ saved: true, demo: true }, true);
  try {
    const rows = Object.entries(body)
      .filter(([k]) => ["announcement", "deliveryDhaka", "deliveryOutside", "freeDeliveryAbove"].includes(k))
      .map(([key, value]) => ({ key, value }));
    if (!rows.length) return fail("Koi valid setting nahi mili");
    await supa("settings?on_conflict=key", { method: "POST",
      headers: { Prefer: "return=representation,resolution=merge-duplicates" }, body: JSON.stringify(rows) });
    revalidateStore();
    return ok({ saved: true });
  } catch (e: any) { return fail(`Settings save nahi hui: ${e.message}`, 502); }
}
export const POST = save;
export const PATCH = save;
export async function DELETE() { return fail("Settings delete nahi hoti", 405); }
