import { ok } from "@/server";
// Demo mode: wishlist browser localStorage me rehti hai. Supabase mode me
// yahan wishlists table me save hoga (schema ready hai).
export async function GET() { return ok([], true); }
export async function POST(req: Request) {
  const body = await req.json().catch(()=>({}));
  return ok({ saved:true, productId: body.productId || null }, true);
}
