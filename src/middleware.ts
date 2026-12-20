import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Page-level guard (UX): admin token cookie (Supabase Auth login ke baad
// ss_admin_token) ya demo cookie ho to /admin/* khulta hai, warna login page.
// Asal security yahan nahi hai — har /api/admin/* route server par token
// verify karke `admins` table check karta hai (src/server.ts requireAdmin).
// Demo cookie sirf tab kaam karta hai jab Supabase env set nahi hai, kyunki
// tab API writes server par hote hi nahi (localStorage demo).
// /account/* guest ke liye khula hai, isliye wahan lock nahi lagaya gaya.
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    // Sirf public env se mode pehchano — service-role key ka naam bhi yahan nahi.
    const supabaseMode = Boolean(
      (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL) &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );
    const token = req.cookies.get("ss_admin_token")?.value;
    // Demo cookie SIRF local dev me (production me kabhi nahi).
    const demo = process.env.NODE_ENV !== "production" && !supabaseMode && req.cookies.get("ss_demo_admin")?.value === "1";
    const supa = [...req.cookies.getAll()].some(c => c.name.includes("supabase") || c.name.startsWith("sb-"));
    if (!token && !demo && !supa) {
      const url = req.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
  }
  return NextResponse.next();
}
export const config = { matcher: ["/admin/:path*", "/account/:path*"] };
