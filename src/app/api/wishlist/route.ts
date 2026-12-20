import { ok, fail, supabaseConfigured, supa } from "@/server";

// Wishlist: phone ke saath Supabase wishlists table me; bina phone/demo me
// browser localStorage hi source hai (demo:true sach batata hai).
export async function GET(req: Request) {
  const phone = new URL(req.url).searchParams.get("phone") || "";
  if (!supabaseConfigured() || !phone) return ok([], true);
  try {
    const rows = await supa(`wishlists?customer_phone=eq.${encodeURIComponent(phone)}&select=product_slug`);
    return ok(rows.map((r: any) => r.product_slug));
  } catch (e: any) { return fail(`Wishlist load nahi hui: ${e.message}`, 502); }
}
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const phone = String(body.phone || ""), slug = String(body.slug || body.productSlug || "");
  if (!supabaseConfigured() || !phone || !slug) return ok({ saved: true, demo: true }, true);
  try {
    if (body.action === "remove") {
      await supa(`wishlists?customer_phone=eq.${encodeURIComponent(phone)}&product_slug=eq.${encodeURIComponent(slug)}`,
        { method: "DELETE", headers: { Prefer: "return=minimal" } });
    } else {
      await supa("wishlists?on_conflict=customer_phone,product_slug", { method: "POST",
        headers: { Prefer: "return=minimal,resolution=ignore-duplicates" },
        body: JSON.stringify({ customer_phone: phone, product_slug: slug }) });
    }
    return ok({ saved: true });
  } catch (e: any) { return fail(`Wishlist save nahi hui: ${e.message}`, 502); }
}
