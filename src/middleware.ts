import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Demo-mode friendly guard: demo admin cookie (ss_demo_admin=1) ya Supabase
// session cookie ho to /admin/* khulta hai, warna login page par bhejta hai.
// /account/* guest ke liye khula hai (demo account localStorage me chalta hai),
// isliye wahan lock nahi lagaya gaya.
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const demo = req.cookies.get("ss_demo_admin")?.value === "1";
    const supa = [...req.cookies.getAll()].some(c => c.name.includes("supabase") || c.name.startsWith("sb-"));
    if (!demo && !supa) {
      const url = req.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
  }
  return NextResponse.next();
}
export const config = { matcher: ["/admin/:path*", "/account/:path*"] };
