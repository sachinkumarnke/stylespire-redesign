import { ok, fail, supabaseConfigured, supa } from "@/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const email = String(body?.email || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Sahi email likhein");
  if (!supabaseConfigured()) return ok({ saved: true, demo: true }, true);
  try {
    await supa("newsletter_subscribers?on_conflict=email", { method: "POST",
      headers: { Prefer: "return=minimal,resolution=ignore-duplicates" }, body: JSON.stringify({ email }) });
    return ok({ saved: true });
  } catch (e: any) { return fail(`Subscribe nahi hua: ${e.message}`, 502); }
}
export async function GET() { return fail("Subscribers admin panel me dikhte hain", 405); }
