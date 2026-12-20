import { ok, fail, supabaseConfigured, supa } from "@/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body?.name?.trim() || !body?.message?.trim()) return fail("Naam aur message likhein");
  if (body.website) return fail("Spam roka gaya", 400);
  const row = { name: String(body.name).trim().slice(0, 80), phone: String(body.phone || "").slice(0, 20),
    message: String(body.message).trim().slice(0, 2000) };
  if (!supabaseConfigured()) return ok({ saved: true, demo: true }, true);
  try { await supa("contact_messages", { method: "POST", body: JSON.stringify(row) }); return ok({ saved: true }); }
  catch (e: any) { return fail(`Message save nahi hua: ${e.message}`, 502); }
}
export async function GET() { return fail("Messages admin panel me dikhte hain", 405); }
